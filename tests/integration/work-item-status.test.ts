import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { notifications, workItems } from "@/server/db/schema";
import { cancelWorkItem, changeAssignee, changeStatus, uncancelWorkItem } from "@/server/services/work-items";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeDayPlan, makeEntry, makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const reporter = await makeUser(db, { orgId: org.id, name: "Reporter" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: reporter.id, role: "member" });
  return { org, ws, project, reporter, actor: await actorFor(db, reporter.id) };
}

async function row(id: string) {
  const [r] = await db.select().from(workItems).where(eq(workItems.id, id));
  return r;
}

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

describe("changeStatus", () => {
  test("done then reopen with a (unsubmitted) plan entry gives in_progress and completed_at null", async () => {
    const { org, project, reporter, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });

    await changeStatus(db, actor, { id: item.id, to: "done" });
    let r = await row(item.id);
    expect(r.status).toBe("done");
    expect(r.completedAt).not.toBeNull();

    // Plan entry has no plan_submitted_at — R4 says reopen only cares about existence, not submission.
    const dayPlan = await makeDayPlan(db, { orgId: org.id, userId: reporter.id, projectId: project.id, date: "2026-01-05" });
    await makeEntry(db, { orgId: org.id, dayPlanId: dayPlan.id, workItemId: item.id, position: 0 });

    await changeStatus(db, actor, { id: item.id, to: "reopen" });
    r = await row(item.id);
    expect(r.status).toBe("in_progress");
    expect(r.completedAt).toBeNull();
  });

  test("done then reopen with no plan entries gives open", async () => {
    const { org, project, reporter, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });

    await changeStatus(db, actor, { id: item.id, to: "done" });
    await changeStatus(db, actor, { id: item.id, to: "reopen" });
    const r = await row(item.id);
    expect(r.status).toBe("open");
    expect(r.completedAt).toBeNull();
  });

  test("reopen on a non-done item gives VALIDATION", async () => {
    const { org, project, reporter, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, status: "open" });

    await expect(changeStatus(db, actor, { id: item.id, to: "reopen" })).rejects.toMatchObject({ code: "VALIDATION" });
  });
  test.each(["done", "in_progress"] as const)("%s on a cancelled item gives VALIDATION and leaves it cancelled (B10)", async (to) => {
    const { org, project, reporter, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, status: "cancelled" });

    await expect(changeStatus(db, actor, { id: item.id, to })).rejects.toMatchObject({ code: "VALIDATION", message: "Un-cancel the item first" });
    expect((await row(item.id)).status).toBe("cancelled");
  });
});

describe("cancelWorkItem / uncancelWorkItem", () => {
  test("cancel then un-cancel with no entries gives open", async () => {
    const { org, project, reporter, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });

    await cancelWorkItem(db, actor, { id: item.id });
    let r = await row(item.id);
    expect(r.status).toBe("cancelled");

    await uncancelWorkItem(db, actor, { id: item.id });
    r = await row(item.id);
    expect(r.status).toBe("open");
    expect(r.completedAt).toBeNull();
  });

  test("un-cancel on a non-cancelled item gives VALIDATION", async () => {
    const { org, project, reporter, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, status: "open" });

    await expect(uncancelWorkItem(db, actor, { id: item.id })).rejects.toMatchObject({ code: "VALIDATION" });
  });

  test("a member who is not the reporter cannot cancel", async () => {
    const { org, project, reporter } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });
    const other = await makeUser(db, { orgId: org.id, name: "Other" });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: other.id, role: "member" });

    await expect(cancelWorkItem(db, await actorFor(db, other.id), { id: item.id })).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
  });
});

describe("changeAssignee", () => {
  test("assigning to a removed member gives VALIDATION", async () => {
    const { org, project, reporter, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });
    const removed = await makeUser(db, { orgId: org.id, name: "Removed" });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: removed.id, role: "member", removedAt: new Date() });

    await expect(changeAssignee(db, actor, { id: item.id, assigneeId: removed.id })).rejects.toMatchObject({
      code: "VALIDATION",
    });
  });

  test("assigning sends work_item_assigned to the new assignee with the work item link", async () => {
    const { org, ws, project, reporter, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });
    const asha = await makeUser(db, { orgId: org.id, name: "Asha" });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: asha.id, role: "member" });

    await changeAssignee(db, actor, { id: item.id, assigneeId: asha.id });

    const r = await row(item.id);
    expect(r.assigneeId).toBe(asha.id);

    const notes = await db.select().from(notifications).where(eq(notifications.recipientId, asha.id));
    expect(notes).toHaveLength(1);
    expect(notes[0]).toMatchObject({ type: "work_item_assigned", link: `/w/${ws.slug}/p/WEB/work-items/${item.number}` });
  });

  test("assigning to yourself sends no notification", async () => {
    const { org, project, reporter, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });

    await changeAssignee(db, actor, { id: item.id, assigneeId: reporter.id });

    const r = await row(item.id);
    expect(r.assigneeId).toBe(reporter.id);
    const notes = await db.select().from(notifications).where(eq(notifications.recipientId, reporter.id));
    expect(notes).toHaveLength(0);
  });
});
