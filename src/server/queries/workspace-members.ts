import { and, asc, eq, inArray, isNull } from "drizzle-orm";
import { assertCan, can } from "@/server/authz";
import type { createDb } from "@/server/db";
import { projectMembers, projects, user, workspaceMembers } from "@/server/db/schema";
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
      canRemove:
        !isSelf &&
        can(actor, "user.removeFromWorkspace", {
          type: "workspaceMember",
          workspaceId,
          role: m.role,
          isSuperAdmin: m.isSuperAdmin,
        }),
    };
  });
}
