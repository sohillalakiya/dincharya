import type { createDb } from "@/server/db";
import { notifications } from "@/server/db/schema";

type Db = ReturnType<typeof createDb>;
// The callback parameter type of `db.transaction(...)`: a `NodePgTransaction`, which supports the
// same `select`/`insert`/`update` query builders as `Db` but not a nested `.transaction()`.
type Tx = Parameters<Db["transaction"]>[0] extends (tx: infer T) => Promise<unknown> ? T : never;

// This sprint only needs these two; later sprints extend the union.
export type NotificationType = "work_item_assigned" | "work_item_noted";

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
