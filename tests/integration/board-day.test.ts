import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { boardLink } from "@/lib/links";
import { db } from "@/server/db";
import { getBoardDay } from "@/server/board/day";
import { tags, workItemNotes, workItemTags, workItems } from "@/server/db/schema";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import {
  makeBlocker,
  makeDayPlan,
  makeEntry,
  makeLeave,
  makeMember,
  makeOrg,
  makeProject,
  makeUser,
  makeWorkItem,
  makeWorkspace,
} from "../helpers/factories";

/** A WEB project (Asia/Kolkata) with Asha (member), Leo (lead) and Ravi (member). */
async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, {
    orgId: org.id,
    slug: "web-team",
    timezone: "Asia/Kolkata",
    workingDays: [1, 2, 3, 4, 5],
    planDueTime: "10:30",
    eodDueTime: "19:00",
  });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const joinedAt = new Date("2026-01-01T00:00:00Z");
  const asha = await makeUser(db, { orgId: org.id, name: "Asha" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: asha.id, role: "member", joinedAt });
  const leo = await makeUser(db, { orgId: org.id, name: "Leo" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: leo.id, role: "lead", joinedAt });
  const ravi = await makeUser(db, { orgId: org.id, name: "Ravi" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: ravi.id, role: "member", joinedAt });
  return { org, ws, project, asha, leo, ravi };
}

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

describe("getBoardDay", () => {
  test("a lead asks for a past date with memberId Asha: only Asha's row, with today's note, status, EOD note and item_completed for each entry (project-board #5)", async () => {
    const { ws, project, asha, leo } = await setup();
    const date = "2026-11-25"; // Wednesday, working day
    const item = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, number: 1, estimateDays: 2 });
    const plan = await makeDayPlan(db, {
      orgId: ws.orgId,
      userId: asha.id,
      projectId: project.id,
      date,
      planSubmittedAt: new Date("2026-11-25T04:00:00Z"),
      eodSubmittedAt: new Date("2026-11-25T13:00:00Z"),
    });
    await makeEntry(db, {
      orgId: ws.orgId,
      dayPlanId: plan.id,
      workItemId: item.id,
      position: 0,
      todayNote: "Working on the API",
      status: "done",
      eodNote: "Shipped it",
      itemCompleted: true,
    });

    const now = new Date("2026-11-25T14:00:00Z");
    const board = await getBoardDay(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", date, memberId: asha.id, now });

    expect(board.members).toHaveLength(1);
    expect(board.members[0]?.userId).toBe(asha.id);
    expect(board.members[0]?.entries).toHaveLength(1);
    expect(board.members[0]?.entries[0]).toMatchObject({
      todayNote: "Working on the API",
      status: "done",
      eodNote: "Shipped it",
      itemCompleted: true,
    });
  });

  test("after EOD-due: Asha (plan, no EOD) is missing_eod; Ravi (no plan) is no_plan with eodState null (project-board #6)", async () => {
    const { ws, project, asha, leo, ravi } = await setup();
    const date = "2026-11-25";
    await makeDayPlan(db, {
      orgId: ws.orgId,
      userId: asha.id,
      projectId: project.id,
      date,
      planSubmittedAt: new Date("2026-11-25T04:00:00Z"),
    });

    const now = new Date("2026-11-25T14:00:00Z"); // 19:30 IST, after both plan-due (10:30) and eod-due (19:00)
    const board = await getBoardDay(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", date, now });

    const ashaRow = board.members.find((m) => m.userId === asha.id);
    const raviRow = board.members.find((m) => m.userId === ravi.id);
    expect(ashaRow?.eodState).toBe("missing_eod");
    expect(raviRow?.planState).toBe("no_plan");
    expect(raviRow?.eodState).toBeNull();
  });

  test("Mira removed on 2026-11-20: not shown on 2026-11-23; shown on 2026-11-19; shown on 2026-11-23 if she has a plan that day (project-board #7)", async () => {
    const { ws, project, leo } = await setup();
    const mira = await makeUser(db, { orgId: ws.orgId, name: "Mira" });
    await makeMember(db, {
      orgId: ws.orgId,
      projectId: project.id,
      userId: mira.id,
      role: "member",
      joinedAt: new Date("2026-10-01T00:00:00Z"),
      removedAt: new Date("2026-11-20T00:00:00Z"),
    });
    const leoActor = await actorFor(db, leo.id);
    const now = new Date("2026-11-23T04:00:00Z");

    const before = await getBoardDay(db, leoActor, { wsSlug: "web-team", key: "WEB", date: "2026-11-19", memberId: mira.id, now });
    expect(before.members).toHaveLength(1);

    const afterRemoval = await getBoardDay(db, leoActor, { wsSlug: "web-team", key: "WEB", date: "2026-11-23", memberId: mira.id, now });
    expect(afterRemoval.members).toHaveLength(0);

    await makeDayPlan(db, {
      orgId: ws.orgId,
      userId: mira.id,
      projectId: project.id,
      date: "2026-11-23",
      planSubmittedAt: new Date("2026-11-23T04:00:00Z"),
    });
    const withPlan = await getBoardDay(db, leoActor, { wsSlug: "web-team", key: "WEB", date: "2026-11-23", memberId: mira.id, now });
    expect(withPlan.members).toHaveLength(1);
    expect(withPlan.members[0]?.userId).toBe(mira.id);
  });

  test("a planned entry on a locked date shows not_done, 'no EOD'", async () => {
    const { ws, project, asha, leo } = await setup();
    const date = "2026-11-24"; // Tuesday
    const item = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, number: 1 });
    const plan = await makeDayPlan(db, {
      orgId: ws.orgId,
      userId: asha.id,
      projectId: project.id,
      date,
      planSubmittedAt: new Date("2026-11-24T04:00:00Z"),
    });
    await makeEntry(db, { orgId: ws.orgId, dayPlanId: plan.id, workItemId: item.id, position: 0, status: "planned" });

    // Locked once the next working day's plan-due has passed: 2026-11-25 10:30 IST = 05:00 UTC.
    const now = new Date("2026-11-25T06:00:00Z");
    const board = await getBoardDay(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", date, memberId: asha.id, now });

    expect(board.members[0]?.entries[0]).toMatchObject({ status: "not_done", eodNote: "no EOD" });
  });

  test("a member of project B asking for project A's board gets NOT_FOUND (project-board #1)", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, { orgId: org.id, slug: "two-team" });
    await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "AAA" });
    const projectB = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "BBB" });
    const outsider = await makeUser(db, { orgId: org.id, name: "Outsider" });
    await makeMember(db, { orgId: org.id, projectId: projectB.id, userId: outsider.id, role: "member" });

    await expect(
      getBoardDay(db, await actorFor(db, outsider.id), { wsSlug: "two-team", key: "AAA", now: new Date("2026-11-25T04:00:00Z") }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  test("a member on half-day leave still shows the leavePart field alongside a no_plan planState after plan-due", async () => {
    const { ws, asha, leo } = await setup();
    const date = "2026-11-25";
    const leave = await makeLeave(db, { orgId: ws.orgId, userId: asha.id, date, part: "am" });

    const now = new Date("2026-11-25T14:00:00Z"); // after plan-due
    const board = await getBoardDay(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", date, memberId: asha.id, now });

    expect(board.members[0]?.leavePart).toBe("am");
    expect(board.members[0]?.leaveId).toBe(leave.id);
    expect(board.members[0]?.planState).toBe("no_plan");
  });

  test("a member not on leave has a null leaveId", async () => {
    const { leo, ravi } = await setup();
    const date = "2026-11-25";

    const board = await getBoardDay(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", date, memberId: ravi.id, now: new Date("2026-11-25T14:00:00Z") });

    expect(board.members[0]?.leavePart).toBeNull();
    expect(board.members[0]?.leaveId).toBeNull();
  });

  test("an invalid date parameter falls back to today in the workspace's timezone rather than crashing", async () => {
    const { leo } = await setup();
    const now = new Date("2026-12-02T20:00:00Z"); // 2026-12-03 01:30 IST
    const board = await getBoardDay(db, await actorFor(db, leo.id), {
      wsSlug: "web-team",
      key: "WEB",
      date: "not-a-date",
      now,
    });
    expect(board.date).toBe("2026-12-03");
  });

  test("an invalid-but-shaped date (2026-02-30, not a real calendar date) falls back to today rather than crashing", async () => {
    const { leo } = await setup();
    const now = new Date("2026-12-02T20:00:00Z"); // 2026-12-03 01:30 IST
    const board = await getBoardDay(db, await actorFor(db, leo.id), {
      wsSlug: "web-team",
      key: "WEB",
      date: "2026-02-30",
      now,
    });
    expect(board.date).toBe("2026-12-03");
  });

  test("a date with an out-of-range month/day (2026-13-45) falls back to today rather than crashing", async () => {
    const { leo } = await setup();
    const now = new Date("2026-12-02T20:00:00Z"); // 2026-12-03 01:30 IST
    const board = await getBoardDay(db, await actorFor(db, leo.id), {
      wsSlug: "web-team",
      key: "WEB",
      date: "2026-13-45",
      now,
    });
    expect(board.date).toBe("2026-12-03");
  });

  test("a blocker on a soft-deleted work item is excluded from openBlockers and counts.openBlockers", async () => {
    const { ws, project, asha, leo } = await setup();
    const item = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, number: 1 });
    await makeBlocker(db, {
      orgId: ws.orgId,
      workItemId: item.id,
      description: "Blocked",
      raisedBy: asha.id,
      raisedAt: new Date("2026-11-20T10:00:00Z"),
      raisedOn: "2026-11-20",
    });
    await db.update(workItems).set({ deletedAt: new Date("2026-11-21T00:00:00Z") }).where(eq(workItems.id, item.id));

    const board = await getBoardDay(db, await actorFor(db, leo.id), {
      wsSlug: "web-team",
      key: "WEB",
      date: "2026-11-25",
      now: new Date("2026-11-25T04:00:00Z"),
    });
    expect(board.openBlockers).toHaveLength(0);
    expect(board.counts.openBlockers).toBe(0);
  });

  test("an unsubmitted draft plan does not count as 'has a day plan': a removed member with only a draft does not appear, and an active member with one shows no_plan with no entries after plan-due", async () => {
    const { ws, project, asha, leo } = await setup();
    const date = "2026-11-25";
    const item = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, number: 1 });

    // Asha (active member): a draft plan, never submitted.
    const draftPlan = await makeDayPlan(db, { orgId: ws.orgId, userId: asha.id, projectId: project.id, date });
    await makeEntry(db, { orgId: ws.orgId, dayPlanId: draftPlan.id, workItemId: item.id, position: 0 });

    // Mira: removed before `date`, with only a draft (never-submitted) plan that day.
    const mira = await makeUser(db, { orgId: ws.orgId, name: "Mira" });
    await makeMember(db, {
      orgId: ws.orgId,
      projectId: project.id,
      userId: mira.id,
      role: "member",
      joinedAt: new Date("2026-01-01T00:00:00Z"),
      removedAt: new Date("2026-11-20T00:00:00Z"),
    });
    await makeDayPlan(db, { orgId: ws.orgId, userId: mira.id, projectId: project.id, date });

    const now = new Date("2026-11-25T14:00:00Z"); // after plan-due
    const board = await getBoardDay(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", date, now });

    expect(board.members.find((m) => m.userId === mira.id)).toBeUndefined();
    const ashaRow = board.members.find((m) => m.userId === asha.id);
    expect(ashaRow?.planState).toBe("no_plan");
    expect(ashaRow?.entries).toHaveLength(0);
  });

  test("counts reflect the whole day's members, not just the memberId filter", async () => {
    const { ws, project, asha, leo } = await setup();
    const date = "2026-11-25";
    await makeDayPlan(db, {
      orgId: ws.orgId,
      userId: asha.id,
      projectId: project.id,
      date,
      planSubmittedAt: new Date("2026-11-25T04:00:00Z"),
    });
    // Ravi and Leo get nothing, so they count as no_plan once plan-due has passed.

    const now = new Date("2026-11-25T14:00:00Z");
    const full = await getBoardDay(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", date, now });
    const filtered = await getBoardDay(db, await actorFor(db, leo.id), {
      wsSlug: "web-team",
      key: "WEB",
      date,
      memberId: asha.id,
      now,
    });

    expect(filtered.members).toHaveLength(1);
    expect(filtered.counts).toEqual(full.counts);
    expect(filtered.counts.noPlan).toBeGreaterThan(0);
  });

  test("tagIds narrows members[].entries to entries whose work item has one of the given tags", async () => {
    const { ws, project, asha, leo } = await setup();
    const date = "2026-11-25";
    const taggedItem = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, number: 1 });
    const untaggedItem = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, number: 2 });
    const [tag] = await db
      .insert(tags)
      .values({ orgId: ws.orgId, workspaceId: ws.id, name: "frontend", color: "#111111" })
      .returning();
    await db.insert(workItemTags).values({ orgId: ws.orgId, workItemId: taggedItem.id, tagId: tag.id });

    const plan = await makeDayPlan(db, {
      orgId: ws.orgId,
      userId: asha.id,
      projectId: project.id,
      date,
      planSubmittedAt: new Date("2026-11-25T04:00:00Z"),
    });
    await makeEntry(db, { orgId: ws.orgId, dayPlanId: plan.id, workItemId: taggedItem.id, position: 0 });
    await makeEntry(db, { orgId: ws.orgId, dayPlanId: plan.id, workItemId: untaggedItem.id, position: 1 });

    const now = new Date("2026-11-25T06:00:00Z");
    const board = await getBoardDay(db, await actorFor(db, leo.id), {
      wsSlug: "web-team",
      key: "WEB",
      date,
      memberId: asha.id,
      tagIds: [tag.id],
      now,
    });

    expect(board.members[0]?.entries).toHaveLength(1);
    expect(board.members[0]?.entries[0]?.workItemId).toBe(taggedItem.id);
  });

  test("an open blocker on a work item with no entry on the viewed date still appears in openBlockers (project-wide, not date-scoped)", async () => {
    const { ws, project, asha, leo } = await setup();
    const item = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, number: 1 });
    await makeBlocker(db, {
      orgId: ws.orgId,
      workItemId: item.id,
      description: "Blocked a while ago",
      raisedBy: asha.id,
      raisedAt: new Date("2026-10-01T10:00:00Z"),
      raisedOn: "2026-10-01",
    });

    const board = await getBoardDay(db, await actorFor(db, leo.id), {
      wsSlug: "web-team",
      key: "WEB",
      date: "2026-11-25",
      now: new Date("2026-11-25T04:00:00Z"),
    });
    expect(board.openBlockers).toHaveLength(1);
    expect(board.counts.openBlockers).toBe(1);
  });

  test("an over-estimate item with two overrun notes shows the latest one as latestOverrunReason", async () => {
    const { ws, project, asha, leo } = await setup();
    const item = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, number: 1, estimateDays: 1 });

    const plan1 = await makeDayPlan(db, {
      orgId: ws.orgId,
      userId: asha.id,
      projectId: project.id,
      date: "2026-11-23",
      planSubmittedAt: new Date("2026-11-23T04:00:00Z"),
    });
    await makeEntry(db, { orgId: ws.orgId, dayPlanId: plan1.id, workItemId: item.id, position: 0 });
    const plan2 = await makeDayPlan(db, {
      orgId: ws.orgId,
      userId: asha.id,
      projectId: project.id,
      date: "2026-11-24",
      planSubmittedAt: new Date("2026-11-24T04:00:00Z"),
    });
    await makeEntry(db, { orgId: ws.orgId, dayPlanId: plan2.id, workItemId: item.id, position: 0 });

    await db.insert(workItemNotes).values({
      orgId: ws.orgId,
      workItemId: item.id,
      authorId: asha.id,
      kind: "overrun",
      body: "First reason",
      createdAt: new Date("2026-11-23T10:00:00Z"),
    });
    await db.insert(workItemNotes).values({
      orgId: ws.orgId,
      workItemId: item.id,
      authorId: asha.id,
      kind: "overrun",
      body: "Second (latest) reason",
      createdAt: new Date("2026-11-24T10:00:00Z"),
    });

    const board = await getBoardDay(db, await actorFor(db, leo.id), {
      wsSlug: "web-team",
      key: "WEB",
      date: "2026-11-25",
      now: new Date("2026-11-25T04:00:00Z"),
    });
    const overEstimateItem = board.overEstimate.find((i) => i.workItemId === item.id);
    expect(overEstimateItem?.latestOverrunReason).toBe("Second (latest) reason");
  });

  test("a plain member sees only their own row, their own over-estimate items and the blockers on their items (not one they raised on someone else's item); a lead sees everything", async () => {
    const { ws, project, asha, leo, ravi } = await setup();
    const date = "2026-11-25";
    // One over-estimate item each for Asha and Ravi (1-day estimate, worked 2 days).
    const ashaItem = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, assigneeId: asha.id, number: 1, estimateDays: 1 });
    const raviItem = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: ravi.id, assigneeId: ravi.id, number: 2, estimateDays: 1 });
    for (const [user, item] of [
      [asha, ashaItem],
      [ravi, raviItem],
    ] as const) {
      for (const d of ["2026-11-23", "2026-11-24", date]) {
        const plan = await makeDayPlan(db, {
          orgId: ws.orgId,
          userId: user.id,
          projectId: project.id,
          date: d,
          planSubmittedAt: new Date(`${d}T04:00:00Z`),
        });
        await makeEntry(db, { orgId: ws.orgId, dayPlanId: plan.id, workItemId: item.id, position: 0 });
      }
    }
    const blocker = { orgId: ws.orgId, raisedAt: new Date("2026-11-24T10:00:00Z"), raisedOn: "2026-11-24" };
    // On Asha's item; raised by Asha on Ravi's item; on Ravi's item by Ravi (not Asha's to see).
    await makeBlocker(db, { ...blocker, workItemId: ashaItem.id, raisedBy: ravi.id, description: "On Asha's item" });
    await makeBlocker(db, { ...blocker, workItemId: raviItem.id, raisedBy: asha.id, description: "Raised by Asha" });
    await makeBlocker(db, { ...blocker, workItemId: raviItem.id, raisedBy: ravi.id, description: "Ravi's own" });

    const now = new Date("2026-11-25T14:00:00Z");
    const mine = await getBoardDay(db, await actorFor(db, asha.id), { wsSlug: "web-team", key: "WEB", date, now });
    expect(mine.members.map((m) => m.name)).toEqual(["Asha"]);
    expect(mine.overEstimate.map((i) => i.workItemId)).toEqual([ashaItem.id]);
    // Ravi's item is no longer Asha's to see (user's call, 2026-12-08), so neither is her blocker on it.
    expect(mine.openBlockers.map((b) => b.description)).toEqual(["On Asha's item"]);
    expect(mine.counts).toMatchObject({ plansSubmitted: 1, noPlan: 0, openBlockers: 1, overEstimate: 1 });

    // Asking for someone else's row gives nothing, not their row.
    const asked = await getBoardDay(db, await actorFor(db, asha.id), { wsSlug: "web-team", key: "WEB", date, memberId: ravi.id, now });
    expect(asked.members).toEqual([]);

    const all = await getBoardDay(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", date, now });
    expect(all.members.map((m) => m.name)).toEqual(["Asha", "Leo", "Ravi"]);
    expect(all.overEstimate).toHaveLength(2);
    expect(all.openBlockers).toHaveLength(3);
    expect(all.counts).toMatchObject({ plansSubmitted: 2, noPlan: 1, openBlockers: 3, overEstimate: 2 });
  });
});

describe("boardLink", () => {
  test("boardLink('web-team', 'WEB', '2026-12-02', 'u1') is '/w/web-team/p/WEB/board?date=2026-12-02&member=u1'", () => {
    expect(boardLink("web-team", "WEB", "2026-12-02", "u1")).toBe("/w/web-team/p/WEB/board?date=2026-12-02&member=u1");
  });

  test("omits the member param entirely when memberId is undefined", () => {
    expect(boardLink("web-team", "WEB", "2026-12-02")).toBe("/w/web-team/p/WEB/board?date=2026-12-02");
  });

  test("on a Saturday, a plan already saved as late shows as submitted, with no missing EOD", async () => {
    const { org, project, asha, leo } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: asha.id, assigneeId: asha.id, number: 1 });
    // Saved before submitting checked the working day: after plan-due, marked late.
    const plan = await makeDayPlan(db, {
      orgId: org.id,
      userId: asha.id,
      projectId: project.id,
      date: "2026-12-05",
      planSubmittedAt: new Date("2026-12-05T08:00:00Z"),
      latePlan: true,
    });
    await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: item.id, position: 0 });

    const board = await getBoardDay(db, await actorFor(db, leo.id), {
      wsSlug: "web-team",
      key: "WEB",
      date: "2026-12-05",
      now: new Date("2026-12-05T18:00:00Z"), // Saturday 23:30 IST, after eod-due
    });

    const ashaRow = board.members.find((m) => m.userId === asha.id);
    expect(ashaRow?.planState).toBe("submitted");
    expect(ashaRow?.eodState).toBeNull();
    expect(board.counts.missingEod).toBe(0);
    expect(board.counts.plansSubmitted).toBe(1);
  });
});

