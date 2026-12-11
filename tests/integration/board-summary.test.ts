import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { getBoardSummary } from "@/server/board/summary";
import { tags, workItems, workItemTags } from "@/server/db/schema";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeBlocker, makeDayPlan, makeEntry, makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

/** A WEB project (Asia/Kolkata) with Asha (member) and Leo (lead), plus Wendy as a workspace admin (not a project member). */
async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, {
    orgId: org.id,
    slug: "web-team",
    timezone: "Asia/Kolkata",
    workingDays: [1, 2, 3, 4, 5],
    planDueTime: "10:30",
    eodDueTime: "19:00",
  });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const joinedAt = new Date("2026-01-01T00:00:00Z");
  const asha = await makeUser(db, { orgId: org.id, name: "Asha" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: asha.id, role: "member", joinedAt });
  const leo = await makeUser(db, { orgId: org.id, name: "Leo" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: leo.id, role: "lead", joinedAt });
  const wendy = await makeUser(db, { orgId: org.id, name: "Wendy" });
  await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: wendy.id, role: "admin", joinedAt });
  return { org, ws, project, asha, leo, wendy };
}

const NOW = new Date("2026-12-02T13:31:00Z"); // Wednesday, after 19:00 IST EOD-due

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

describe("getBoardSummary", () => {
  test("a plain member (Asha) sees only her own row (project-board #8)", async () => {
    const { asha, leo } = await setup();

    const rows = await getBoardSummary(db, await actorFor(db, asha.id), { wsSlug: "web-team", key: "WEB", now: NOW });

    expect(rows).toHaveLength(1);
    expect(rows[0]?.userId).toBe(asha.id);
    expect(rows.find((r) => r.userId === leo.id)).toBeUndefined();
  });

  test("the project's lead (Leo) sees every member's row (project-board #8)", async () => {
    const { asha, leo } = await setup();

    const rows = await getBoardSummary(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", now: NOW });

    expect(rows.map((r) => r.userId).sort()).toEqual([asha.id, leo.id].sort());
  });

  test("a workspace admin (Wendy), not herself a project member, sees every member's row (project-board #8)", async () => {
    const { asha, leo, wendy } = await setup();

    const rows = await getBoardSummary(db, await actorFor(db, wendy.id), { wsSlug: "web-team", key: "WEB", now: NOW });

    expect(rows.map((r) => r.userId).sort()).toEqual([asha.id, leo.id].sort());
    expect(rows.find((r) => r.userId === wendy.id)).toBeUndefined();
  });

  test("the name link goes to the last day with a submitted plan, not a later draft (ISSUES.md B7)", async () => {
    const { ws, project, asha, leo } = await setup();
    await makeDayPlan(db, { orgId: ws.orgId, userId: asha.id, projectId: project.id, date: "2026-11-30", planSubmittedAt: new Date("2026-11-30T04:00:00Z") });
    await makeDayPlan(db, { orgId: ws.orgId, userId: asha.id, projectId: project.id, date: "2026-12-01" });

    const rows = await getBoardSummary(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", now: NOW });
    expect(rows.find((r) => r.userId === asha.id)?.lastPlanDate).toBe("2026-11-30");
    expect(rows.find((r) => r.userId === leo.id)?.lastPlanDate).toBeNull();
  });

  test("an item completed in range then reopened (completedAt cleared) is not counted", async () => {
    const { ws, project, asha, leo } = await setup();
    const item = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, assigneeId: asha.id, number: 1 });
    await db.update(workItems).set({ completedAt: new Date("2026-11-20T10:00:00Z") }).where(eq(workItems.id, item.id));

    const leoActor = await actorFor(db, leo.id);
    const withCompletion = await getBoardSummary(db, leoActor, { wsSlug: "web-team", key: "WEB", now: NOW });
    expect(withCompletion.find((r) => r.userId === asha.id)?.workItemsCompleted).toBe(1);

    await db.update(workItems).set({ completedAt: null }).where(eq(workItems.id, item.id));

    const reopened = await getBoardSummary(db, leoActor, { wsSlug: "web-team", key: "WEB", now: NOW });
    expect(reopened.find((r) => r.userId === asha.id)?.workItemsCompleted).toBe(0);
  });

  test("a member of project B asking for project A's summary gets NOT_FOUND (project-board #1)", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, { orgId: org.id, slug: "two-team" });
    await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "AAA" });
    const projectB = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "BBB" });
    const outsider = await makeUser(db, { orgId: org.id, name: "Outsider" });
    await makeMember(db, { orgId: org.id, projectId: projectB.id, userId: outsider.id, role: "member" });

    await expect(
      getBoardSummary(db, await actorFor(db, outsider.id), { wsSlug: "two-team", key: "AAA", now: NOW }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  test("a tag filter narrows the per-item columns to tagged work, and leaves the plan and EOD columns alone", async () => {
    const { ws, project, asha, leo } = await setup();
    const [frontend] = await db.insert(tags).values({ orgId: ws.orgId, workspaceId: ws.id, name: "frontend", color: "#2563eb" }).returning();
    const tagged = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, assigneeId: asha.id, number: 1 });
    const untagged = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, assigneeId: asha.id, number: 2 });
    await db.insert(workItemTags).values({ orgId: ws.orgId, workItemId: tagged.id, tagId: frontend.id });
    await db.update(workItems).set({ completedAt: new Date("2026-11-20T10:00:00Z") }).where(eq(workItems.id, untagged.id));

    // Monday 30 Nov: a plan submitted on time with one done entry on each item, and a blocker on the untagged one.
    const plan = await makeDayPlan(db, {
      orgId: ws.orgId,
      userId: asha.id,
      projectId: project.id,
      date: "2026-11-30",
      planSubmittedAt: new Date("2026-11-30T04:00:00Z"),
      eodSubmittedAt: new Date("2026-11-30T12:00:00Z"),
    });
    await makeEntry(db, { orgId: ws.orgId, dayPlanId: plan.id, workItemId: tagged.id, position: 0, status: "done" });
    await makeEntry(db, { orgId: ws.orgId, dayPlanId: plan.id, workItemId: untagged.id, position: 1, status: "done" });
    await makeBlocker(db, {
      orgId: ws.orgId,
      workItemId: untagged.id,
      description: "Waiting on the API",
      raisedBy: asha.id,
      raisedAt: new Date("2026-11-30T06:00:00Z"),
      raisedOn: "2026-11-30",
    });

    const leoActor = await actorFor(db, leo.id);
    const all = (await getBoardSummary(db, leoActor, { wsSlug: "web-team", key: "WEB", now: NOW })).find((r) => r.userId === asha.id);
    const onlyFrontend = (await getBoardSummary(db, leoActor, { wsSlug: "web-team", key: "WEB", now: NOW, tagIds: [frontend.id] })).find(
      (r) => r.userId === asha.id,
    );

    expect(all).toMatchObject({ entriesDone: 2, workItemsCompleted: 1, blockersRaised: 1 });
    expect(onlyFrontend).toMatchObject({ entriesDone: 1, workItemsCompleted: 0, blockersRaised: 0 });
    // Whole-day columns do not depend on tags.
    expect(onlyFrontend?.expectedDays).toBe(all?.expectedDays);
    expect(onlyFrontend?.plansOnTime).toBe(all?.plansOnTime);
    expect(onlyFrontend?.missingPlans).toBe(all?.missingPlans);
  });

  test("a deleted work item's entries and blockers are not counted, but the day's plan still is", async () => {
    const { ws, project, asha, leo } = await setup();
    const kept = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, assigneeId: asha.id, number: 1 });
    const deleted = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, assigneeId: asha.id, number: 2 });
    const plan = await makeDayPlan(db, {
      orgId: ws.orgId,
      userId: asha.id,
      projectId: project.id,
      date: "2026-11-30",
      planSubmittedAt: new Date("2026-11-30T04:00:00Z"),
      eodSubmittedAt: new Date("2026-11-30T12:00:00Z"),
    });
    await makeEntry(db, { orgId: ws.orgId, dayPlanId: plan.id, workItemId: kept.id, position: 0, status: "done" });
    await makeEntry(db, { orgId: ws.orgId, dayPlanId: plan.id, workItemId: deleted.id, position: 1, status: "done" });
    await makeBlocker(db, {
      orgId: ws.orgId,
      workItemId: deleted.id,
      description: "On the deleted item",
      raisedBy: asha.id,
      raisedAt: new Date("2026-11-30T06:00:00Z"),
      raisedOn: "2026-11-30",
    });
    await db.update(workItems).set({ deletedAt: new Date("2026-12-01T10:00:00Z") }).where(eq(workItems.id, deleted.id));

    const row = (await getBoardSummary(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", now: NOW })).find((r) => r.userId === asha.id);
    expect(row).toMatchObject({ entriesDone: 1, blockersRaised: 0 });
    // The plan itself is whole-day data and still counts.
    expect(row?.plansOnTime).toBeGreaterThanOrEqual(1);
  });

  test("a member filter gives only that member's row; a member can't see someone else's row through it", async () => {
    const { asha, leo } = await setup();

    const forLeo = await getBoardSummary(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", now: NOW, memberId: asha.id });
    expect(forLeo.map((r) => r.userId)).toEqual([asha.id]);

    const ashaAskingForLeo = await getBoardSummary(db, await actorFor(db, asha.id), { wsSlug: "web-team", key: "WEB", now: NOW, memberId: leo.id });
    expect(ashaAskingForLeo).toEqual([]);
  });
});
