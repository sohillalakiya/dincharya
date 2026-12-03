import { and, eq, isNull } from "drizzle-orm";
import { headers } from "next/headers";
import { assertCan, type Resource } from "@/server/authz";
import { auth } from "@/server/auth";
import type { createDb } from "@/server/db";
import { user, workspaceMembers } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";
import { addWorkspaceMember } from "./memberships";

type Db = ReturnType<typeof createDb>;

/**
 * Builds the `{type:"user",...}` authz `Resource` straight from the DB: the target's `user` row and
 * their active (`removed_at` null) workspace memberships. Deliberately NOT `loadActor(db, userId)`,
 * which returns null for a banned user — `reactivateUser`'s whole job is to un-ban one, so building
 * its Resource from `loadActor` would make the lookup itself fail before `assertCan` ever ran.
 */
async function userResource(db: Db, userId: string): Promise<Resource | null> {
  const [u] = await db.select({ isSuperAdmin: user.isSuperAdmin }).from(user).where(eq(user.id, userId));
  if (!u) return null;

  const rows = await db
    .select({ workspaceId: workspaceMembers.workspaceId, role: workspaceMembers.role })
    .from(workspaceMembers)
    .where(and(eq(workspaceMembers.userId, userId), isNull(workspaceMembers.removedAt)));

  return {
    type: "user",
    isSuperAdmin: u.isSuperAdmin,
    workspaceRoles: Object.fromEntries(rows.map((r) => [r.workspaceId, r.role])),
  };
}

/**
 * Makes a user a workspace admin: links an existing user by (lower-cased) email, or creates one.
 * Super-Admin-only (`wsAdmin.manage`). The new-user branch never sets Better Auth's own `role` —
 * see `seed.ts`'s comment on why that field must stay reserved for the Super Admin alone.
 */
export async function createWsAdmin(
  db: Db,
  actor: Actor,
  { workspaceId, name, email, tempPassword }: { workspaceId: string; name: string; email: string; tempPassword: string },
): Promise<{ userId: string }> {
  assertCan(actor, "wsAdmin.manage", { type: "org" });

  const normalizedEmail = email.toLowerCase();
  const [existing] = await db.select({ id: user.id }).from(user).where(eq(user.email, normalizedEmail));

  let userId: string;
  if (existing) {
    userId = existing.id;
  } else {
    const created = await auth.api.createUser({
      body: {
        email: normalizedEmail,
        password: tempPassword,
        name,
        data: { orgId: actor.orgId, isSuperAdmin: false, mustChangePassword: true },
      },
    });
    userId = created.user.id;
  }

  await db.transaction((tx) => addWorkspaceMember(tx, { workspaceId, userId, role: "admin" }));

  return { userId };
}

/** Changes a user's role within a workspace (e.g. demotes a WS admin). Super-Admin-only (`wsAdmin.manage`). */
export async function setWorkspaceRole(
  db: Db,
  actor: Actor,
  { workspaceId, userId, role }: { workspaceId: string; userId: string; role: "admin" | "member" },
): Promise<void> {
  if (actor.userId === userId) throw new AppError("VALIDATION", "You cannot change your own access");

  assertCan(actor, "wsAdmin.manage", { type: "org" });

  const [existing] = await db
    .select({ id: workspaceMembers.id })
    .from(workspaceMembers)
    .where(
      and(
        eq(workspaceMembers.workspaceId, workspaceId),
        eq(workspaceMembers.userId, userId),
        isNull(workspaceMembers.removedAt),
      ),
    );
  if (!existing) throw new AppError("NOT_FOUND", "Not found");

  await db.update(workspaceMembers).set({ role }).where(eq(workspaceMembers.id, existing.id));
}

/**
 * Sets a new password via Better Auth and flags it as temporary; revokes the user's old sessions.
 * `user.manage`: Super Admin, or a WS admin acting on a plain member of a workspace they admin.
 */
export async function resetPassword(
  db: Db,
  actor: Actor,
  { userId, newPassword }: { userId: string; newPassword: string },
): Promise<void> {
  const target = await userResource(db, userId);
  if (!target) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "user.manage", target);

  await auth.api.setUserPassword({ body: { userId, newPassword }, headers: await headers() });
  await auth.api.revokeUserSessions({ body: { userId }, headers: await headers() });
  await db.update(user).set({ mustChangePassword: true }).where(eq(user.id, userId));
}

/** Bans the user via Better Auth (blocks sign-in, revokes sessions). Same `user.manage` rule as `resetPassword`. */
export async function deactivateUser(db: Db, actor: Actor, { userId }: { userId: string }): Promise<void> {
  if (actor.userId === userId) throw new AppError("VALIDATION", "You cannot change your own access");

  const target = await userResource(db, userId);
  if (!target) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "user.manage", target);

  await auth.api.banUser({ body: { userId }, headers: await headers() });
}

/**
 * Un-bans the user via Better Auth. Memberships are untouched by ban/unban, so they come back
 * exactly as they were. Uses the direct-query Resource (the target is banned, `loadActor` would be null).
 */
export async function reactivateUser(db: Db, actor: Actor, { userId }: { userId: string }): Promise<void> {
  const target = await userResource(db, userId);
  if (!target) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "user.manage", target);

  await auth.api.unbanUser({ body: { userId }, headers: await headers() });
}
