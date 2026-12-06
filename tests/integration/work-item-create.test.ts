import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { notifications, tags, workItems, workItemTags } from "@/server/db/schema";
import { createAndPlanWorkItem } from "@/server/services/day-plans";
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

  test("tags given on create are saved with the item, reusing an existing tag whatever its letter case", async () => {
    const { ws, project, actor } = await setup();
    const [existing] = await db.insert(tags).values({ orgId: ws.orgId, workspaceId: ws.id, name: "frontend", color: "#2563eb" }).returning();

    const item = await createWorkItem(db, actor, {
      projectId: project.id,
      type: "task",
      title: "Tagged item",
      description: "Test description",
      estimateDays: 1,
      tags: ["Frontend", " client-x ", "CLIENT-X"],
      source: "list",
    });

    const attached = await db
      .select({ id: tags.id, name: tags.name })
      .from(workItemTags)
      .innerJoin(tags, eq(workItemTags.tagId, tags.id))
      .where(eq(workItemTags.workItemId, item.id));
    expect(attached.map((t) => t.name).sort()).toEqual(["client-x", "frontend"]);
    expect(attached.find((t) => t.name === "frontend")?.id).toBe(existing.id);
  });

  test("a bad tag name on create fails with VALIDATION and creates no item", async () => {
    const { project, actor } = await setup();

    await expect(
      createWorkItem(db, actor, {
        projectId: project.id,
        type: "task",
        title: "Bad tags",
        description: "Test description",
        estimateDays: 1,
        tags: ["ok", "not/valid"],
        source: "list",
      }),
    ).rejects.toMatchObject({ code: "VALIDATION" });
    expect(await db.select().from(workItems).where(eq(workItems.projectId, project.id))).toHaveLength(0);
  });

  test("an 11th tag on create fails with VALIDATION", async () => {
    const { project, actor } = await setup();

    await expect(
      createWorkItem(db, actor, {
        projectId: project.id,
        type: "task",
        title: "Too many tags",
        description: "Test description",
        estimateDays: 1,
        tags: Array.from({ length: 11 }, (_, i) => `tag-${i}`),
        source: "list",
      }),
    ).rejects.toMatchObject({ code: "VALIDATION" });
  });

  test("Today's New work item saves its tags, and the item it adds to the plan carries them", async () => {
    const { project, actor } = await setup();

    const { item, entry } = await createAndPlanWorkItem(db, actor, {
      projectId: project.id,
      type: "bug",
      title: "From Today",
      description: "Test description",
      estimateDays: 1,
      tags: ["api"],
      now: new Date(),
    });

    expect(entry.workItemId).toBe(item.id);
    const attached = await db
      .select({ name: tags.name })
      .from(workItemTags)
      .innerJoin(tags, eq(workItemTags.tagId, tags.id))
      .where(eq(workItemTags.workItemId, item.id));
    expect(attached.map((t) => t.name)).toEqual(["api"]);
  });
});
