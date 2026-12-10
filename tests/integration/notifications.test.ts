import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { notifications } from "@/server/db/schema";
import { listNotifications } from "@/server/queries/notifications";
import { markAllRead, markRead } from "@/server/services/notifications";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

/** Inserts `count` notifications for `recipientId`, one minute apart (the last one newest). */
async function seedNotifications(orgId: string, recipientId: string, count: number) {
  const base = new Date("2026-12-02T05:00:00Z").getTime();
  const rows = Array.from({ length: count }, (_, i) => ({
    orgId,
    recipientId,
    type: "plan_reminder",
    payload: { projectKey: "WEB", projectName: "Website", wsSlug: "web-team", date: "2026-12-02", index: i },
    link: "/today",
    createdAt: new Date(base + i * 60_000),
  }));
  return db.insert(notifications).values(rows).returning();
}

async function setup() {
  const org = await makeOrg(db);
  const asha = await makeUser(db, { orgId: org.id, name: "Asha" });
  const leo = await makeUser(db, { orgId: org.id, name: "Leo" });
  return { org, asha, leo };
}

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

describe("listNotifications", () => {
  test("25 notifications give 20 items, newest first, and unreadCount 25", async () => {
    const { org, asha } = await setup();
    await seedNotifications(org.id, asha.id, 25);

    const result = await listNotifications(db, asha.id);

    expect(result.unreadCount).toBe(25);
    expect(result.items).toHaveLength(20);
    const indexes = result.items.map((i) => (i.payload as { index: number }).index);
    expect(indexes).toEqual(Array.from({ length: 20 }, (_, i) => 24 - i));
    expect(result.items[0]).toMatchObject({ type: "plan_reminder", link: "/today", read: false });
    expect(typeof result.items[0].createdAt).toBe("string");
    expect(result.items[0].summary).toContain("WEB");
  });

  test("only the recipient's own notifications are listed", async () => {
    const { org, asha, leo } = await setup();
    await seedNotifications(org.id, asha.id, 3);
    await seedNotifications(org.id, leo.id, 2);

    expect((await listNotifications(db, leo.id)).unreadCount).toBe(2);
    expect((await listNotifications(db, leo.id)).items).toHaveLength(2);
  });

  test("a work item notification shows the title saved when it was sent, not the item's current title (B11)", async () => {
    const { org, asha } = await setup();
    const ws = await makeWorkspace(db, { orgId: org.id });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: asha.id, number: 12, title: "Renamed since" });
    await db.insert(notifications).values({
      orgId: org.id,
      recipientId: asha.id,
      type: "blocker_raised",
      payload: { workItemId: item.id, projectKey: "WEB", number: 12, title: "Fix login", actorName: "Leo", excerpt: "Waiting on keys" },
      link: "/w/x/p/WEB/work-items/12",
    });

    const [view] = (await listNotifications(db, asha.id)).items;
    expect(view.summary).toBe("Leo raised a blocker on WEB-12 Fix login");
    expect(view.detail).toBe("Waiting on keys");
  });

  test("an older notification without a saved title names only the key and number", async () => {
    const { org, asha } = await setup();
    const ws = await makeWorkspace(db, { orgId: org.id });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: asha.id, number: 12, title: "Fix login" });
    await db.insert(notifications).values({
      orgId: org.id,
      recipientId: asha.id,
      type: "work_item_assigned",
      payload: { workItemId: item.id, projectKey: "WEB", number: 12 },
      link: "/w/x/p/WEB/work-items/12",
    });

    const [view] = (await listNotifications(db, asha.id)).items;
    expect(view.summary).toBe("Assigned to you: WEB-12");
    expect(view.detail).toBeNull();
  });
});

describe("markRead and markAllRead", () => {
  test("markRead of 2 gives 23 unread", async () => {
    const { org, asha } = await setup();
    const rows = await seedNotifications(org.id, asha.id, 25);
    const actor = await actorFor(db, asha.id);

    await markRead(db, actor, { ids: [rows[0].id, rows[1].id] });

    expect((await listNotifications(db, asha.id)).unreadCount).toBe(23);
  });

  test("marking another user's notification read changes nothing", async () => {
    const { org, asha, leo } = await setup();
    const [leoRow] = await seedNotifications(org.id, leo.id, 1);

    await markRead(db, await actorFor(db, asha.id), { ids: [leoRow.id] });

    const [row] = await db.select().from(notifications).where(eq(notifications.id, leoRow.id));
    expect(row.readAt).toBeNull();
    expect((await listNotifications(db, leo.id)).unreadCount).toBe(1);
  });

  test("markRead does not move an already-read notification's read_at", async () => {
    const { org, asha } = await setup();
    const [row] = await seedNotifications(org.id, asha.id, 1);
    const actor = await actorFor(db, asha.id);
    await markRead(db, actor, { ids: [row.id] });
    const [first] = await db.select().from(notifications).where(eq(notifications.id, row.id));

    await markRead(db, actor, { ids: [row.id] });

    const [second] = await db.select().from(notifications).where(eq(notifications.id, row.id));
    expect(second.readAt?.getTime()).toBe(first.readAt?.getTime());
  });

  test("markAllRead gives 0 unread and leaves other users' notifications unread", async () => {
    const { org, asha, leo } = await setup();
    await seedNotifications(org.id, asha.id, 25);
    await seedNotifications(org.id, leo.id, 2);

    await markAllRead(db, await actorFor(db, asha.id));

    expect((await listNotifications(db, asha.id)).unreadCount).toBe(0);
    expect((await listNotifications(db, leo.id)).unreadCount).toBe(2);
  });
});
