import { and, eq, inArray, isNull } from "drizzle-orm";
import type { createDb } from "@/server/db";
import { projectMembers, projects, workspaceMembers, workspaces } from "@/server/db/schema";
import { AppError } from "@/server/result";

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
