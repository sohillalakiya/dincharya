import { and, eq, inArray, isNull } from "drizzle-orm";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { projectMembers, projects, user, workspaceMembers, workspaces } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;
// The callback parameter type of `db.transaction(...)`: a `NodePgTransaction`, which supports the
// same `select`/`insert`/`update` query builders as `Db` but not a nested `.transaction()`.
type Tx = Parameters<Db["transaction"]>[0] extends (tx: infer T) => Promise<unknown> ? T : never;

/**
 * Inserts a workspace member, or — if a row already exists for this `(workspaceId, userId)` pair,
 * even a previously-removed one — restores it: `removed_at` null, a fresh `joined_at`.
 */
export async function addWorkspaceMember(
  tx: Tx,
  { workspaceId, userId, role }: { workspaceId: string; userId: string; role: "admin" | "member" },
): Promise<void> {
  const [existing] = await tx
    .select({ id: workspaceMembers.id })
    .from(workspaceMembers)
    .where(and(eq(workspaceMembers.workspaceId, workspaceId), eq(workspaceMembers.userId, userId)));

  if (existing) {
    await tx
      .update(workspaceMembers)
      .set({ role, removedAt: null, joinedAt: new Date() })
      .where(eq(workspaceMembers.id, existing.id));
    return;
  }

  const [ws] = await tx.select({ orgId: workspaces.orgId }).from(workspaces).where(eq(workspaces.id, workspaceId));
  if (!ws) throw new AppError("NOT_FOUND", "Not found");

  await tx.insert(workspaceMembers).values({ orgId: ws.orgId, workspaceId, userId, role, joinedAt: new Date() });
}

/**
 * Sets `removed_at` on the workspace membership and on every project membership the user holds in
 * a project that belongs to that workspace — removal from a workspace loses every project inside it.
 */
export async function removeWorkspaceMember(
  tx: Tx,
  { workspaceId, userId }: { workspaceId: string; userId: string },
): Promise<void> {
  await tx
    .update(workspaceMembers)
    .set({ removedAt: new Date() })
    .where(
      and(
        eq(workspaceMembers.workspaceId, workspaceId),
        eq(workspaceMembers.userId, userId),
        isNull(workspaceMembers.removedAt),
      ),
    );

  const projectRows = await tx.select({ id: projects.id }).from(projects).where(eq(projects.workspaceId, workspaceId));
  if (projectRows.length === 0) return;

  await tx
    .update(projectMembers)
    .set({ removedAt: new Date() })
    .where(
      and(
        inArray(
          projectMembers.projectId,
          projectRows.map((p) => p.id),
        ),
        eq(projectMembers.userId, userId),
        isNull(projectMembers.removedAt),
      ),
    );
}

/**
 * Links a user to a workspace without ever changing an active membership (R2): an active row is left
 * as it is (an admin stays an admin); a removed row is restored as `member` with a fresh `joined_at`;
 * no row inserts a `member`. Like `addWorkspaceMember`, it does no authorization.
 */
export async function ensureWorkspaceMember(
  tx: Tx,
  { workspaceId, userId }: { workspaceId: string; userId: string },
): Promise<void> {
  const [active] = await tx
    .select({ id: workspaceMembers.id })
    .from(workspaceMembers)
    .where(
      and(
        eq(workspaceMembers.workspaceId, workspaceId),
        eq(workspaceMembers.userId, userId),
        isNull(workspaceMembers.removedAt),
      ),
    );
  if (active) return;

  await addWorkspaceMember(tx, { workspaceId, userId, role: "member" });
}

/**
 * Inserts a project member, or — if a row already exists for this `(projectId, userId)` pair —
 * restores it (`removed_at` null, a fresh `joined_at`, role set) when it was removed, or just sets
 * the role when it is already active. Then makes sure the user is in the project's workspace (R2),
 * via `ensureWorkspaceMember`: never demotes an active workspace membership. Does no authorization.
 */
export async function addProjectMember(
  tx: Tx,
  { projectId, userId, role }: { projectId: string; userId: string; role: "lead" | "member" },
): Promise<void> {
  const [project] = await tx
    .select({ orgId: projects.orgId, workspaceId: projects.workspaceId })
    .from(projects)
    .where(eq(projects.id, projectId));
  if (!project) throw new AppError("NOT_FOUND", "Not found");

  const [existing] = await tx
    .select({ id: projectMembers.id, removedAt: projectMembers.removedAt })
    .from(projectMembers)
    .where(and(eq(projectMembers.projectId, projectId), eq(projectMembers.userId, userId)));

  if (existing) {
    if (existing.removedAt !== null) {
      await tx
        .update(projectMembers)
        .set({ role, removedAt: null, joinedAt: new Date() })
        .where(eq(projectMembers.id, existing.id));
    } else {
      await tx.update(projectMembers).set({ role }).where(eq(projectMembers.id, existing.id));
    }
  } else {
    await tx.insert(projectMembers).values({ orgId: project.orgId, projectId, userId, role, joinedAt: new Date() });
  }

  await ensureWorkspaceMember(tx, { workspaceId: project.workspaceId, userId });
}

/** Loads the project in the actor's org and checks `project.manage` on its workspace; `NOT_FOUND` otherwise. */
async function loadManagedProject(db: Db, actor: Actor, projectId: string) {
  const [project] = await db
    .select()
    .from(projects)
    .where(and(eq(projects.id, projectId), eq(projects.orgId, actor.orgId)));
  if (!project) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "project.manage", { type: "workspace", workspaceId: project.workspaceId });
  return project;
}

/**
 * Adds (or restores) a user as a project member or lead. Requires `project.manage` on the project's
 * workspace. The target user must exist in the actor's org. Restores the user's workspace membership
 * too when it is missing or removed (R2); never demotes an active one.
 */
export async function addMemberToProject(
  db: Db,
  actor: Actor,
  { projectId, userId, role }: { projectId: string; userId: string; role: "lead" | "member" },
): Promise<void> {
  const project = await loadManagedProject(db, actor, projectId);

  const [target] = await db
    .select({ id: user.id })
    .from(user)
    .where(and(eq(user.id, userId), eq(user.orgId, actor.orgId)));
  if (!target) throw new AppError("NOT_FOUND", "Not found");

  await db.transaction((tx) => addProjectMember(tx, { projectId: project.id, userId, role }));
}

/** Changes a project member's role between `lead` and `member`. Requires `project.manage`. Demoting or removing the last lead is allowed. */
export async function setProjectRole(
  db: Db,
  actor: Actor,
  { projectId, userId, role }: { projectId: string; userId: string; role: "lead" | "member" },
): Promise<void> {
  const project = await loadManagedProject(db, actor, projectId);

  const [existing] = await db
    .select({ id: projectMembers.id })
    .from(projectMembers)
    .where(
      and(eq(projectMembers.projectId, project.id), eq(projectMembers.userId, userId), isNull(projectMembers.removedAt)),
    );
  if (!existing) throw new AppError("NOT_FOUND", "Not found");

  await db.update(projectMembers).set({ role }).where(eq(projectMembers.id, existing.id));
}

/**
 * Sets `removed_at` on a project membership. Requires `project.manage`. Never touches the workspace
 * membership. Removing the last lead is allowed; alerts then go to the workspace admins (sprint 9).
 */
export async function removeProjectMember(
  db: Db,
  actor: Actor,
  { projectId, userId }: { projectId: string; userId: string },
): Promise<void> {
  const project = await loadManagedProject(db, actor, projectId);

  const [existing] = await db
    .select({ id: projectMembers.id })
    .from(projectMembers)
    .where(
      and(eq(projectMembers.projectId, project.id), eq(projectMembers.userId, userId), isNull(projectMembers.removedAt)),
    );
  if (!existing) throw new AppError("NOT_FOUND", "Not found");

  await db.update(projectMembers).set({ removedAt: new Date() }).where(eq(projectMembers.id, existing.id));
}
