import { and, asc, eq, ilike, inArray, isNull, notExists, or } from "drizzle-orm";
import { assertCan, can } from "@/server/authz";
import type { createDb } from "@/server/db";
import { projectMembers, projects, user, workspaceMembers } from "@/server/db/schema";
import { assertWorkspaceInOrg } from "@/server/services/scope";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

export type WorkspaceMemberProject = { key: string; name: string; role: "lead" | "member"; archived: boolean };

export type WorkspaceMemberRow = {
  userId: string;
  name: string;
  email: string;
  role: "admin" | "member";
  /** The user's active project memberships in this workspace's projects. */
  projects: WorkspaceMemberProject[];
  status: "active" | "deactivated";
  mustChangePassword: boolean;
  /** `user.manage`: may reset the password and deactivate/reactivate. False on the actor's own row. */
  canManage: boolean;
  /** `user.removeFromWorkspace`. False on the actor's own row. */
  canRemove: boolean;
  /** `workspaceMember.promote`: may make this plain member an admin. False on the actor's own row. */
  canPromote: boolean;
  /** `wsAdmin.manage` (Super Admin): may make this admin a plain member. False on the actor's own row. */
  canDemote: boolean;
};

/**
 * The active members of a workspace, ordered by name, for the settings Users tab (`workspace.manage`).
 * The per-row flags come from `can()`, so the UI shows only the buttons the services would allow.
 */
export async function listWorkspaceMembers(db: Db, actor: Actor, workspaceId: string): Promise<WorkspaceMemberRow[]> {
  assertCan(actor, "workspace.manage", { type: "workspace", workspaceId });

  const members = await db
    .select({
      userId: user.id,
      name: user.name,
      email: user.email,
      role: workspaceMembers.role,
      isSuperAdmin: user.isSuperAdmin,
      banned: user.banned,
      mustChangePassword: user.mustChangePassword,
    })
    .from(workspaceMembers)
    .innerJoin(user, eq(workspaceMembers.userId, user.id))
    .where(
      and(
        eq(workspaceMembers.orgId, actor.orgId),
        eq(workspaceMembers.workspaceId, workspaceId),
        isNull(workspaceMembers.removedAt),
      ),
    )
    .orderBy(asc(user.name));
  if (members.length === 0) return [];

  const userIds = members.map((m) => m.userId);
  const [allMemberships, projectRows] = await Promise.all([
    // Every active workspace membership of the listed users, for the `user.manage` resource.
    db
      .select({ userId: workspaceMembers.userId, workspaceId: workspaceMembers.workspaceId, role: workspaceMembers.role })
      .from(workspaceMembers)
      .where(and(inArray(workspaceMembers.userId, userIds), isNull(workspaceMembers.removedAt))),
    db
      .select({
        userId: projectMembers.userId,
        key: projects.key,
        name: projects.name,
        role: projectMembers.role,
        archivedAt: projects.archivedAt,
      })
      .from(projectMembers)
      .innerJoin(projects, eq(projectMembers.projectId, projects.id))
      .where(
        and(
          eq(projects.workspaceId, workspaceId),
          inArray(projectMembers.userId, userIds),
          isNull(projectMembers.removedAt),
        ),
      )
      .orderBy(asc(projects.name)),
  ]);

  return members.map((m) => {
    const isSelf = m.userId === actor.userId;
    const membership = { type: "workspaceMember", workspaceId, role: m.role, isSuperAdmin: m.isSuperAdmin } as const;
    const workspaceRoles = Object.fromEntries(
      allMemberships.filter((r) => r.userId === m.userId).map((r) => [r.workspaceId, r.role]),
    );
    return {
      userId: m.userId,
      name: m.name,
      email: m.email,
      role: m.role,
      projects: projectRows
        .filter((p) => p.userId === m.userId)
        .map((p) => ({ key: p.key, name: p.name, role: p.role, archived: p.archivedAt !== null })),
      status: m.banned ? "deactivated" : "active",
      mustChangePassword: m.mustChangePassword,
      canManage: !isSelf && can(actor, "user.manage", { type: "user", isSuperAdmin: m.isSuperAdmin, workspaceRoles }),
      canRemove: !isSelf && can(actor, "user.removeFromWorkspace", membership),
      canPromote: !isSelf && m.role === "member" && can(actor, "workspaceMember.promote", membership),
      canDemote: !isSelf && m.role === "admin" && can(actor, "wsAdmin.manage", { type: "org" }),
    };
  });
}

export type UserSuggestion = { name: string; email: string; deactivated: boolean };

/**
 * Suggestions for "Add existing user": accounts in the actor's org whose name or email contains `q`,
 * leaving out people already active in this workspace (a removed member is suggested, since adding
 * them back restores the membership). At most 8, by name. Same `user.create` rule as adding one.
 */
export async function searchUsersToAdd(
  db: Db,
  actor: Actor,
  { workspaceId, q }: { workspaceId: string; q: string },
): Promise<UserSuggestion[]> {
  assertCan(actor, "user.create", { type: "workspace", workspaceId });
  await assertWorkspaceInOrg(db, actor, workspaceId);

  const trimmed = q.trim();
  if (trimmed.length === 0) return [];
  // `%`, `_` and `\` typed into the box match themselves, not any text.
  const pattern = `%${trimmed.replace(/[\\%_]/g, "\\$&")}%`;

  const rows = await db
    .select({ name: user.name, email: user.email, banned: user.banned })
    .from(user)
    .where(
      and(
        eq(user.orgId, actor.orgId),
        or(ilike(user.email, pattern), ilike(user.name, pattern)),
        notExists(
          db
            .select({ one: workspaceMembers.userId })
            .from(workspaceMembers)
            .where(
              and(
                eq(workspaceMembers.workspaceId, workspaceId),
                eq(workspaceMembers.userId, user.id),
                isNull(workspaceMembers.removedAt),
              ),
            ),
        ),
      ),
    )
    .orderBy(asc(user.name))
    .limit(8);

  return rows.map((r) => ({ name: r.name, email: r.email, deactivated: r.banned === true }));
}
