import { and, asc, eq, isNull } from "drizzle-orm";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { projectMembers, projects, user, workspaceMembers, workspaces } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

/** Loads the project (any org) and checks `project.manage` on its workspace; `NOT_FOUND` otherwise. */
async function assertProjectManage(db: Db, actor: Actor, projectId: string): Promise<{ workspaceId: string }> {
  const [project] = await db.select({ workspaceId: projects.workspaceId }).from(projects).where(eq(projects.id, projectId));
  if (!project) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "project.manage", { type: "workspace", workspaceId: project.workspaceId });
  return project;
}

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
    .select({ id: workspaces.id, timezone: workspaces.timezone })
    .from(workspaces)
    .where(and(eq(workspaces.orgId, actor.orgId), eq(workspaces.slug, wsSlug)));
  if (!ws) throw new AppError("NOT_FOUND", "Not found");

  const [project] = await db
    .select()
    .from(projects)
    .where(and(eq(projects.workspaceId, ws.id), eq(projects.key, key)));
  if (!project) throw new AppError("NOT_FOUND", "Not found");

  assertCan(actor, "project.view", { type: "project", projectId: project.id, workspaceId: ws.id });
  // The workspace's timezone rides along so pages can show instants in the workspace's local time.
  return { ...project, workspaceTimezone: ws.timezone };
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

export type ProjectMemberRow = {
  userId: string;
  name: string;
  email: string;
  role: "lead" | "member";
  joinedAt: Date;
};

/** Active members and leads of a project, ordered by name, for the project's Members page (`project.manage`). */
export async function listProjectMembers(db: Db, actor: Actor, projectId: string): Promise<ProjectMemberRow[]> {
  await assertProjectManage(db, actor, projectId);

  return db
    .select({
      userId: user.id,
      name: user.name,
      email: user.email,
      role: projectMembers.role,
      joinedAt: projectMembers.joinedAt,
    })
    .from(projectMembers)
    .innerJoin(user, eq(projectMembers.userId, user.id))
    .where(and(eq(projectMembers.projectId, projectId), isNull(projectMembers.removedAt)))
    .orderBy(asc(user.name));
}

export type ProjectMemberCandidate = { userId: string; name: string; email: string };

/**
 * Active workspace members not already active in the project, ordered by name — the member picker
 * on the project's Members page (`project.manage`). Active workspace members only.
 */
export async function listProjectMemberCandidates(
  db: Db,
  actor: Actor,
  projectId: string,
): Promise<ProjectMemberCandidate[]> {
  const project = await assertProjectManage(db, actor, projectId);

  const [wsMembers, activeProjectMembers] = await Promise.all([
    db
      .select({ userId: user.id, name: user.name, email: user.email })
      .from(workspaceMembers)
      .innerJoin(user, eq(workspaceMembers.userId, user.id))
      .where(and(eq(workspaceMembers.workspaceId, project.workspaceId), isNull(workspaceMembers.removedAt)))
      .orderBy(asc(user.name)),
    db
      .select({ userId: projectMembers.userId })
      .from(projectMembers)
      .where(and(eq(projectMembers.projectId, projectId), isNull(projectMembers.removedAt))),
  ]);

  const activeIds = new Set(activeProjectMembers.map((m) => m.userId));
  return wsMembers.filter((m) => !activeIds.has(m.userId));
}
