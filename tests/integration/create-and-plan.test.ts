import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { dayPlans, planEntries, workItems } from "@/server/db/schema";
import { createAndPlanWorkItem } from "@/server/services/day-plans";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeDayPlan, makeMember, makeOrg, makeProject, makeUser, makeWorkspace } from "../helpers/factories";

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

describe("createAndPlanWorkItem", () => {
  test("the new item is assigned to me, in_progress, and appears as one plan_entries row in today's plan", async () => {
    const { project, planner, actor } = await setup();

    const result = await createAndPlanWorkItem(db, actor, {
      projectId: project.id,
      type: "task",
      title: "New item",
      description: "Test description",
      estimateDays: 1,
      now: NOW,
    });

    const [item] = await db.select().from(workItems).where(eq(workItems.id, result.item.id));
    expect(item.assigneeId).toBe(planner.id);
    expect(item.status).toBe("in_progress");

    const entries = await db.select().from(planEntries).where(eq(planEntries.workItemId, item.id));
    expect(entries).toHaveLength(1);
    expect(entries[0].id).toBe(result.entry.id);
    expect(entries[0].todayNote).toBeNull();

    const [plan] = await db.select().from(dayPlans).where(eq(dayPlans.id, entries[0].dayPlanId));
    expect(plan.userId).toBe(planner.id);
    expect(plan.projectId).toBe(project.id);
    expect(plan.date).toBe("2026-12-02");
  });

  test("the priority picked in the pop-up is saved; left out, it is medium", async () => {
    const { project, actor } = await setup();
    const base = { projectId: project.id, type: "task" as const, description: "Test description", estimateDays: 1, now: NOW };

    const high = await createAndPlanWorkItem(db, actor, { ...base, title: "Urgent item", priority: "high" });
    const plain = await createAndPlanWorkItem(db, actor, { ...base, title: "Plain item" });

    const [highRow] = await db.select().from(workItems).where(eq(workItems.id, high.item.id));
    const [plainRow] = await db.select().from(workItems).where(eq(workItems.id, plain.item.id));
    expect(highRow.priority).toBe("high");
    expect(plainRow.priority).toBe("medium");
  });

  test("a validation error on the item (empty title) creates nothing", async () => {
    const { project, actor } = await setup();

    await expect(
      createAndPlanWorkItem(db, actor, {
        projectId: project.id,
        type: "task",
        title: "",
        description: "Test description",
        estimateDays: 1,
        now: NOW,
      }),
    ).rejects.toMatchObject({ code: "VALIDATION" });

    const items = await db.select().from(workItems).where(eq(workItems.projectId, project.id));
    expect(items).toHaveLength(0);
    const entries = await db.select().from(planEntries);
    expect(entries).toHaveLength(0);
  });

  test("a validation error on the item (out-of-range estimateDays) creates nothing", async () => {
    const { project, actor } = await setup();

    await expect(
      createAndPlanWorkItem(db, actor, {
        projectId: project.id,
        type: "task",
        title: "Bad estimate",
        description: "Test description",
        estimateDays: 1000,
        now: NOW,
      }),
    ).rejects.toMatchObject({ code: "VALIDATION" });

    const items = await db.select().from(workItems).where(eq(workItems.projectId, project.id));
    expect(items).toHaveLength(0);
    const entries = await db.select().from(planEntries);
    expect(entries).toHaveLength(0);
  });

  test("addEntry failing after creation (closed plan) cleans up the just-created item", async () => {
    const { org, project, planner, actor } = await setup();
    await makeDayPlan(db, {
      orgId: org.id,
      userId: planner.id,
      projectId: project.id,
      date: "2026-12-02",
      eodSubmittedAt: new Date(),
    });

    await expect(
      createAndPlanWorkItem(db, actor, {
        projectId: project.id,
        type: "task",
        title: "Should not survive",
        description: "Test description",
        estimateDays: 1,
        now: NOW,
      }),
    ).rejects.toMatchObject({ code: "VALIDATION", message: "The plan is closed" });

    const items = await db.select().from(workItems).where(eq(workItems.projectId, project.id));
    expect(items).toHaveLength(0);
  });
});
