import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { listMyOpenItems, MY_OPEN_ITEMS_LIMIT } from "@/server/queries/plannable";
import { getTodayView } from "@/server/queries/today";
import { createWorkItem } from "@/server/services/work-items";
import { listWorkItems } from "@/server/queries/work-items";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeDayPlan, makeEntry, makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

const DATE = "2026-12-08";

/** WEB (Asia/Kolkata) with Asha, another member Ravi, and their lead Leo. */
async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, timezone: "Asia/Kolkata" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const asha = await makeUser(db, { orgId: org.id, name: "Asha" });
  const ravi = await makeUser(db, { orgId: org.id, name: "Ravi" });
  const leo = await makeUser(db, { orgId: org.id, name: "Leo" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: asha.id, role: "member" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: ravi.id, role: "member" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: leo.id, role: "lead" });
  return { org, project, asha, ravi, actor: await actorFor(db, asha.id), asLeo: await actorFor(db, leo.id) };
}

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

describe("listMyOpenItems (user's call, 2026-12-08)", () => {
  test("lists the actor's own open items, newest first, including one made with Create only", async () => {
    const { org, project, asha, ravi, actor, asLeo } = await setup();
    const base = { orgId: org.id, projectId: project.id };
    // Create only: assigned to Asha, private to her until it is in a submitted plan. Numbered first (WEB-1).
    const createdOnly = await createWorkItem(db, actor, {
      projectId: project.id,
      source: "today",
      type: "task",
      title: "Write the release notes",
      description: "Later.",
      priority: "medium",
      estimateDays: 1,
    });
    const mine = await makeWorkItem(db, { ...base, number: 2, reporterId: ravi.id, assigneeId: asha.id, status: "in_progress" });
    // Left out: unassigned, someone else's, done, cancelled, deleted.
    await makeWorkItem(db, { ...base, number: 3, reporterId: asha.id, assigneeId: null });
    await makeWorkItem(db, { ...base, number: 4, reporterId: ravi.id, assigneeId: ravi.id });
    await makeWorkItem(db, { ...base, number: 5, reporterId: asha.id, assigneeId: asha.id, status: "done" });
    await makeWorkItem(db, { ...base, number: 6, reporterId: asha.id, assigneeId: asha.id, status: "cancelled" });
    await makeWorkItem(db, { ...base, number: 7, reporterId: asha.id, assigneeId: asha.id, deletedAt: new Date() });

    const result = await listMyOpenItems(db, actor, { projectId: project.id, date: DATE });
    expect(result.items.map((i) => i.id)).toEqual([mine.id, createdOnly.id]);
    expect(result.total).toBe(2);
    expect(result.items[1]).toMatchObject({ title: "Write the release notes", daysWorked: 0, overEstimate: false });

    // The lead does not see the created-only item yet.
    const leoSees = await listWorkItems(db, asLeo, project.id, {});
    expect(leoSees.map((r) => r.id)).not.toContain(createdOnly.id);
  });

  test("leaves out items already in today's plan and the ids passed as excludeIds", async () => {
    const { org, project, asha, actor } = await setup();
    const base = { orgId: org.id, projectId: project.id, reporterId: asha.id, assigneeId: asha.id };
    const planned = await makeWorkItem(db, { ...base, number: 1 });
    const suggested = await makeWorkItem(db, { ...base, number: 2, status: "in_progress" });
    const free = await makeWorkItem(db, { ...base, number: 3 });
    const plan = await makeDayPlan(db, { orgId: org.id, userId: asha.id, projectId: project.id, date: DATE });
    await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: planned.id, position: 0 });

    const result = await listMyOpenItems(db, actor, { projectId: project.id, date: DATE, excludeIds: [suggested.id] });
    expect(result.items.map((i) => i.id)).toEqual([free.id]);
  });

  test(`shows at most ${MY_OPEN_ITEMS_LIMIT} and reports the total`, async () => {
    const { org, project, asha, actor } = await setup();
    for (let n = 1; n <= MY_OPEN_ITEMS_LIMIT + 3; n++) {
      await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: asha.id, assigneeId: asha.id, number: n });
    }
    const result = await listMyOpenItems(db, actor, { projectId: project.id, date: DATE });
    expect(result.items).toHaveLength(MY_OPEN_ITEMS_LIMIT);
    expect(result.total).toBe(MY_OPEN_ITEMS_LIMIT + 3);
    expect(result.items[0].number).toBe(MY_OPEN_ITEMS_LIMIT + 3);
  });

  test("getTodayView fills it on an open day and leaves it empty on a past day", async () => {
    const { org, project, asha, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: asha.id, assigneeId: asha.id, number: 1 });
    const now = new Date("2026-12-08T03:00:00Z");

    const today = await getTodayView(db, actor, now);
    expect(today[0].projects[0].myOpenItems.items.map((i) => i.id)).toEqual([item.id]);

    const past = await getTodayView(db, actor, now, { date: "2026-12-07" });
    expect(past[0].projects[0].myOpenItems).toEqual({ items: [], total: 0 });
  });
});
