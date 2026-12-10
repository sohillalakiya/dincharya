import { and, count, desc, eq, isNull } from "drizzle-orm";
import { notificationDetail, summarizeNotification } from "@/lib/notifications";
import type { createDb } from "@/server/db";
import { notifications } from "@/server/db/schema";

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
  /** The blocker text or note excerpt, shown under the summary; null for other types. */
  detail: string | null;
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

  // Every summary comes from the payload alone: instant work-item notifications save the item's title
  // when they are sent (D3), so a rename or a lost right to see the item doesn't change them (B11).
  return {
    unreadCount: unread?.n ?? 0,
    items: rows.map((r) => ({
      id: r.id,
      type: r.type,
      payload: r.payload,
      link: r.link,
      read: r.readAt !== null,
      createdAt: r.createdAt.toISOString(),
      summary: summarizeNotification(r.type, r.payload),
      detail: notificationDetail(r.type, r.payload),
    })),
  };
}
