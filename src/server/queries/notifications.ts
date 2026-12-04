import { and, count, desc, eq, inArray, isNull } from "drizzle-orm";
import { summarizeNotification } from "@/lib/notifications";
import type { createDb } from "@/server/db";
import { notifications, workItems } from "@/server/db/schema";

type Db = ReturnType<typeof createDb>;

/** One notification as the bell shows it. JSON-safe: dates are ISO strings. */
export type NotificationView = {
  id: string;
  type: string;
  payload: unknown;
  link: string | null;
  read: boolean;
  createdAt: string;
  summary: string;
};

export type NotificationList = { unreadCount: number; items: NotificationView[] };

/**
 * The bell's data for one user: the unread count over all their notifications, and the latest
 * `limit` notifications (read or not), newest first. Scoped to `userId` only — a user only ever sees
 * their own notifications, so there is no separate permission check.
 */
export async function listNotifications(db: Db, userId: string, limit = 20): Promise<NotificationList> {
  const [rows, [unread]] = await Promise.all([
    db
      .select()
      .from(notifications)
      .where(eq(notifications.recipientId, userId))
      .orderBy(desc(notifications.createdAt), desc(notifications.id))
      .limit(limit),
    db
      .select({ n: count() })
      .from(notifications)
      .where(and(eq(notifications.recipientId, userId), isNull(notifications.readAt))),
  ]);

  // Instant work-item notifications store only the item's key and number; look the titles up so the
  // summary line can name the item.
  const itemIds = [
    ...new Set(
      rows
        .map((r) => (r.payload as { workItemId?: unknown }).workItemId)
        .filter((id): id is string => typeof id === "string"),
    ),
  ];
  const titleRows =
    itemIds.length === 0
      ? []
      : await db.select({ id: workItems.id, title: workItems.title }).from(workItems).where(inArray(workItems.id, itemIds));
  const titles = new Map(titleRows.map((r) => [r.id, r.title]));

  return {
    unreadCount: unread?.n ?? 0,
    items: rows.map((r) => {
      const workItemId = (r.payload as { workItemId?: unknown }).workItemId;
      return {
        id: r.id,
        type: r.type,
        payload: r.payload,
        link: r.link,
        read: r.readAt !== null,
        createdAt: r.createdAt.toISOString(),
        summary: summarizeNotification(r.type, r.payload, typeof workItemId === "string" ? titles.get(workItemId) : undefined),
      };
    }),
  };
}
