import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { dayPlans, planEntries, tags, workItemTags, workItems } from "@/server/db/schema";
import { localDate } from "@/server/time";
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

  test("a planned item can be deleted: it leaves open plans, and its entries in EOD-submitted plans stay as history (work-items #3)", async () => {
    const { org, project, reporter, other } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });
    // A closed day (EOD submitted), today's submitted plan with no EOD yet, and someone else's draft.
    const closedPlan = await makeDayPlan(db, {
      orgId: org.id,
      userId: reporter.id,
      projectId: project.id,
      date: "2026-01-05",
      planSubmittedAt: new Date("2026-01-05T04:00:00Z"),
      eodSubmittedAt: new Date("2026-01-05T13:00:00Z"),
    });
    const openPlan = await makeDayPlan(db, {
      orgId: org.id,
      userId: reporter.id,
      projectId: project.id,
      date: "2026-01-06",
      planSubmittedAt: new Date("2026-01-06T04:00:00Z"),
    });
    const draftPlan = await makeDayPlan(db, { orgId: org.id, userId: other.id, projectId: project.id, date: "2026-01-06" });
    const closedEntry = await makeEntry(db, { orgId: org.id, dayPlanId: closedPlan.id, workItemId: item.id, position: 0, status: "done" });
    await makeEntry(db, { orgId: org.id, dayPlanId: openPlan.id, workItemId: item.id, position: 0 });
    await makeEntry(db, { orgId: org.id, dayPlanId: draftPlan.id, workItemId: item.id, position: 0 });

    await deleteWorkItem(db, await actorFor(db, reporter.id), { id: item.id });

    expect((await row(item.id)).deletedAt).not.toBeNull();
    const entries = await db.select({ id: planEntries.id }).from(planEntries).where(eq(planEntries.workItemId, item.id));
    expect(entries).toEqual([{ id: closedEntry.id }]);
  });

  test("deleting the only item in today's submitted plan puts the plan back to not submitted; a plan with other items stays submitted", async () => {
    const { org, ws, project, reporter, other } = await setup();
    const today = localDate(ws, new Date());
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, number: 1 });
    const keep = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: other.id, number: 2 });
    const submitted = { projectId: project.id, date: today, planSubmittedAt: new Date(), latePlan: true };
    const onlyThis = await makeDayPlan(db, { orgId: org.id, userId: reporter.id, ...submitted });
    const withOther = await makeDayPlan(db, { orgId: org.id, userId: other.id, ...submitted });
    await makeEntry(db, { orgId: org.id, dayPlanId: onlyThis.id, workItemId: item.id, position: 0 });
    await makeEntry(db, { orgId: org.id, dayPlanId: withOther.id, workItemId: item.id, position: 0 });
    await makeEntry(db, { orgId: org.id, dayPlanId: withOther.id, workItemId: keep.id, position: 1 });

    await deleteWorkItem(db, await actorFor(db, reporter.id), { id: item.id });

    const plan = async (id: string) => (await db.select().from(dayPlans).where(eq(dayPlans.id, id)))[0];
    expect(await plan(onlyThis.id)).toMatchObject({ planSubmittedAt: null, latePlan: false });
    expect((await plan(withOther.id)).planSubmittedAt).not.toBeNull();
  });

  test("a member still cannot delete another member's planned item", async () => {
    const { org, project, reporter, other } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, assigneeId: other.id });
    const dayPlan = await makeDayPlan(db, { orgId: org.id, userId: other.id, projectId: project.id, date: "2026-01-05" });
    await makeEntry(db, { orgId: org.id, dayPlanId: dayPlan.id, workItemId: item.id, position: 0 });

    // The assignee is not the reporter: they may plan it, but not delete it.
    await expect(deleteWorkItem(db, await actorFor(db, other.id), { id: item.id })).rejects.toMatchObject({ code: "NOT_FOUND" });
    expect((await row(item.id)).deletedAt).toBeNull();
    expect(await db.select().from(planEntries).where(eq(planEntries.workItemId, item.id))).toHaveLength(1);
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

  test("a lead saves a member's fields and tags together; leaving tags out keeps them", async () => {
    const { org, project, lead, reporter } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });
    const leadActor = await actorFor(db, lead.id);

    await updateWorkItem(db, leadActor, { id: item.id, priority: "low", tags: ["backend", "Urgent", "backend"] });
    expect((await row(item.id)).priority).toBe("low");
    expect(await tagNamesOf(item.id)).toEqual(["Urgent", "backend"]);

    await updateWorkItem(db, leadActor, { id: item.id, title: "Renamed" });
    expect(await tagNamesOf(item.id)).toEqual(["Urgent", "backend"]);

    await updateWorkItem(db, leadActor, { id: item.id, tags: [] });
    expect(await tagNamesOf(item.id)).toEqual([]);
  });

  test("a bad tag name saves nothing, not even the other fields", async () => {
    const { org, project, reporter } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, title: "Original" });

    await expect(
      updateWorkItem(db, await actorFor(db, reporter.id), { id: item.id, title: "Changed", tags: ["x".repeat(200)] }),
    ).rejects.toMatchObject({ code: "VALIDATION" });
    expect((await row(item.id)).title).toBe("Original");
  });
});

async function tagNamesOf(workItemId: string) {
  const rows = await db
    .select({ name: tags.name })
    .from(workItemTags)
    .innerJoin(tags, eq(workItemTags.tagId, tags.id))
    .where(eq(workItemTags.workItemId, workItemId));
  return rows.map((r) => r.name).sort();
}
