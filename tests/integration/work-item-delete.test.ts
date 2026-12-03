import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { workItems } from "@/server/db/schema";
import { deleteWorkItem, updateWorkItem } from "@/server/services/work-items";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeDayPlan, makeEntry, makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const lead = await makeUser(db, { orgId: org.id, name: "Lead" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: lead.id, role: "lead" });
  const reporter = await makeUser(db, { orgId: org.id, name: "Reporter" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: reporter.id, role: "member" });
  const other = await makeUser(db, { orgId: org.id, name: "Other" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: other.id, role: "member" });
  return { org, ws, project, lead, reporter, other };
}

// Includes soft-deleted rows, unlike `loadWorkItemForActor`.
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

describe("deleteWorkItem", () => {
  test("member can delete their own item (work-items #3)", async () => {
    const { org, project, reporter } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });

    await deleteWorkItem(db, await actorFor(db, reporter.id), { id: item.id });

    const r = await row(item.id);
    expect(r.deletedAt).not.toBeNull();
  });

  test("member cannot delete another member's item (work-items #3)", async () => {
    const { org, project, reporter, other } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });

    await expect(deleteWorkItem(db, await actorFor(db, other.id), { id: item.id })).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
    const r = await row(item.id);
    expect(r.deletedAt).toBeNull();
  });

  test("lead can delete any item in the project (work-items #3)", async () => {
    const { org, project, lead, reporter } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });

    await deleteWorkItem(db, await actorFor(db, lead.id), { id: item.id });

    const r = await row(item.id);
    expect(r.deletedAt).not.toBeNull();
  });

  test("an item with a plan entry gives CONFLICT and is not deleted (work-items #3)", async () => {
    const { org, project, reporter } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });
    const dayPlan = await makeDayPlan(db, { orgId: org.id, userId: reporter.id, projectId: project.id, date: "2026-01-05" });
    await makeEntry(db, { orgId: org.id, dayPlanId: dayPlan.id, workItemId: item.id, position: 0 });

    await expect(deleteWorkItem(db, await actorFor(db, reporter.id), { id: item.id })).rejects.toMatchObject({
      code: "CONFLICT",
      message: "This item has plan entries. Cancel it instead.",
    });
    const r = await row(item.id);
    expect(r.deletedAt).toBeNull();
  });
});

describe("updateWorkItem", () => {
  test("updates the given fields and leaves the estimate unchanged", async () => {
    const { org, project, reporter } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, estimateDays: 3 });

    const updated = await updateWorkItem(db, await actorFor(db, reporter.id), {
      id: item.id,
      title: "New title",
      // Not part of `updateWorkItemSchema` — must have no effect (re-estimating is a separate flow).
      estimateDays: 999,
    });

    expect(updated.title).toBe("New title");
    expect(updated.estimateDays).toBe(3);
  });
});
