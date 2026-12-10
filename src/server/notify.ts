import { and, eq, isNull } from "drizzle-orm";
import type { createDb } from "@/server/db";
import { notifications, projectMembers, projects, user, workspaceMembers } from "@/server/db/schema";
import type { NotificationType } from "@/lib/notifications";

type Db = ReturnType<typeof createDb>;
// The callback parameter type of `db.transaction(...)`: a `NodePgTransaction`, which supports the
// same `select`/`insert`/`update` query builders as `Db` but not a nested `.transaction()`.
export type Tx = Parameters<Db["transaction"]>[0] extends (tx: infer T) => Promise<unknown> ? T : never;

// Every type lives in `src/lib/notifications.ts`, next to the payload shapes the bell reads.
export type { NotificationType };

/**
 * Inserts one `notifications` row per recipient, inside the caller's transaction. Deduplicates
 * `recipientIds` and does nothing when the (deduplicated) list is empty.
 *
 * Deviation from the plan's literal signature: `orgId` was added as a field (the plan's signature
 * omitted it, but every notification row needs one, and the caller already has it in scope).
 */
export async function notify(
  tx: Tx,
  {
    orgId,
    recipientIds,
    type,
    payload,
    link,
  }: { orgId: string; recipientIds: string[]; type: NotificationType; payload: object; link: string },
): Promise<void> {
  const ids = [...new Set(recipientIds)];
  if (ids.length === 0) return;

  await tx.insert(notifications).values(ids.map((recipientId) => ({ orgId, recipientId, type, payload, link })));
}

/** The name an instant notification shows for who acted (`actorName` in its payload, D3). */
export async function actorName(tx: Tx, userId: string): Promise<string> {
  const [row] = await tx.select({ name: user.name }).from(user).where(eq(user.id, userId));
  return row?.name ?? "Someone";
}

/**
 * Recipients for `blocker_raised` (Task 6.4, R4): the project's active leads (`project_members.role
 * = "lead"`, `removed_at` null); if there are none, falls back to the project's workspace's active
 * admins (`workspace_members.role = "admin"`, `removed_at` null) — one extra lookup of the
 * project's `workspace_id`, scoped to `orgId`.
 *
 * Deviation from the plan's literal signature (same precedent as `notify`'s own `orgId` deviation
 * above): the plan's wording omits `orgId`, but scoping the project lookup to the caller's org is
 * the same masking pattern every other service query in this app uses, so it's added as a
 * parameter. Exported (not inlined into `raiseBlocker`) so it runs inside that function's own
 * transaction (`tx`, not `db`), the same way `raiseBlocker` needs it.
 */
export async function leadRecipients(tx: Tx, orgId: string, projectId: string): Promise<string[]> {
  const leads = await tx
    .select({ userId: projectMembers.userId })
    .from(projectMembers)
    .where(and(eq(projectMembers.projectId, projectId), eq(projectMembers.role, "lead"), isNull(projectMembers.removedAt)));
  if (leads.length > 0) return leads.map((l) => l.userId);

  const [project] = await tx
    .select({ workspaceId: projects.workspaceId })
    .from(projects)
    .where(and(eq(projects.id, projectId), eq(projects.orgId, orgId)));
  if (!project) return [];

  const admins = await tx
    .select({ userId: workspaceMembers.userId })
    .from(workspaceMembers)
    .where(
      and(
        eq(workspaceMembers.workspaceId, project.workspaceId),
        eq(workspaceMembers.role, "admin"),
        isNull(workspaceMembers.removedAt),
      ),
    );
  return admins.map((a) => a.userId);
}
