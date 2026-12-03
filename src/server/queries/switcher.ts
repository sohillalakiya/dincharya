import { and, asc, eq, inArray } from "drizzle-orm";
import { can } from "@/server/authz";
import type { createDb } from "@/server/db";
import { projects, workspaces } from "@/server/db/schema";
import type { Actor } from "@/server/session";

export type SwitcherProject = {
  id: string;
  name: string;
  key: string;
  archivedAt: Date | null;
};

export type SwitcherWorkspace = {
  workspace: { id: string; name: string; slug: string };
  projects: SwitcherProject[];
  /** `workspace.manage`: the header shows a "Settings" link for this workspace. */
  canManage: boolean;
};

type Db = ReturnType<typeof createDb>;

/**
 * The workspaces and projects visible to the actor, for the header switcher.
 *
 * Workspace visibility: a workspace is included when the actor is a Super Admin, holds a
 * workspace-level role there (`actor.workspaceRoles`), or is an active member/lead of at least
 * one project in it (`actor.projectRoles`) even without a workspace-level membership row.
 *
 * Project visibility within an included workspace: a Super Admin or the workspace's own admin
 * sees every project (including archived ones); anyone else sees only the projects they're an
 * active member of.
 */
export async function listSwitcher(db: Db, actor: Actor): Promise<SwitcherWorkspace[]> {
  const projectIds = Object.keys(actor.projectRoles);

  const workspaceIds = new Set(Object.keys(actor.workspaceRoles));
  if (!actor.isSuperAdmin && projectIds.length > 0) {
    const memberProjects = await db
      .select({ id: projects.id, workspaceId: projects.workspaceId })
      .from(projects)
      .where(inArray(projects.id, projectIds));
    for (const p of memberProjects) workspaceIds.add(p.workspaceId);
  }

  const visibleWorkspaces = actor.isSuperAdmin
    ? await db
        .select()
        .from(workspaces)
        .where(eq(workspaces.orgId, actor.orgId))
        .orderBy(asc(workspaces.name))
    : workspaceIds.size === 0
      ? []
      : await db
          .select()
          .from(workspaces)
          .where(inArray(workspaces.id, [...workspaceIds]))
          .orderBy(asc(workspaces.name));

  const result: SwitcherWorkspace[] = [];
  for (const ws of visibleWorkspaces) {
    const isWorkspaceAdmin = actor.isSuperAdmin || actor.workspaceRoles[ws.id] === "admin";
    const projectRows = isWorkspaceAdmin
      ? await db.select().from(projects).where(eq(projects.workspaceId, ws.id)).orderBy(asc(projects.name))
      : await db
          .select()
          .from(projects)
          .where(and(eq(projects.workspaceId, ws.id), inArray(projects.id, projectIds)))
          .orderBy(asc(projects.name));

    result.push({
      workspace: { id: ws.id, name: ws.name, slug: ws.slug },
      projects: projectRows.map((p) => ({ id: p.id, name: p.name, key: p.key, archivedAt: p.archivedAt })),
      canManage: can(actor, "workspace.manage", { type: "workspace", workspaceId: ws.id }),
    });
  }

  return result;
}
