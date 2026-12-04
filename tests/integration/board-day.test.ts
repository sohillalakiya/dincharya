import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { boardLink } from "@/lib/links";
import { db } from "@/server/db";
import { getBoardDay } from "@/server/board/day";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import {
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

    await makeDayPlan(db, { orgId: ws.orgId, userId: mira.id, projectId: project.id, date: "2026-11-23" });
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
    await makeLeave(db, { orgId: ws.orgId, userId: asha.id, date, part: "am" });

    const now = new Date("2026-11-25T14:00:00Z"); // after plan-due
    const board = await getBoardDay(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", date, memberId: asha.id, now });

    expect(board.members[0]?.leavePart).toBe("am");
    expect(board.members[0]?.planState).toBe("no_plan");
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
});

describe("boardLink", () => {
  test("boardLink('web-team', 'WEB', '2026-12-02', 'u1') is '/w/web-team/p/WEB/board?date=2026-12-02&member=u1'", () => {
    expect(boardLink("web-team", "WEB", "2026-12-02", "u1")).toBe("/w/web-team/p/WEB/board?date=2026-12-02&member=u1");
  });

  test("omits the member param entirely when memberId is undefined", () => {
    expect(boardLink("web-team", "WEB", "2026-12-02")).toBe("/w/web-team/p/WEB/board?date=2026-12-02");
  });
});
