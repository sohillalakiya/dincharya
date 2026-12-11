import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { getTodayView } from "@/server/queries/today";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import {
  makeDayPlan,
  makeHoliday,
  makeMember,
  makeOrg,
  makeProject,
  makeUser,
  makeWorkspace,
} from "../helpers/factories";

describe("yesterday section on /today", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  test("Friday's plan without an EOD shows Monday morning, as pending", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, {
      orgId: org.id,
      workingDays: [1, 2, 3, 4, 5],
      planDueTime: "10:30",
      timezone: "Asia/Kolkata",
    });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
    const memberUser = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: memberUser.id, role: "member" });

    await makeDayPlan(db, {
      orgId: org.id,
      userId: memberUser.id,
      projectId: project.id,
      date: "2026-12-04",
      planSubmittedAt: new Date("2026-12-04T03:00:00Z"),
    });

    const actor = await actorFor(db, memberUser.id);
    // Monday 2026-12-07T03:30:00Z = 09:00 IST, before Monday's 10:30 plan-due.
    const view = await getTodayView(db, actor, new Date("2026-12-07T03:30:00Z"));

    const project0 = view[0]?.projects[0];
    expect(project0?.yesterday).not.toBeNull();
    expect(project0?.yesterday?.date).toBe("2026-12-04");
  });

  test("Friday's plan without an EOD still shows on Saturday afternoon, past Saturday's plan-due time (B3)", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, {
      orgId: org.id,
      workingDays: [1, 2, 3, 4, 5],
      planDueTime: "10:30",
      timezone: "Asia/Kolkata",
    });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
    const memberUser = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: memberUser.id, role: "member" });
    await makeDayPlan(db, {
      orgId: org.id,
      userId: memberUser.id,
      projectId: project.id,
      date: "2026-12-04",
      planSubmittedAt: new Date("2026-12-04T03:00:00Z"),
    });

    const actor = await actorFor(db, memberUser.id);
    // Saturday 2026-12-05T09:30:00Z = 15:00 IST. Friday's EOD can be sent until Monday's plan-due.
    const view = await getTodayView(db, actor, new Date("2026-12-05T09:30:00Z"));
    expect(view[0]?.projects[0]?.yesterday?.date).toBe("2026-12-04");
  });

  test("a Friday draft that was never submitted is not shown (B2)", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, {
      orgId: org.id,
      workingDays: [1, 2, 3, 4, 5],
      planDueTime: "10:30",
      timezone: "Asia/Kolkata",
    });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
    const memberUser = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: memberUser.id, role: "member" });

    await makeDayPlan(db, { orgId: org.id, userId: memberUser.id, projectId: project.id, date: "2026-12-04" });

    const actor = await actorFor(db, memberUser.id);
    const view = await getTodayView(db, actor, new Date("2026-12-07T03:30:00Z"));

    expect(view[0]?.projects[0]?.yesterday).toBeNull();
  });

  test("the same Friday plan with an EOD submitted is not shown: a sent EOD leaves /today", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, {
      orgId: org.id,
      workingDays: [1, 2, 3, 4, 5],
      planDueTime: "10:30",
      timezone: "Asia/Kolkata",
    });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
    const memberUser = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: memberUser.id, role: "member" });

    await makeDayPlan(db, {
      orgId: org.id,
      userId: memberUser.id,
      projectId: project.id,
      date: "2026-12-04",
      planSubmittedAt: new Date("2026-12-04T03:00:00Z"),
      eodSubmittedAt: new Date("2026-12-04T13:00:00Z"),
    });

    const actor = await actorFor(db, memberUser.id);
    const view = await getTodayView(db, actor, new Date("2026-12-07T03:30:00Z"));

    const project0 = view[0]?.projects[0];
    expect(project0?.yesterday).toBeNull();
  });

  test("one minute past Monday's plan-due, yesterday is null", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, {
      orgId: org.id,
      workingDays: [1, 2, 3, 4, 5],
      planDueTime: "10:30",
      timezone: "Asia/Kolkata",
    });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
    const memberUser = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: memberUser.id, role: "member" });

    await makeDayPlan(db, {
      orgId: org.id,
      userId: memberUser.id,
      projectId: project.id,
      date: "2026-12-04",
      planSubmittedAt: new Date("2026-12-04T03:00:00Z"),
    });

    const actor = await actorFor(db, memberUser.id);
    // Monday 2026-12-07T05:01:00Z = 10:31 IST, one minute past Monday's own 10:30 plan-due.
    const view = await getTodayView(db, actor, new Date("2026-12-07T05:01:00Z"));

    const project0 = view[0]?.projects[0];
    expect(project0?.yesterday).toBeNull();
  });

  test("a holiday on Friday itself pushes yesterday back to Thursday", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, {
      orgId: org.id,
      workingDays: [1, 2, 3, 4, 5],
      planDueTime: "10:30",
      timezone: "Asia/Kolkata",
    });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
    const memberUser = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: memberUser.id, role: "member" });

    // Friday 2026-12-04 is a holiday; the plan actually sits on Thursday 2026-12-03.
    await makeHoliday(db, { orgId: org.id, workspaceId: ws.id, date: "2026-12-04" });
    await makeDayPlan(db, {
      orgId: org.id,
      userId: memberUser.id,
      projectId: project.id,
      date: "2026-12-03",
      planSubmittedAt: new Date("2026-12-03T03:00:00Z"),
    });

    const actor = await actorFor(db, memberUser.id);
    // Monday 2026-12-07T03:30:00Z = 09:00 IST, before Monday's own 10:30 plan-due.
    const view = await getTodayView(db, actor, new Date("2026-12-07T03:30:00Z"));

    const project0 = view[0]?.projects[0];
    expect(project0?.yesterday).not.toBeNull();
    expect(project0?.yesterday?.date).toBe("2026-12-03");
  });
});
