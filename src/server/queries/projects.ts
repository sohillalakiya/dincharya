import { and, asc, eq, isNull } from "drizzle-orm";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { projectMembers, projects, user, workspaces } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

export type ProjectRow = {
  id: string;
  name: string;
  key: string;
  leadNames: string[];
  /** Active members and leads. */
  memberCount: number;
  archivedAt: Date | null;
};

/**
 * The project for the workspace slug and key, scoped to the actor's org. Every miss, and a project
 * the actor may not see (`project.view`), throws `NOT_FOUND`.
 */
export async function getProjectByKey(db: Db, actor: Actor, wsSlug: string, key: string) {
  const [ws] = await db
    .select({ id: workspaces.id })
    .from(workspaces)
    .where(and(eq(workspaces.orgId, actor.orgId), eq(workspaces.slug, wsSlug)));
  if (!ws) throw new AppError("NOT_FOUND", "Not found");

  const [project] = await db
    .select()
    .from(projects)
    .where(and(eq(projects.workspaceId, ws.id), eq(projects.key, key)));
  if (!project) throw new AppError("NOT_FOUND", "Not found");

  assertCan(actor, "project.view", { type: "project", projectId: project.id, workspaceId: ws.id });
  return project;
}

/** Every project of a workspace (archived too), ordered by name, for the settings Projects tab (`project.manage`). */
export async function listProjects(db: Db, actor: Actor, workspaceId: string): Promise<ProjectRow[]> {
  assertCan(actor, "project.manage", { type: "workspace", workspaceId });

  const [projectRows, memberRows] = await Promise.all([
    db
      .select()
      .from(projects)
      .where(and(eq(projects.orgId, actor.orgId), eq(projects.workspaceId, workspaceId)))
      .orderBy(asc(projects.name)),
    db
      .select({ projectId: projectMembers.projectId, role: projectMembers.role, name: user.name })
      .from(projectMembers)
      .innerJoin(projects, eq(projectMembers.projectId, projects.id))
      .innerJoin(user, eq(projectMembers.userId, user.id))
      .where(and(eq(projects.workspaceId, workspaceId), isNull(projectMembers.removedAt)))
      .orderBy(asc(user.name)),
  ]);

  return projectRows.map((p) => {
    const members = memberRows.filter((m) => m.projectId === p.id);
    return {
      id: p.id,
      name: p.name,
      key: p.key,
      leadNames: members.filter((m) => m.role === "lead").map((m) => m.name),
      memberCount: members.length,
      archivedAt: p.archivedAt,
    };
  });
}
