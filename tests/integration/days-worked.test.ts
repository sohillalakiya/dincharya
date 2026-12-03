import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { getDaysWorked } from "@/server/queries/work-items";
import { resetDb } from "../helpers/db";
import { makeDayPlan, makeEntry, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

describe("getDaysWorked", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  test("counts 3 distinct submitted dates; a second member's entry on the same date doesn't double-count", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, { orgId: org.id });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id });
    const userA = await makeUser(db, { orgId: org.id });
    const userB = await makeUser(db, { orgId: org.id });
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: userA.id });

    const planDay1A = await makeDayPlan(db, {
      orgId: org.id,
      userId: userA.id,
      projectId: project.id,
      date: "2026-01-05",
      planSubmittedAt: new Date(),
    });
    const planDay1B = await makeDayPlan(db, {
      orgId: org.id,
      userId: userB.id,
      projectId: project.id,
      date: "2026-01-05",
      planSubmittedAt: new Date(),
    });
    const planDay2 = await makeDayPlan(db, {
      orgId: org.id,
      userId: userA.id,
      projectId: project.id,
      date: "2026-01-06",
      planSubmittedAt: new Date(),
    });
    const planDay3 = await makeDayPlan(db, {
      orgId: org.id,
      userId: userA.id,
      projectId: project.id,
      date: "2026-01-07",
      planSubmittedAt: new Date(),
    });

    await makeEntry(db, { orgId: org.id, dayPlanId: planDay1A.id, workItemId: item.id, position: 0 });
    await makeEntry(db, { orgId: org.id, dayPlanId: planDay1B.id, workItemId: item.id, position: 0 });
    await makeEntry(db, { orgId: org.id, dayPlanId: planDay2.id, workItemId: item.id, position: 0 });
    await makeEntry(db, { orgId: org.id, dayPlanId: planDay3.id, workItemId: item.id, position: 0 });

    const result = await getDaysWorked(db, [item.id]);
    expect(result.get(item.id)).toBe(3);
    expect(typeof result.get(item.id)).toBe("number");
  });

  test("an entry in a plan with no plan_submitted_at adds nothing", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, { orgId: org.id });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id });
    const userA = await makeUser(db, { orgId: org.id });
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: userA.id });

    const unsubmittedPlan = await makeDayPlan(db, {
      orgId: org.id,
      userId: userA.id,
      projectId: project.id,
      date: "2026-01-08",
    });
    await makeEntry(db, { orgId: org.id, dayPlanId: unsubmittedPlan.id, workItemId: item.id, position: 0 });

    const result = await getDaysWorked(db, [item.id]);
    expect(result.get(item.id)).toBe(0);
  });

  test("an item never planned has 0, and the map is zero-filled for every id passed in", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, { orgId: org.id });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id });
    const userA = await makeUser(db, { orgId: org.id });
    const neverPlanned = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: userA.id });
    const planned = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: userA.id });

    const plan = await makeDayPlan(db, {
      orgId: org.id,
      userId: userA.id,
      projectId: project.id,
      date: "2026-01-09",
      planSubmittedAt: new Date(),
    });
    await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: planned.id, position: 0 });

    const result = await getDaysWorked(db, [neverPlanned.id, planned.id]);
    expect(result.get(neverPlanned.id)).toBe(0);
    expect(result.get(planned.id)).toBe(1);
  });

  test("an empty workItemIds array returns an empty map without querying", async () => {
    const result = await getDaysWorked(db, []);
    expect(result.size).toBe(0);
  });
});
