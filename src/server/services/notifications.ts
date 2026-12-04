import { and, eq, inArray, isNull } from "drizzle-orm";
import type { createDb } from "@/server/db";
import { notifications } from "@/server/db/schema";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

/**
 * Sets `read_at` on the given notifications that belong to the actor and are still unread. Ids of
 * other users' notifications (or already-read ones) are silently left alone: the recipient filter is
 * the permission check.
 */
export async function markRead(db: Db, actor: Actor, { ids }: { ids: string[] }): Promise<void> {
  if (ids.length === 0) return;
  const now = new Date();
  await db
    .update(notifications)
    .set({ readAt: now, updatedAt: now })
    .where(and(inArray(notifications.id, ids), eq(notifications.recipientId, actor.userId), isNull(notifications.readAt)));
}

/** Sets `read_at` on every unread notification of the actor. */
export async function markAllRead(db: Db, actor: Actor): Promise<void> {
  const now = new Date();
  await db
    .update(notifications)
    .set({ readAt: now, updatedAt: now })
    .where(and(eq(notifications.recipientId, actor.userId), isNull(notifications.readAt)));
}
