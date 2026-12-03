import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { notifications, workItems } from "@/server/db/schema";
import { createWorkItem } from "@/server/services/work-items";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkspace } from "../helpers/factories";

async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const reporter = await makeUser(db, { orgId: org.id, name: "Reporter" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: reporter.id, role: "member" });
  return { org, ws, project, reporter, actor: await actorFor(db, reporter.id) };
}

describe("createWorkItem", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  test("20 concurrent creates get numbers 1 to 20", async () => {
    const { project, actor } = await setup();

    const results = await Promise.all(
      Array.from({ length: 20 }, () =>
        createWorkItem(db, actor, {
          projectId: project.id,
          type: "task",
          title: "Test item",
          description: "Test description",
          estimateDays: 1,
          source: "list",
        }),
      ),
    );

    expect(new Set(results.map((r) => r.number))).toEqual(new Set(Array.from({ length: 20 }, (_, i) => i + 1)));
  });

  test("source: 'today' assigns the creator and sends no work_item_assigned", async () => {
    const { project, reporter, actor } = await setup();

    const item = await createWorkItem(db, actor, {
      projectId: project.id,
      type: "task",
      title: "Today item",
      description: "Test description",
      estimateDays: 1,
      source: "today",
    });

    const [row] = await db.select().from(workItems).where(eq(workItems.id, item.id));
    expect(row.assigneeId).toBe(reporter.id);

    const notes = await db.select().from(notifications).where(eq(notifications.recipientId, reporter.id));
    expect(notes).toHaveLength(0);
  });

  test("source: 'list' with an assignee sends one work_item_assigned with the work item link", async () => {
    const { org, project, actor } = await setup();
    const asha = await makeUser(db, { orgId: org.id, name: "Asha" });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: asha.id, role: "member" });

    const item = await createWorkItem(db, actor, {
      projectId: project.id,
      type: "task",
      title: "List item",
      description: "Test description",
      estimateDays: 1,
      assigneeId: asha.id,
      source: "list",
    });
    expect(item.number).toBe(1);

    const notes = await db.select().from(notifications).where(eq(notifications.recipientId, asha.id));
    expect(notes).toHaveLength(1);
    expect(notes[0]).toMatchObject({ type: "work_item_assigned", link: "/w/web-team/p/WEB/work-items/1" });
  });

  test("an assignee who is not an active project member gets VALIDATION", async () => {
    const { org, project, actor } = await setup();
    const outsider = await makeUser(db, { orgId: org.id });

    await expect(
      createWorkItem(db, actor, {
        projectId: project.id,
        type: "task",
        title: "Bad assignee",
        description: "Test description",
        estimateDays: 1,
        assigneeId: outsider.id,
        source: "list",
      }),
    ).rejects.toMatchObject({ code: "VALIDATION" });
  });

  test("a user outside the project gets NOT_FOUND", async () => {
    const { org, project } = await setup();
    const outsider = await makeUser(db, { orgId: org.id });

    await expect(
      createWorkItem(db, await actorFor(db, outsider.id), {
        projectId: project.id,
        type: "task",
        title: "X",
        description: "Test description",
        estimateDays: 1,
        source: "list",
      }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
});
