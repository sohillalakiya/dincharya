import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { tags, workItemTags } from "@/server/db/schema";
import { getWorkItemDetail, listWorkItems } from "@/server/queries/work-items";
import { createWorkItem } from "@/server/services/work-items";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import {
  makeBlocker,
  makeDayPlan,
  makeEntry,
  makeMember,
  makeOrg,
  makeProject,
  makeUser,
  makeWorkItem,
  makeWorkspace,
} from "../helpers/factories";

async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id });
  const reporter = await makeUser(db, { orgId: org.id });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: reporter.id, role: "member" });
  return { org, ws, project, reporter, actor: await actorFor(db, reporter.id) };
}

afterAll(async () => {
  await db.$client.end();
});

describe("listWorkItems", () => {
  beforeEach(async () => {
    await resetDb();
  });

  test("a tag id that no longer exists is dropped from the filter instead of emptying the list (B1)", async () => {
    const { project, reporter, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: project.orgId, projectId: project.id, reporterId: reporter.id, number: 1 });

    const rows = await listWorkItems(db, actor, project.id, { tagIds: ["00000000-0000-4000-8000-000000000000"] });
    expect(rows.map((r) => r.id)).toEqual([item.id]);
  });

  test("a deleted item is never returned", async () => {
    const { project, reporter, actor } = await setup();
    const visible = await makeWorkItem(db, {
      orgId: project.orgId,
      projectId: project.id,
      reporterId: reporter.id,
      number: 1,
    });
    await makeWorkItem(db, {
      orgId: project.orgId,
      projectId: project.id,
      reporterId: reporter.id,
      number: 2,
      deletedAt: new Date(),
    });

    const rows = await listWorkItems(db, actor, project.id, {});
    expect(rows.map((r) => r.id)).toEqual([visible.id]);
  });

  test("the created-date filter reads days in the workspace's timezone, both ends inclusive (user's call, 2026-12-08)", async () => {
    const { project, reporter, actor } = await setup(); // the workspace is Asia/Kolkata, UTC+05:30
    const base = { orgId: project.orgId, projectId: project.id, reporterId: reporter.id };
    const nov30 = await makeWorkItem(db, { ...base, number: 1, createdAt: new Date("2026-11-30T12:00:00Z") });
    // 23:30 IST on 1 December, though already 18:00 UTC.
    const dec1Late = await makeWorkItem(db, { ...base, number: 2, createdAt: new Date("2026-12-01T18:00:00Z") });
    // 00:30 IST on 2 December, though still 1 December in UTC.
    const dec2Early = await makeWorkItem(db, { ...base, number: 3, createdAt: new Date("2026-12-01T19:00:00Z") });

    const ids = async (filters: Parameters<typeof listWorkItems>[3]) =>
      (await listWorkItems(db, actor, project.id, filters)).map((r) => r.id);

    expect(await ids({ createdFrom: "2026-12-01", createdTo: "2026-12-01" })).toEqual([dec1Late.id]);
    expect(await ids({ createdFrom: "2026-12-02" })).toEqual([dec2Early.id]);
    expect(await ids({ createdTo: "2026-12-01" })).toEqual([nov30.id, dec1Late.id]);
    expect(await ids({ createdFrom: "2026-11-30", createdTo: "2026-12-02", types: ["bug"] })).toEqual([]);
  });

  test("default list hides done and cancelled items; the status filter shows them when present", async () => {
    const { project, reporter, actor } = await setup();
    const open = await makeWorkItem(db, {
      orgId: project.orgId,
      projectId: project.id,
      reporterId: reporter.id,
      number: 1,
      status: "open",
    });
    const done = await makeWorkItem(db, {
      orgId: project.orgId,
      projectId: project.id,
      reporterId: reporter.id,
      number: 2,
      status: "done",
    });
    const cancelled = await makeWorkItem(db, {
      orgId: project.orgId,
      projectId: project.id,
      reporterId: reporter.id,
      number: 3,
      status: "cancelled",
    });

    expect((await listWorkItems(db, actor, project.id, {})).map((r) => r.id)).toEqual([open.id]);
    expect((await listWorkItems(db, actor, project.id, { statuses: ["done"] })).map((r) => r.id)).toEqual([done.id]);
    expect(
      (await listWorkItems(db, actor, project.id, { statuses: ["done", "cancelled"] })).map((r) => r.id).sort(),
    ).toEqual([cancelled.id, done.id].sort());
  });

  test("overEstimateOnly returns only items past ceil(estimate)", async () => {
    const { project, reporter, actor } = await setup();
    const over = await makeWorkItem(db, {
      orgId: project.orgId,
      projectId: project.id,
      reporterId: reporter.id,
      number: 1,
      estimateDays: 1,
    });
    const notOver = await makeWorkItem(db, {
      orgId: project.orgId,
      projectId: project.id,
      reporterId: reporter.id,
      number: 2,
      estimateDays: 5,
    });

    const worker = await makeUser(db, { orgId: project.orgId });
    const plan1 = await makeDayPlan(db, {
      orgId: project.orgId,
      userId: worker.id,
      projectId: project.id,
      date: "2026-01-05",
      planSubmittedAt: new Date(),
    });
    const plan2 = await makeDayPlan(db, {
      orgId: project.orgId,
      userId: worker.id,
      projectId: project.id,
      date: "2026-01-06",
      planSubmittedAt: new Date(),
    });
    // over: 2 submitted days worked, estimate 1 -> ceil(1)=1, 2 > 1 -> over.
    await makeEntry(db, { orgId: project.orgId, dayPlanId: plan1.id, workItemId: over.id, position: 0 });
    await makeEntry(db, { orgId: project.orgId, dayPlanId: plan2.id, workItemId: over.id, position: 0 });
    // notOver: 1 submitted day worked, estimate 5 -> ceil(5)=5, 1 > 5 is false -> not over.
    await makeEntry(db, { orgId: project.orgId, dayPlanId: plan1.id, workItemId: notOver.id, position: 1 });

    const rows = await listWorkItems(db, actor, project.id, { overEstimateOnly: true });
    expect(rows.map((r) => r.id)).toEqual([over.id]);
  });

  test("tagIds, assigneeId, type and priority filter the list; unassigned items keep assigneeName null", async () => {
    const { project, reporter, actor } = await setup();
    const assignee = await makeUser(db, { orgId: project.orgId });
    await makeMember(db, { orgId: project.orgId, projectId: project.id, userId: assignee.id, role: "member" });

    const bugForAssignee = await makeWorkItem(db, {
      orgId: project.orgId,
      projectId: project.id,
      reporterId: reporter.id,
      number: 1,
      type: "bug",
      priority: "high",
      assigneeId: assignee.id,
    });
    const unassignedTask = await makeWorkItem(db, {
      orgId: project.orgId,
      projectId: project.id,
      reporterId: reporter.id,
      number: 2,
      type: "task",
      priority: "low",
    });

    const [tag] = await db
      .insert(tags)
      .values({ orgId: project.orgId, workspaceId: project.workspaceId, name: "frontend", color: "#111111" })
      .returning();
    await db.insert(workItemTags).values({ orgId: project.orgId, workItemId: bugForAssignee.id, tagId: tag.id });

    expect((await listWorkItems(db, actor, project.id, { assigneeId: assignee.id })).map((r) => r.id)).toEqual([
      bugForAssignee.id,
    ]);
    expect((await listWorkItems(db, actor, project.id, { types: ["task"] })).map((r) => r.id)).toEqual([
      unassignedTask.id,
    ]);
    expect((await listWorkItems(db, actor, project.id, { priorities: ["high"] })).map((r) => r.id)).toEqual([
      bugForAssignee.id,
    ]);
    expect((await listWorkItems(db, actor, project.id, { tagIds: [tag.id] })).map((r) => r.id)).toEqual([
      bugForAssignee.id,
    ]);

    const all = await listWorkItems(db, actor, project.id, {});
    const taggedRow = all.find((r) => r.id === bugForAssignee.id)!;
    expect(taggedRow.tags).toEqual([{ id: tag.id, name: "frontend", color: "#111111" }]);
    expect(taggedRow.assigneeName).toBe(assignee.name);
    const unassignedRow = all.find((r) => r.id === unassignedTask.id)!;
    expect(unassignedRow.assigneeName).toBeNull();
    expect(unassignedRow.tags).toEqual([]);
  });

  test("assigneeId 'mine' gives the actor's own and unassigned items; 'none' only unassigned (user's call, 2026-12-08)", async () => {
    const { project, reporter, actor } = await setup();
    const other = await makeUser(db, { orgId: project.orgId });
    await makeMember(db, { orgId: project.orgId, projectId: project.id, userId: other.id, role: "member" });
    const base = { orgId: project.orgId, projectId: project.id, reporterId: reporter.id };
    const mine = await makeWorkItem(db, { ...base, number: 1, assigneeId: reporter.id });
    const unassigned = await makeWorkItem(db, { ...base, number: 2 });
    const others = await makeWorkItem(db, { ...base, number: 3, assigneeId: other.id });

    // The reporter sees all three (they reported the other member's item too) until the filter narrows it.
    expect((await listWorkItems(db, actor, project.id, {})).map((r) => r.id)).toEqual([mine.id, unassigned.id, others.id]);
    expect((await listWorkItems(db, actor, project.id, { assigneeId: "mine" })).map((r) => r.id)).toEqual([
      mine.id,
      unassigned.id,
    ]);
    expect((await listWorkItems(db, actor, project.id, { assigneeId: "none" })).map((r) => r.id)).toEqual([unassigned.id]);
  });
});

describe("listWorkItems row actions", () => {
  beforeEach(async () => {
    await resetDb();
  });

  test("a lead may edit, tag and delete a member's item; another member sees it but may do none of these; an unassigned item they may only tag", async () => {
    const { org, project, reporter } = await setup();
    const lead = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: lead.id, role: "lead" });
    const other = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: other.id, role: "member" });
    await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, assigneeId: reporter.id, number: 1 });

    const [asLead] = await listWorkItems(db, await actorFor(db, lead.id), project.id);
    expect(asLead).toMatchObject({ canEdit: true, canTag: true, canDelete: true });
    expect(asLead?.description).toBeTruthy();

    // Assigned to someone else: the other member sees it (F2, user's call 2026-12-10) but may not change it.
    const [seen] = await listWorkItems(db, await actorFor(db, other.id), project.id);
    expect(seen).toMatchObject({ number: 1, canEdit: false, canTag: false, canDelete: false });
    await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, assigneeId: null, number: 2 });
    const asOther = await listWorkItems(db, await actorFor(db, other.id), project.id);
    expect(asOther.find((r) => r.number === 2)).toMatchObject({ canEdit: false, canTag: true, canDelete: false });

    const [asReporter] = await listWorkItems(db, await actorFor(db, reporter.id), project.id);
    expect(asReporter).toMatchObject({ canEdit: true, canTag: true, canDelete: true });
  });
});

describe("getWorkItemDetail", () => {
  beforeEach(async () => {
    await resetDb();
  });

  test("a member of project A asking for an item of project B gets NOT_FOUND", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, { orgId: org.id, slug: "alpha" });
    const projectA = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "AAA" });
    const projectB = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "BBB" });
    const memberA = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: projectA.id, userId: memberA.id, role: "member" });
    const reporterB = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: projectB.id, userId: reporterB.id, role: "member" });

    const { number } = await createWorkItem(db, await actorFor(db, reporterB.id), {
      projectId: projectB.id,
      source: "list",
      type: "task",
      title: "Item in B",
      description: "desc",
      estimateDays: 1,
    });

    await expect(
      getWorkItemDetail(db, await actorFor(db, memberA.id), "alpha", "BBB", number, new Date()),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  test("a missing or deleted item number gives NOT_FOUND", async () => {
    const { ws, project, reporter, actor } = await setup();
    await makeWorkItem(db, {
      orgId: project.orgId,
      projectId: project.id,
      reporterId: reporter.id,
      number: 1,
      deletedAt: new Date(),
    });

    await expect(getWorkItemDetail(db, actor, ws.slug, project.key, 1, new Date())).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
    await expect(getWorkItemDetail(db, actor, ws.slug, project.key, 999, new Date())).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
  });

  test("the daily log lists one row per entry in a submitted plan, ordered by date then member name, and skips unsubmitted plans", async () => {
    const { ws, project, reporter, actor } = await setup();
    const item = await makeWorkItem(db, {
      orgId: project.orgId,
      projectId: project.id,
      reporterId: reporter.id,
      number: 1,
    });

    const alice = await makeUser(db, { orgId: project.orgId, name: "Alice" });
    const bob = await makeUser(db, { orgId: project.orgId, name: "Bob" });

    const day1Bob = await makeDayPlan(db, {
      orgId: project.orgId,
      userId: bob.id,
      projectId: project.id,
      date: "2026-02-01",
      planSubmittedAt: new Date(),
    });
    const day1Alice = await makeDayPlan(db, {
      orgId: project.orgId,
      userId: alice.id,
      projectId: project.id,
      date: "2026-02-01",
      planSubmittedAt: new Date(),
    });
    const day2AliceUnsubmitted = await makeDayPlan(db, {
      orgId: project.orgId,
      userId: alice.id,
      projectId: project.id,
      date: "2026-02-02",
    });

    await makeEntry(db, {
      orgId: project.orgId,
      dayPlanId: day1Bob.id,
      workItemId: item.id,
      position: 0,
      todayNote: "bob note",
      status: "done",
      eodNote: "bob eod note",
      itemCompleted: true,
    });
    await makeEntry(db, {
      orgId: project.orgId,
      dayPlanId: day1Alice.id,
      workItemId: item.id,
      position: 0,
      todayNote: "alice note",
    });
    await makeEntry(db, { orgId: project.orgId, dayPlanId: day2AliceUnsubmitted.id, workItemId: item.id, position: 0 });

    // Same calendar day as the entries — keeps this ordering/shape test unaffected by the day lock.
    const detail = await getWorkItemDetail(db, actor, ws.slug, project.key, item.number, new Date("2026-02-01T00:00:00Z"));

    expect(detail.dailyLog).toEqual([
      {
        date: "2026-02-01",
        memberName: "Alice",
        todayNote: "alice note",
        eodStatus: "planned",
        eodNote: null,
        itemCompleted: false,
      },
      {
        date: "2026-02-01",
        memberName: "Bob",
        todayNote: "bob note",
        eodStatus: "done",
        eodNote: "bob eod note",
        itemCompleted: true,
      },
    ]);
  });

  test("returns the header, estimate panel and tags shape, and getProjectByKey's authz covers the project", async () => {
    const { ws, project, reporter, actor } = await setup();
    const assignee = await makeUser(db, { orgId: project.orgId, name: "Assignee" });
    await makeMember(db, { orgId: project.orgId, projectId: project.id, userId: assignee.id, role: "member" });
    const item = await makeWorkItem(db, {
      orgId: project.orgId,
      projectId: project.id,
      reporterId: reporter.id,
      assigneeId: assignee.id,
      number: 7,
      estimateDays: 2,
      originalEstimateDays: 3,
    });
    const [tag] = await db
      .insert(tags)
      .values({ orgId: project.orgId, workspaceId: project.workspaceId, name: "backend", color: "#222222" })
      .returning();
    await db.insert(workItemTags).values({ orgId: project.orgId, workItemId: item.id, tagId: tag.id });

    const detail = await getWorkItemDetail(db, actor, ws.slug, project.key, 7, new Date());

    expect(detail.number).toBe(7);
    expect(detail.assigneeName).toBe("Assignee");
    expect(detail.reporterName).toBe(reporter.name);
    expect(detail.estimateDays).toBe(2);
    expect(detail.originalEstimateDays).toBe(3);
    expect(detail.daysWorked).toBe(0);
    expect(detail.overEstimate).toBe(false);
    expect(detail.tags).toEqual([{ id: tag.id, name: "backend", color: "#222222" }]);
    expect(detail.notes).toEqual([]);
    expect(detail.blockers).toEqual([]);
  });

  test("blockers are listed newest first, open and resolved alike", async () => {
    const { ws, project, reporter, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: project.orgId, projectId: project.id, reporterId: reporter.id, number: 9 });
    const raiser = await makeUser(db, { orgId: project.orgId, name: "Raiser" });
    const older = await makeBlocker(db, {
      orgId: project.orgId,
      workItemId: item.id,
      description: "Older, resolved",
      raisedBy: raiser.id,
      raisedAt: new Date("2026-02-01T00:00:00Z"),
      raisedOn: "2026-02-01",
      resolvedAt: new Date("2026-02-02T00:00:00Z"),
      resolvedBy: reporter.id,
    });
    const newer = await makeBlocker(db, {
      orgId: project.orgId,
      workItemId: item.id,
      description: "Newer, still open",
      raisedBy: raiser.id,
      raisedAt: new Date("2026-02-03T00:00:00Z"),
      raisedOn: "2026-02-03",
    });

    const detail = await getWorkItemDetail(db, actor, ws.slug, project.key, 9, new Date());

    expect(detail.blockers.map((b) => b.id)).toEqual([newer.id, older.id]);
    expect(detail.blockers[0]).toMatchObject({ description: "Newer, still open", raisedByName: "Raiser", resolvedAt: null });
    expect(detail.blockers[1]).toMatchObject({
      description: "Older, resolved",
      raisedByName: "Raiser",
      resolvedByName: reporter.name,
    });
  });
});
