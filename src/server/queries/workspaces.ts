import { and, asc, eq, getTableColumns, isNull, sql } from "drizzle-orm";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { user, workspaceMembers, workspaces } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

/**
 * The workspace for the slug, scoped to the actor's org. Throws `NOT_FOUND` both when no such
 * workspace exists in the org and when it exists but is not visible to the actor (`workspace.view`),
 * so a workspace outside the actor's scope never leaks its existence.
 */
export async function getWorkspaceBySlug(db: Db, actor: Actor, slug: string) {
  const [ws] = await db
    .select()
    .from(workspaces)
    .where(and(eq(workspaces.orgId, actor.orgId), eq(workspaces.slug, slug)));
  if (!ws) throw new AppError("NOT_FOUND", "Not found");

  assertCan(actor, "workspace.view", { type: "workspace", workspaceId: ws.id });
  return ws;
}

/**
 * Every workspace in the actor's org, for the Super-Admin `/admin` workspace list, with its number of
 * active (not archived) projects and active (`removed_at` null) members.
 */
export async function listWorkspaces(db: Db, actor: Actor) {
  return db
    .select({
      ...getTableColumns(workspaces),
      // Raw, table-qualified names: inside a `sql` subquery Drizzle renders bare column names, so
      // "workspace_id" = "id" would compare two columns of the inner table.
      projectCount: sql<number>`(
        select count(*)::int from "projects" p
        where p."workspace_id" = "workspaces"."id" and p."archived_at" is null
      )`.mapWith(Number),
      memberCount: sql<number>`(
        select count(*)::int from "workspace_members" m
        where m."workspace_id" = "workspaces"."id" and m."removed_at" is null
      )`.mapWith(Number),
    })
    .from(workspaces)
    .where(eq(workspaces.orgId, actor.orgId))
    .orderBy(asc(workspaces.name));
}

/**
 * The active (`removed_at` null) admins of a workspace, for the Super-Admin `/admin` roster: who to
 * demote, deactivate/reactivate, or reset the password of.
 */
export async function listWorkspaceAdmins(db: Db, workspaceId: string) {
  return db
    .select({
      userId: user.id,
      name: user.name,
      email: user.email,
      banned: user.banned,
      mustChangePassword: user.mustChangePassword,
    })
    .from(workspaceMembers)
    .innerJoin(user, eq(workspaceMembers.userId, user.id))
    .where(
      and(
        eq(workspaceMembers.workspaceId, workspaceId),
        eq(workspaceMembers.role, "admin"),
        isNull(workspaceMembers.removedAt),
      ),
    )
    .orderBy(asc(user.name));
}

/**
 * The org's Super Admins, for the `/admin` roster (user's call, 2026-12-08): who can be removed, and
 * who still counts toward "the last active Super Admin". Requires `superAdmin.manage`.
 */
export async function listSuperAdmins(db: Db, actor: Actor) {
  assertCan(actor, "superAdmin.manage", { type: "org" });
  return db
    .select({
      userId: user.id,
      name: user.name,
      email: user.email,
      banned: user.banned,
      mustChangePassword: user.mustChangePassword,
    })
    .from(user)
    .where(and(eq(user.orgId, actor.orgId), eq(user.isSuperAdmin, true)))
    .orderBy(asc(user.name));
}
