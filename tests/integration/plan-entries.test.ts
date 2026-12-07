import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { dayPlans, planEntries, workItems } from "@/server/db/schema";
import { addEntry, removeEntry, reorderEntries, setEntryDone, setTodayNote } from "@/server/services/day-plans";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import {
  makeDayPlan,
  makeMember,
  makeOrg,
  makeProject,
  makeUser,
  makeWorkItem,
  makeWorkspace,
} from "../helpers/factories";

const NOW = new Date("2026-12-02T08:00:00Z"); // 13:30 Asia/Kolkata, local date 2026-12-02

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const planner = await makeUser(db, { orgId: org.id, name: "Planner" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: planner.id, role: "member" });
  return { org, ws, project, planner, actor: await actorFor(db, planner.id) };
}

describe("addEntry", () => {
  test("rejects an item from another project", async () => {
    const { org, ws, project, planner, actor } = await setup();
    const otherProject = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "OPS" });
    const item = await makeWorkItem(db, { orgId: org.id, projectId: otherProject.id, reporterId: planner.id });

    await expect(addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW })).rejects.toMatchObject({
      code: "VALIDATION",
    });
  });

  test("rejects an item assigned to someone else", async () => {
    const { org, project, planner, actor } = await setup();
    const other = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: other.id, role: "member" });
    const item = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: planner.id,
      assigneeId: other.id,
    });

    await expect(addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW })).rejects.toMatchObject({
      code: "VALIDATION",
    });
  });

  test.each(["done", "cancelled"] as const)("rejects a %s item", async (status) => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id, status });

    await expect(addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW })).rejects.toMatchObject({
      code: "VALIDATION",
    });
  });

  test("rejects a soft-deleted item", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: planner.id,
      deletedAt: new Date(),
    });

    await expect(addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW })).rejects.toMatchObject({
      code: "VALIDATION",
    });
  });

  test("rejects an item already in today's plan", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });

    await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW });
    await expect(addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW })).rejects.toMatchObject({
      code: "VALIDATION",
    });

    const rows = await db.select().from(planEntries).where(eq(planEntries.workItemId, item.id));
    expect(rows).toHaveLength(1);
  });

  test("rejects adding to a closed plan", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    await makeDayPlan(db, {
      orgId: org.id,
      userId: planner.id,
      projectId: project.id,
      date: "2026-12-02",
      eodSubmittedAt: new Date(),
    });

    await expect(addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW })).rejects.toMatchObject({
      code: "VALIDATION",
      message: "The plan is closed",
    });
  });

  test("an unassigned open item becomes assigned to the actor and in_progress", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: planner.id,
      status: "open",
      assigneeId: null,
    });

    await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW });

    const [row] = await db.select().from(workItems).where(eq(workItems.id, item.id));
    expect(row.assigneeId).toBe(planner.id);
    expect(row.status).toBe("in_progress");
  });

  test("position is 0 for the first entry and increments for the next", async () => {
    const { org, project, planner, actor } = await setup();
    const item1 = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const item2 = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });

    const entry1 = await addEntry(db, actor, { projectId: project.id, workItemId: item1.id, now: NOW });
    const entry2 = await addEntry(db, actor, { projectId: project.id, workItemId: item2.id, now: NOW });

    expect(entry1.position).toBe(0);
    expect(entry2.position).toBe(1);
  });

  test("two concurrent addEntry calls for the same item give one entry and one VALIDATION", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });

    const results = await Promise.allSettled([
      addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW }),
      addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW }),
    ]);

    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    const rejected = results.filter((r) => r.status === "rejected") as PromiseRejectedResult[];
    expect(rejected).toHaveLength(1);
    expect(rejected[0].reason).toMatchObject({ code: "VALIDATION" });

    const rows = await db.select().from(planEntries).where(eq(planEntries.workItemId, item.id));
    expect(rows).toHaveLength(1);
  });
});

describe("removeEntry", () => {
  test("another user calling removeEntry on my entry gets NOT_FOUND", async () => {
    const { org, project, planner, actor } = await setup();
    const other = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: other.id, role: "member" });
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const entry = await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW });

    const otherActor = await actorFor(db, other.id);
    await expect(removeEntry(db, otherActor, { entryId: entry.id, now: NOW })).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
  });

  test("the owner can remove their own entry", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const entry = await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW });

    await removeEntry(db, actor, { entryId: entry.id, now: NOW });

    const rows = await db.select().from(planEntries).where(eq(planEntries.id, entry.id));
    expect(rows).toHaveLength(0);
  });

  test("removing the last entry of today's submitted plan puts it back to not submitted; with entries left it stays submitted", async () => {
    const { org, project, planner, actor } = await setup();
    const first = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id, number: 1 });
    const second = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id, number: 2 });
    const a = await addEntry(db, actor, { projectId: project.id, workItemId: first.id, now: NOW });
    const b = await addEntry(db, actor, { projectId: project.id, workItemId: second.id, now: NOW });
    // Submitted late (after 10:30 IST plan-due).
    await db.update(dayPlans).set({ planSubmittedAt: NOW, latePlan: true }).where(eq(dayPlans.id, a.dayPlanId));
    const plan = async () => (await db.select().from(dayPlans).where(eq(dayPlans.id, a.dayPlanId)))[0];

    await removeEntry(db, actor, { entryId: a.id, now: NOW });
    expect(await plan()).toMatchObject({ planSubmittedAt: NOW, latePlan: true });

    await removeEntry(db, actor, { entryId: b.id, now: NOW });
    expect(await plan()).toMatchObject({ planSubmittedAt: null, latePlan: false });
  });

  test("removing the last entry of a past day's submitted plan leaves it submitted", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const yesterday = await makeDayPlan(db, {
      orgId: org.id,
      userId: planner.id,
      projectId: project.id,
      date: "2026-12-01",
      planSubmittedAt: new Date("2026-12-01T04:00:00Z"),
    });
    const [entry] = await db.insert(planEntries).values({ orgId: org.id, dayPlanId: yesterday.id, workItemId: item.id, position: 0 }).returning();

    await removeEntry(db, actor, { entryId: entry.id, now: NOW });

    const [row] = await db.select().from(dayPlans).where(eq(dayPlans.id, yesterday.id));
    expect(row.planSubmittedAt).toEqual(new Date("2026-12-01T04:00:00Z"));
  });

  test("rejects removing from a closed plan", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const entry = await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW });
    await db.update(dayPlans).set({ eodSubmittedAt: new Date() }).where(eq(dayPlans.id, entry.dayPlanId));

    await expect(removeEntry(db, actor, { entryId: entry.id, now: NOW })).rejects.toMatchObject({
      code: "VALIDATION",
      message: "The plan is closed",
    });
  });
});

describe("reorderEntries", () => {
  test("sets position to 0..n-1 following the given order", async () => {
    const { org, project, planner, actor } = await setup();
    const itemA = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const itemB = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const itemC = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });

    const entryA = await addEntry(db, actor, { projectId: project.id, workItemId: itemA.id, now: NOW });
    const entryB = await addEntry(db, actor, { projectId: project.id, workItemId: itemB.id, now: NOW });
    const entryC = await addEntry(db, actor, { projectId: project.id, workItemId: itemC.id, now: NOW });

    await reorderEntries(db, actor, { dayPlanId: entryA.dayPlanId, entryIds: [entryC.id, entryA.id, entryB.id] });

    const rows = await db.select().from(planEntries).where(eq(planEntries.dayPlanId, entryA.dayPlanId));
    const byId = new Map(rows.map((r) => [r.id, r.position]));
    expect(byId.get(entryC.id)).toBe(0);
    expect(byId.get(entryA.id)).toBe(1);
    expect(byId.get(entryB.id)).toBe(2);
  });

  test("another user reordering my plan gets NOT_FOUND", async () => {
    const { org, project, planner, actor } = await setup();
    const other = await makeUser(db, { orgId: org.id });
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const entry = await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW });

    const otherActor = await actorFor(db, other.id);
    await expect(
      reorderEntries(db, otherActor, { dayPlanId: entry.dayPlanId, entryIds: [entry.id] }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
});

describe("setTodayNote", () => {
  test("updates the entry's today_note", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const entry = await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW });

    await setTodayNote(db, actor, { entryId: entry.id, todayNote: "Focus on the API" });

    const [row] = await db.select().from(planEntries).where(eq(planEntries.id, entry.id));
    expect(row.todayNote).toBe("Focus on the API");
  });
});

describe("setEntryDone", () => {
  test("done: true sets status to done, done: false sets it back to planned", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const entry = await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: NOW });

    await setEntryDone(db, actor, { entryId: entry.id, done: true });
    const [done] = await db.select().from(planEntries).where(eq(planEntries.id, entry.id));
    expect(done.status).toBe("done");

    await setEntryDone(db, actor, { entryId: entry.id, done: false });
    const [planned] = await db.select().from(planEntries).where(eq(planEntries.id, entry.id));
    expect(planned.status).toBe("planned");
  });
});
