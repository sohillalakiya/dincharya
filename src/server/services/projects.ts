import { and, eq } from "drizzle-orm";
import {
  createProjectSchema,
  projectIdSchema,
  renameProjectSchema,
} from "@/lib/validation/projects";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { projects } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";
import { assertWorkspaceInOrg } from "./scope";

type Db = ReturnType<typeof createDb>;

/** True for the Postgres unique-violation raised by `projects_workspace_id_key_idx`. */
function isUniqueViolation(error: unknown): boolean {
  return (error as { cause?: { code?: string } })?.cause?.code === "23505";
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
 * Creates a project (key unchanging, `next_item_number` 1). Requires `project.manage`.
 * Throws `VALIDATION`, `NOT_FOUND` (workspace outside the actor's org or not manageable) or `CONFLICT` (key taken).
 */
export async function createProject(db: Db, actor: Actor, input: unknown) {
  const parsed = createProjectSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { workspaceId, name, key } = parsed.data;

  await assertWorkspaceInOrg(db, actor, workspaceId);
  assertCan(actor, "project.manage", { type: "workspace", workspaceId });

  try {
    const [project] = await db.insert(projects).values({ orgId: actor.orgId, workspaceId, name, key }).returning();
    return project;
  } catch (error) {
    if (isUniqueViolation(error)) {
      throw new AppError("CONFLICT", "A project with this key already exists in this workspace");
    }
    throw error;
  }
}

/** Renames a project. The key is never touched. Requires `project.manage`. */
export async function renameProject(db: Db, actor: Actor, input: unknown) {
  const parsed = renameProjectSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { projectId, name } = parsed.data;
  await loadManagedProject(db, actor, projectId);

  const [project] = await db
    .update(projects)
    .set({ name, updatedAt: new Date() })
    .where(eq(projects.id, projectId))
    .returning();
  return project;
}

async function setArchivedAt(db: Db, actor: Actor, input: unknown, archivedAt: Date | null) {
  const parsed = projectIdSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { projectId } = parsed.data;
  await loadManagedProject(db, actor, projectId);

  const [project] = await db
    .update(projects)
    .set({ archivedAt, updatedAt: new Date() })
    .where(eq(projects.id, projectId))
    .returning();
  return project;
}

/** Sets `archived_at` to now. Requires `project.manage`. */
export function archiveProject(db: Db, actor: Actor, input: unknown) {
  return setArchivedAt(db, actor, input, new Date());
}

/** Clears `archived_at`. Requires `project.manage`. */
export function unarchiveProject(db: Db, actor: Actor, input: unknown) {
  return setArchivedAt(db, actor, input, null);
}
