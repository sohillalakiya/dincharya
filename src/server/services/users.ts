import { and, eq, isNull } from "drizzle-orm";
import { assertCan, type Resource } from "@/server/authz";
import { auth } from "@/server/auth";
import type { createDb } from "@/server/db";
import { user, workspaceMembers } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";
import { revokeAllApiTokens } from "./api-tokens";
import { revokeAllOAuthGrants } from "./oauth-grants";
import { assertWorkspaceInOrg } from "./scope";
import { addWorkspaceMember, ensureWorkspaceMember, removeWorkspaceMember } from "./memberships";

type Db = ReturnType<typeof createDb>;

/**
 * Builds the `{type:"user",...}` authz `Resource` straight from the DB: the target's `user` row (in
 * the actor's org; null otherwise) and their active (`removed_at` null) workspace memberships.
 * Deliberately NOT `loadActor(db, userId)`, which returns null for a banned user — `reactivateUser`'s
 * whole job is to un-ban one, so building its Resource from `loadActor` would make the lookup itself
 * fail before `assertCan` ever ran.
 */
async function userResource(db: Db, actor: Actor, userId: string): Promise<Resource | null> {
  const [u] = await db
    .select({ isSuperAdmin: user.isSuperAdmin })
    .from(user)
    .where(and(eq(user.id, userId), eq(user.orgId, actor.orgId)));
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
 * see `seed.ts`'s comment on why that field must stay reserved for Super Admins.
 */
export async function createWsAdmin(
  db: Db,
  actor: Actor,
  { workspaceId, name, email, tempPassword }: { workspaceId: string; name: string; email: string; tempPassword: string },
): Promise<{ userId: string }> {
  assertCan(actor, "wsAdmin.manage", { type: "org" });
  // The same scope checks as `createUser` (`ISSUES.md` B6): the workspace and any existing account
  // must be in the actor's organisation; to anyone else they don't exist.
  await assertWorkspaceInOrg(db, actor, workspaceId);

  const normalizedEmail = email.trim().toLowerCase();
  const [existing] = await db.select({ id: user.id, orgId: user.orgId }).from(user).where(eq(user.email, normalizedEmail));

  let userId: string;
  if (existing) {
    if (existing.orgId !== actor.orgId) throw new AppError("NOT_FOUND", "Not found");
    userId = existing.id;
  } else {
    await assertPasswordLength(tempPassword);
    const created = await auth.api.createUser({
      body: {
        email: normalizedEmail,
        password: tempPassword,
        name: name.trim(),
        data: { orgId: actor.orgId, isSuperAdmin: false, mustChangePassword: true },
      },
    });
    userId = created.user.id;
  }

  await db.transaction((tx) => addWorkspaceMember(tx, { workspaceId, userId, role: "admin" }));

  return { userId };
}

/**
 * Makes someone a Super Admin (user's call, 2026-12-08): an existing account in the org, found by
 * (lower-cased) email, is promoted and keeps its password and memberships; otherwise a new account
 * is created with `tempPassword`, which it must change at first login. Super-Admin-only
 * (`superAdmin.manage`). A Super Admin carries two flags, set together here as `seed.ts` sets them:
 * the app's `is_super_admin` (what `can()` reads) and Better Auth's admin-plugin `role = "admin"`.
 */
export async function grantSuperAdmin(
  db: Db,
  actor: Actor,
  { name, email, tempPassword }: { name: string; email: string; tempPassword: string },
): Promise<{ userId: string; name: string; created: boolean }> {
  assertCan(actor, "superAdmin.manage", { type: "org" });

  const normalizedEmail = email.trim().toLowerCase();
  const [existing] = await db
    .select({ id: user.id, orgId: user.orgId, name: user.name, isSuperAdmin: user.isSuperAdmin })
    .from(user)
    .where(eq(user.email, normalizedEmail));

  if (existing) {
    if (existing.orgId !== actor.orgId) throw new AppError("NOT_FOUND", "Not found");
    if (existing.isSuperAdmin) throw new AppError("VALIDATION", "Already a Super Admin");
    await db.update(user).set({ isSuperAdmin: true, role: "admin", updatedAt: new Date() }).where(eq(user.id, existing.id));
    return { userId: existing.id, name: existing.name, created: false };
  }

  await assertPasswordLength(tempPassword);
  const created = await auth.api.createUser({
    body: {
      email: normalizedEmail,
      password: tempPassword,
      name: name.trim(),
      role: "admin",
      data: { orgId: actor.orgId, isSuperAdmin: true, mustChangePassword: true },
    },
  });
  return { userId: created.user.id, name: created.user.name, created: true };
}

/**
 * Takes Super Admin rights away (user's call, 2026-12-08): clears both flags `grantSuperAdmin` sets.
 * The account, its password and its workspace and project roles stay. Super-Admin-only. Nobody
 * changes their own access, and the org always keeps at least one active (not deactivated) Super
 * Admin. The Super Admin rows are locked first, so two Super Admins removing each other at the same
 * moment cannot both succeed.
 */
export async function revokeSuperAdmin(db: Db, actor: Actor, { userId }: { userId: string }): Promise<void> {
  assertCan(actor, "superAdmin.manage", { type: "org" });
  if (actor.userId === userId) throw new AppError("VALIDATION", "You cannot change your own access");

  await db.transaction(async (tx) => {
    const superAdmins = await tx
      .select({ id: user.id, banned: user.banned })
      .from(user)
      .where(and(eq(user.orgId, actor.orgId), eq(user.isSuperAdmin, true)))
      .for("update");
    if (!superAdmins.some((u) => u.id === userId)) throw new AppError("NOT_FOUND", "Not found");
    if (!superAdmins.some((u) => u.id !== userId && !u.banned)) {
      throw new AppError("VALIDATION", "The last Super Admin can't be removed");
    }
    await tx.update(user).set({ isSuperAdmin: false, role: null, updatedAt: new Date() }).where(eq(user.id, userId));
  });
}

/**
 * Changes a user's role within a workspace. Making a plain member an admin is `workspaceMember.promote`
 * (Super Admin, or that workspace's admin); making an admin a member is Super-Admin-only
 * (`wsAdmin.manage`). Nobody changes their own role. Setting the role a member already has is a no-op.
 */
export async function setWorkspaceRole(
  db: Db,
  actor: Actor,
  { workspaceId, userId, role }: { workspaceId: string; userId: string; role: "admin" | "member" },
): Promise<void> {
  if (actor.userId === userId) throw new AppError("VALIDATION", "You cannot change your own access");

  const [existing] = await db
    .select({ id: workspaceMembers.id, role: workspaceMembers.role, isSuperAdmin: user.isSuperAdmin })
    .from(workspaceMembers)
    .innerJoin(user, eq(workspaceMembers.userId, user.id))
    .where(
      and(
        eq(workspaceMembers.orgId, actor.orgId),
        eq(workspaceMembers.workspaceId, workspaceId),
        eq(workspaceMembers.userId, userId),
        isNull(workspaceMembers.removedAt),
      ),
    );
  if (!existing) throw new AppError("NOT_FOUND", "Not found");

  if (role === "admin") {
    assertCan(actor, "workspaceMember.promote", { type: "workspaceMember", workspaceId, ...existing });
  } else {
    assertCan(actor, "wsAdmin.manage", { type: "org" });
  }
  if (existing.role === role) return;

  await db.update(workspaceMembers).set({ role }).where(eq(workspaceMembers.id, existing.id));
}

/**
 * Makes an active plain member an admin, when asked for while adding them (create user, add existing
 * user). Never demotes: asking for "member" leaves an active admin an admin (R2).
 */
async function applyRequestedRole(
  db: Db,
  actor: Actor,
  { workspaceId, userId, role }: { workspaceId: string; userId: string; role: "admin" | "member" },
): Promise<void> {
  if (role !== "admin") return;
  await setWorkspaceRole(db, actor, { workspaceId, userId, role: "admin" });
}

// `resetPassword`, `deactivateUser` and `reactivateUser` write through Better Auth's internal context
// (`auth.$context`) instead of the admin plugin's endpoints (`setUserPassword`, `banUser`, ...): those
// endpoints check the caller's Better Auth `role`, which a WS admin deliberately lacks, so `can()`
// stays the only authority. Each write mirrors what the endpoint does after its own permission check.

/** The same length rule Better Auth applies to every password (min 10 from `auth.ts`, max 128). */
async function assertPasswordLength(password: string): Promise<void> {
  const { config } = (await auth.$context).password;
  if (password.length < config.minPasswordLength) {
    throw new AppError("VALIDATION", `Password must be at least ${config.minPasswordLength} characters`);
  }
  if (password.length > config.maxPasswordLength) {
    throw new AppError("VALIDATION", `Password must be at most ${config.maxPasswordLength} characters`);
  }
}

/**
 * Sets a new password and flags it as temporary; revokes the user's old sessions.
 * `user.manage`: Super Admin, or a WS admin acting on a plain member of a workspace they admin.
 */
export async function resetPassword(
  db: Db,
  actor: Actor,
  { userId, newPassword }: { userId: string; newPassword: string },
): Promise<void> {
  const target = await userResource(db, actor, userId);
  if (!target) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "user.manage", target);

  await setTemporaryPassword(db, userId, newPassword);
}

/**
 * Operator only, for `pnpm user:reset-password` (a local shell with `DATABASE_URL` set): the same
 * reset as `resetPassword`, by email and with no actor or permission check. It exists for the case
 * where no Super Admin can log in to reset another one. Never wire it to an action or a route.
 */
export async function resetPasswordByEmail(
  db: Db,
  { email, newPassword }: { email: string; newPassword: string },
): Promise<{ userId: string }> {
  const [row] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.email, email.trim().toLowerCase()));
  if (!row) throw new AppError("NOT_FOUND", "No user with that email");

  await setTemporaryPassword(db, row.id, newPassword);
  return { userId: row.id };
}

/** Hashes and stores `newPassword`, flags it as temporary and revokes the user's sessions and API tokens. No permission check. */
async function setTemporaryPassword(db: Db, userId: string, newPassword: string): Promise<void> {
  await assertPasswordLength(newPassword);
  const ctx = await auth.$context;
  const hashedPassword = await ctx.password.hash(newPassword);
  const accounts = await ctx.internalAdapter.findAccounts(userId);
  if (accounts.some((a) => a.providerId === "credential")) {
    await ctx.internalAdapter.updatePassword(userId, hashedPassword);
  } else {
    await ctx.internalAdapter.createAccount({
      userId,
      providerId: "credential",
      accountId: userId,
      password: hashedPassword,
    });
  }
  await ctx.internalAdapter.deleteUserSessions(userId);
  await db.update(user).set({ mustChangePassword: true }).where(eq(user.id, userId));
  // A reset means the account may be in someone else's hands: its AI-client tokens and connected apps go too.
  await revokeAllApiTokens(db, userId, new Date());
  await revokeAllOAuthGrants(db, userId);
}

/** Bans the user (blocks sign-in) with no expiry and revokes their sessions. Same `user.manage` rule as `resetPassword`. */
export async function deactivateUser(db: Db, actor: Actor, { userId }: { userId: string }): Promise<void> {
  if (actor.userId === userId) throw new AppError("VALIDATION", "You cannot change your own access");

  const target = await userResource(db, actor, userId);
  if (!target) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "user.manage", target);

  const ctx = await auth.$context;
  await ctx.internalAdapter.updateUser(userId, {
    banned: true,
    banReason: "Deactivated by an admin",
    banExpires: null,
    updatedAt: new Date(),
  });
  await ctx.internalAdapter.deleteUserSessions(userId);
  // Connected apps go too, so reactivating the account doesn't quietly reconnect them (M2).
  await revokeAllOAuthGrants(db, userId);
}

/**
 * Lifts the ban. Memberships are untouched by ban/unban, so they come back exactly as they were.
 * Uses the direct-query Resource (the target is banned, `loadActor` would be null).
 */
export async function reactivateUser(db: Db, actor: Actor, { userId }: { userId: string }): Promise<void> {
  const target = await userResource(db, actor, userId);
  if (!target) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "user.manage", target);

  await (await auth.$context).internalAdapter.updateUser(userId, {
    banned: false,
    banReason: null,
    banExpires: null,
    updatedAt: new Date(),
  });
}

/**
 * Creates a plain user in a workspace (`user.create`: Super Admin, or that workspace's admin). An
 * email that already has an account in the org is linked instead (R2: password and other roles
 * untouched, an active membership here left as it is) and gives `created: false`. An email used
 * in another org is `NOT_FOUND`. Like `createWsAdmin`, the new user never gets Better Auth's `role`.
 * `role` (default member) is their role in this workspace; "admin" for a linked account promotes an
 * active plain member, and never demotes an admin.
 */
export async function createUser(
  db: Db,
  actor: Actor,
  {
    workspaceId,
    name,
    email,
    tempPassword,
    role = "member",
  }: { workspaceId: string; name: string; email: string; tempPassword: string; role?: "admin" | "member" },
): Promise<{ userId: string; created: boolean }> {
  assertCan(actor, "user.create", { type: "workspace", workspaceId });
  await assertWorkspaceInOrg(db, actor, workspaceId);

  const normalizedEmail = email.trim().toLowerCase();
  const [existing] = await db
    .select({ id: user.id, orgId: user.orgId })
    .from(user)
    .where(eq(user.email, normalizedEmail));

  if (existing) {
    if (existing.orgId !== actor.orgId) throw new AppError("NOT_FOUND", "Not found");
    await db.transaction((tx) => ensureWorkspaceMember(tx, { workspaceId, userId: existing.id }));
    await applyRequestedRole(db, actor, { workspaceId, userId: existing.id, role });
    return { userId: existing.id, created: false };
  }

  await assertPasswordLength(tempPassword);
  const created = await auth.api.createUser({
    body: {
      email: normalizedEmail,
      password: tempPassword,
      name: name.trim(),
      data: { orgId: actor.orgId, isSuperAdmin: false, mustChangePassword: true },
    },
  });
  const userId = created.user.id;
  // A brand-new account: `user.create` above is all it takes to make them an admin here too.
  await db.transaction((tx) => addWorkspaceMember(tx, { workspaceId, userId, role }));

  return { userId, created: true };
}

/**
 * Links an existing account in the org to a workspace by email, or restores a removed membership
 * (R2: never changes the password, never demotes an active admin). Same `user.create` rule as
 * `createUser`. `role: "admin"` (default member) makes them an admin of this workspace.
 */
export async function addExistingUser(
  db: Db,
  actor: Actor,
  { workspaceId, email, role = "member" }: { workspaceId: string; email: string; role?: "admin" | "member" },
): Promise<{ userId: string }> {
  assertCan(actor, "user.create", { type: "workspace", workspaceId });
  await assertWorkspaceInOrg(db, actor, workspaceId);

  const [existing] = await db
    .select({ id: user.id })
    .from(user)
    .where(and(eq(user.email, email.trim().toLowerCase()), eq(user.orgId, actor.orgId)));
  if (!existing) throw new AppError("NOT_FOUND", "No account with this email");

  await db.transaction((tx) => ensureWorkspaceMember(tx, { workspaceId, userId: existing.id }));
  await applyRequestedRole(db, actor, { workspaceId, userId: existing.id, role });
  return { userId: existing.id };
}

/**
 * Soft-removes a user from one workspace and from every project in it (`removeWorkspaceMember`).
 * `user.removeFromWorkspace`: Super Admin, or this workspace's admin for a plain member who is not
 * the Super Admin. The target's other workspaces are untouched. Removing yourself is never allowed.
 */
export async function removeFromWorkspace(
  db: Db,
  actor: Actor,
  { workspaceId, userId }: { workspaceId: string; userId: string },
): Promise<void> {
  if (actor.userId === userId) throw new AppError("VALIDATION", "You cannot remove yourself. Ask the Super Admin.");

  const [membership] = await db
    .select({ role: workspaceMembers.role, isSuperAdmin: user.isSuperAdmin })
    .from(workspaceMembers)
    .innerJoin(user, eq(workspaceMembers.userId, user.id))
    .where(
      and(
        eq(workspaceMembers.orgId, actor.orgId),
        eq(workspaceMembers.workspaceId, workspaceId),
        eq(workspaceMembers.userId, userId),
        isNull(workspaceMembers.removedAt),
      ),
    );
  if (!membership) throw new AppError("NOT_FOUND", "Not found");

  assertCan(actor, "user.removeFromWorkspace", { type: "workspaceMember", workspaceId, ...membership });

  await db.transaction((tx) => removeWorkspaceMember(tx, { workspaceId, userId }));
}
