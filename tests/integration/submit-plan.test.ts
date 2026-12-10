import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { dayPlans } from "@/server/db/schema";
import { getDaysWorked } from "@/server/queries/work-items";
import { addEntry, markNoWork, submitPlan, undoNoWork } from "@/server/services/day-plans";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeHoliday, makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team", timezone: "Asia/Kolkata", planDueTime: "10:30" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const planner = await makeUser(db, { orgId: org.id, name: "Planner" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: planner.id, role: "member" });
  return { org, ws, project, planner, actor: await actorFor(db, planner.id) };
}

describe("submitPlan", () => {
  test("before plan-due gives late_plan false", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const now = new Date("2026-12-02T04:59:00Z");
    await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now });

    const plan = await submitPlan(db, actor, { projectId: project.id, now });

    expect(plan.latePlan).toBe(false);
    expect(plan.planSubmittedAt).toBeTruthy();
  });

  test("after plan-due gives late_plan true", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const now = new Date("2026-12-02T05:01:00Z");
    await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now });

    const plan = await submitPlan(db, actor, { projectId: project.id, now });

    expect(plan.latePlan).toBe(true);
  });

  test("after plan-due on a Saturday (not a working day) gives late_plan false", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const now = new Date("2026-12-05T08:00:00Z"); // Saturday 13:30 IST, after the 10:30 plan-due
    await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now });

    const plan = await submitPlan(db, actor, { projectId: project.id, now });

    expect(plan.latePlan).toBe(false);
  });

  test("after plan-due on a workspace holiday gives late_plan false", async () => {
    const { org, ws, project, planner, actor } = await setup();
    await makeHoliday(db, { orgId: org.id, workspaceId: ws.id, date: "2026-12-02" });
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const now = new Date("2026-12-02T05:01:00Z"); // Wednesday 10:31 IST, a holiday
    await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now });

    const plan = await submitPlan(db, actor, { projectId: project.id, now });

    expect(plan.latePlan).toBe(false);
  });

  test("empty plan gives VALIDATION", async () => {
    const { project, actor } = await setup();
    const now = new Date("2026-12-02T04:00:00Z");

    await expect(submitPlan(db, actor, { projectId: project.id, now })).rejects.toMatchObject({
      code: "VALIDATION",
      message: "Pick at least one work item, or mark no work today",
    });
  });

  test("a user in P1 and P2 who submits both ends up with 2 day_plans rows", async () => {
    const { org, ws, planner } = await setup();
    const p1 = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "ONE" });
    const p2 = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "TWO" });
    await makeMember(db, { orgId: org.id, projectId: p1.id, userId: planner.id, role: "member" });
    await makeMember(db, { orgId: org.id, projectId: p2.id, userId: planner.id, role: "member" });
    // Loaded after the memberships above, as each request loads it.
    const actor = await actorFor(db, planner.id);
    const item1 = await makeWorkItem(db, { orgId: org.id, projectId: p1.id, reporterId: planner.id });
    const item2 = await makeWorkItem(db, { orgId: org.id, projectId: p2.id, reporterId: planner.id });
    const now = new Date("2026-12-02T04:00:00Z");

    await addEntry(db, actor, { projectId: p1.id, workItemId: item1.id, now });
    await addEntry(db, actor, { projectId: p2.id, workItemId: item2.id, now });
    await submitPlan(db, actor, { projectId: p1.id, now });
    await submitPlan(db, actor, { projectId: p2.id, now });

    const rows = await db.select().from(dayPlans).where(eq(dayPlans.userId, planner.id));
    expect(rows).toHaveLength(2);
  });
});

describe("markNoWork", () => {
  test("after plan-due still leaves late_plan false", async () => {
    const { project, actor } = await setup();
    const now = new Date("2026-12-02T06:00:00Z");

    const plan = await markNoWork(db, actor, { projectId: project.id, now });

    expect(plan.latePlan).toBe(false);
    expect(plan.lateEod).toBe(false);
    expect(plan.noWork).toBe(true);
    expect(plan.planSubmittedAt).toBeTruthy();
    expect(plan.eodSubmittedAt).toBeTruthy();
  });

  test("on a plan with an entry gives VALIDATION", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: planner.id });
    const now = new Date("2026-12-02T04:00:00Z");
    await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now });

    await expect(markNoWork(db, actor, { projectId: project.id, now })).rejects.toMatchObject({
      code: "VALIDATION",
    });
  });
});

describe("undoNoWork", () => {
  test("clears no_work and both submitted times for today's plan", async () => {
    const { project, actor } = await setup();
    const now = new Date("2026-12-02T06:00:00Z");
    await markNoWork(db, actor, { projectId: project.id, now });

    const plan = await undoNoWork(db, actor, { projectId: project.id, now });

    expect(plan.noWork).toBe(false);
    expect(plan.planSubmittedAt).toBeNull();
    expect(plan.eodSubmittedAt).toBeNull();
  });
});

describe("getDaysWorked wiring", () => {
  test("entries in a submitted plan add a day worked; entries in an unsubmitted plan do not", async () => {
    const { org, ws, planner } = await setup();
    const submittedProject = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "SUB" });
    const unsubmittedProject = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "UNS" });
    await makeMember(db, { orgId: org.id, projectId: submittedProject.id, userId: planner.id, role: "member" });
    await makeMember(db, { orgId: org.id, projectId: unsubmittedProject.id, userId: planner.id, role: "member" });
    // Loaded after the memberships above, as each request loads it.
    const actor = await actorFor(db, planner.id);
    const submittedItem = await makeWorkItem(db, { orgId: org.id, projectId: submittedProject.id, reporterId: planner.id });
    const unsubmittedItem = await makeWorkItem(db, { orgId: org.id, projectId: unsubmittedProject.id, reporterId: planner.id });
    const now = new Date("2026-12-02T04:00:00Z");

    await addEntry(db, actor, { projectId: submittedProject.id, workItemId: submittedItem.id, now });
    await submitPlan(db, actor, { projectId: submittedProject.id, now });
    await addEntry(db, actor, { projectId: unsubmittedProject.id, workItemId: unsubmittedItem.id, now });

    const days = await getDaysWorked(db, [submittedItem.id, unsubmittedItem.id]);

    expect(days.get(submittedItem.id)).toBe(1);
    expect(days.get(unsubmittedItem.id)).toBe(0);
  });
});
