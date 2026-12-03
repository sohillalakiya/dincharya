import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, test } from "vitest";
import { createDb } from "@/server/db";
import {
  checkRuns,
  dayPlans,
  organizations,
  planEntries,
  projects,
  tags,
  user,
  workItems,
  workspaces,
} from "@/server/db/schema";

const db = createDb(process.env.TEST_DATABASE_URL!);

async function makeOrg() {
  const [org] = await db
    .insert(organizations)
    .values({ name: `org-${randomUUID()}` })
    .returning();
  return org;
}

async function makeUser(orgId: string) {
  const id = randomUUID();
  const [u] = await db
    .insert(user)
    .values({
      id,
      name: "Test User",
      email: `${id}@example.com`,
      orgId,
    })
    .returning();
  return u;
}

async function makeWorkspace(orgId: string, overrides: Partial<typeof workspaces.$inferInsert> = {}) {
  const [ws] = await db
    .insert(workspaces)
    .values({
      orgId,
      name: "Web Team",
      slug: `web-team-${randomUUID().slice(0, 8)}`,
      timezone: "Asia/Kolkata",
      workingDays: [1, 2, 3, 4, 5],
      planDueTime: "10:30",
      eodDueTime: "19:00",
      ...overrides,
    })
    .returning();
  return ws;
}

async function makeProject(orgId: string, workspaceId: string, overrides: Partial<typeof projects.$inferInsert> = {}) {
  const [p] = await db
    .insert(projects)
    .values({
      orgId,
      workspaceId,
      name: "Website",
      key: `W${randomUUID().slice(0, 4).toUpperCase().replace(/[^A-Z]/g, "A")}`,
      ...overrides,
    })
    .returning();
  return p;
}

async function makeWorkItem(
  orgId: string,
  projectId: string,
  reporterId: string,
  overrides: Partial<typeof workItems.$inferInsert> = {},
) {
  const [item] = await db
    .insert(workItems)
    .values({
      orgId,
      projectId,
      number: Math.floor(Math.random() * 1_000_000),
      type: "task",
      title: "Do the thing",
      description: "Details",
      priority: "medium",
      reporterId,
      estimateDays: 1,
      ...overrides,
    })
    .returning();
  return item;
}

describe("schema constraints", () => {
  afterAll(async () => {
    // node-postgres pools keep the process alive until ended.
    await db.$client.end();
  });

  test("two workspaces with slug web-team in the same org fail with a unique violation", async () => {
    const org = await makeOrg();
    const slug = `web-team-${randomUUID().slice(0, 8)}`;
    await makeWorkspace(org.id, { slug });

    await expect(makeWorkspace(org.id, { slug })).rejects.toMatchObject({ cause: { code: "23505" } });
  });

  test("tags Frontend and frontend in one workspace fail (case-insensitive unique)", async () => {
    const org = await makeOrg();
    const ws = await makeWorkspace(org.id);
    await db.insert(tags).values({ orgId: org.id, workspaceId: ws.id, name: "Frontend", color: "#fff" });

    await expect(
      db.insert(tags).values({ orgId: org.id, workspaceId: ws.id, name: "frontend", color: "#000" }),
    ).rejects.toMatchObject({ cause: { code: "23505" } });
  });

  test("a work item's estimate_days must be a 0.5-60 multiple of 0.5", async () => {
    const org = await makeOrg();
    const reporter = await makeUser(org.id);
    const ws = await makeWorkspace(org.id);
    const project = await makeProject(org.id, ws.id);

    for (const bad of [0.3, 0, 60.5]) {
      await expect(
        makeWorkItem(org.id, project.id, reporter.id, { estimateDays: bad }),
      ).rejects.toMatchObject({ cause: { code: "23514" } });
    }

    for (const good of [0.5, 60]) {
      await expect(makeWorkItem(org.id, project.id, reporter.id, { estimateDays: good })).resolves.toBeDefined();
    }
  });

  test("the same work item cannot appear twice in one day plan", async () => {
    const org = await makeOrg();
    const reporter = await makeUser(org.id);
    const ws = await makeWorkspace(org.id);
    const project = await makeProject(org.id, ws.id);
    const item = await makeWorkItem(org.id, project.id, reporter.id);

    const [plan] = await db
      .insert(dayPlans)
      .values({
        orgId: org.id,
        userId: reporter.id,
        projectId: project.id,
        date: "2026-12-02",
      })
      .returning();

    await db.insert(planEntries).values({
      orgId: org.id,
      dayPlanId: plan.id,
      workItemId: item.id,
      position: 0,
    });

    await expect(
      db.insert(planEntries).values({
        orgId: org.id,
        dayPlanId: plan.id,
        workItemId: item.id,
        position: 1,
      }),
    ).rejects.toMatchObject({ cause: { code: "23505" } });
  });

  test("the same (project_id, date, kind) cannot be inserted twice into check_runs", async () => {
    const org = await makeOrg();
    const ws = await makeWorkspace(org.id);
    const project = await makeProject(org.id, ws.id);

    await db.insert(checkRuns).values({
      orgId: org.id,
      projectId: project.id,
      date: "2026-12-02",
      kind: "plan_missing",
    });

    await expect(
      db.insert(checkRuns).values({
        orgId: org.id,
        projectId: project.id,
        date: "2026-12-02",
        kind: "plan_missing",
      }),
    ).rejects.toMatchObject({ cause: { code: "23505" } });
  });
});
