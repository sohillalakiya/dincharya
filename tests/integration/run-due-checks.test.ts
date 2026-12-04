import { and, eq, sql } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test, vi } from "vitest";
import { boardLink } from "@/lib/links";
import type { EodDigestPayload, PlanMissingPayload } from "@/lib/notifications";
import { db } from "@/server/db";
import { checkRuns, notifications, projectMembers, projects, workspaceMembers } from "@/server/db/schema";
import * as notifyModule from "@/server/notify";
import { runDueChecks } from "@/server/scheduler/run-due-checks";
import { archiveProject, unarchiveProject } from "@/server/services/projects";
import { removeProjectMember } from "@/server/services/memberships";
import { removeFromWorkspace } from "@/server/services/users";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import {
  makeBlocker,
  makeDayPlan,
  makeEntry,
  makeHoliday,
  makeLeave,
  makeMember,
  makeOrg,
  makeProject,
  makeUser,
  makeWorkItem,
  makeWorkspace,
} from "../helpers/factories";

vi.mock("@/server/notify", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/server/notify")>();
  return { ...actual, notify: vi.fn(actual.notify) };
});

const WED = "2026-12-02";
const THU = "2026-12-03";
/** Wednesday 11:15 IST: after plan-due (10:30), before EOD-due (19:00). */
const WED_1115 = new Date("2026-12-02T05:45:00Z");
/** Wednesday 19:15 IST: after EOD-due. */
const WED_1915 = new Date("2026-12-02T13:45:00Z");
/** Wednesday 23:15 IST. */
const WED_2315 = new Date("2026-12-02T17:45:00Z");
/** Thursday 01:15 IST, the first run of Thursday. */
const THU_0115 = new Date("2026-12-02T19:45:00Z");
/** Thursday 03:15 IST. */
const THU_0315 = new Date("2026-12-02T21:45:00Z");
/** Joined on Wednesday 01:30 IST: a member on Wednesday, not on Tuesday, so Tuesday's catch-up finds nobody. */
const JOINED = new Date("2026-12-01T20:00:00Z");

/**
 * Web Team (Asia/Kolkata, Mon-Fri, plan 10:30, EOD 19:00) with Wendy as WS admin, and project WEB
 * with lead Leo and members Asha and Ravi, all joined on Wednesday.
 */
async function setup(wsOverrides: { eodDueTime?: string } = {}) {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team", ...wsOverrides });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB", name: "Website" });

  const wendy = await makeUser(db, { orgId: org.id, name: "Wendy" });
  await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: wendy.id, role: "admin", joinedAt: JOINED });

  async function member(name: string, role: "lead" | "member") {
    const u = await makeUser(db, { orgId: org.id, name });
    await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: u.id, role: "member", joinedAt: JOINED });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: u.id, role, joinedAt: JOINED });
    return u;
  }
  const leo = await member("Leo", "lead");
  const asha = await member("Asha", "member");
  const ravi = await member("Ravi", "member");

  const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: leo.id, number: 1, estimateDays: 5 });

  /** A submitted plan for `userId` on `date` with one entry of `status`, and optionally an EOD. */
  async function plan(
    userId: string,
    date: string,
    opts: { eod?: boolean; status?: "planned" | "done" | "partial" | "not_done"; eodNote?: string; noWork?: boolean } = {},
  ) {
    const p = await makeDayPlan(db, {
      orgId: org.id,
      userId,
      projectId: project.id,
      date,
      noWork: opts.noWork ?? false,
      planSubmittedAt: new Date(`${date}T04:00:00Z`),
      eodSubmittedAt: opts.eod ? new Date(`${date}T13:00:00Z`) : null,
    });
    if (!opts.noWork) {
      await makeEntry(db, {
        orgId: org.id,
        dayPlanId: p.id,
        workItemId: item.id,
        position: 0,
        status: opts.status ?? (opts.eod ? "done" : "planned"),
        eodNote: opts.eodNote ?? null,
      });
    }
    return p;
  }

  return { org, ws, project, wendy, leo, asha, ravi, item, plan };
}

async function sent(type: string, date: string) {
  return db
    .select()
    .from(notifications)
    .where(and(eq(notifications.type, type), sql`${notifications.payload}->>'date' = ${date}`));
}

async function runsFor(date: string) {
  return db.select().from(checkRuns).where(eq(checkRuns.date, date));
}

async function totalNotifications() {
  return (await db.select().from(notifications)).length;
}

beforeEach(async () => {
  await resetDb();
  vi.mocked(notifyModule.notify).mockClear();
});

afterAll(async () => {
  await db.$client.end();
});

describe("runDueChecks: plan_missing and plan_reminder", () => {
  test("after plan-due, Ravi and Leo without plans: Leo gets 1 plan_missing listing Leo and Ravi, each gets 1 plan_reminder", async () => {
    const { ws, project, leo, asha, ravi, plan } = await setup();
    await plan(asha.id, WED);

    const summary = await runDueChecks(WED_1115, db);

    const missing = await sent("plan_missing", WED);
    expect(missing).toHaveLength(1);
    expect(missing[0].recipientId).toBe(leo.id);
    expect(missing[0].link).toBe(boardLink(ws.slug, project.key, WED));
    const payload = missing[0].payload as PlanMissingPayload;
    expect(payload.members).toEqual([
      { userId: leo.id, name: "Leo" },
      { userId: ravi.id, name: "Ravi" },
    ]);
    expect(payload).toMatchObject({ projectKey: "WEB", projectName: "Website", wsSlug: "web-team", date: WED });

    const reminders = await sent("plan_reminder", WED);
    expect(reminders.map((r) => r.recipientId).sort()).toEqual([leo.id, ravi.id].sort());
    expect(reminders.every((r) => r.link === "/today")).toBe(true);

    // EOD-due has not passed: no digest for Wednesday yet.
    expect(await sent("eod_digest", WED)).toHaveLength(0);
    expect(summary.ranAt).toBe(WED_1115.toISOString());
    expect(summary.workspaces).toEqual([
      { slug: "web-team", checks: expect.arrayContaining([{ projectKey: "WEB", date: WED, kind: "plan_missing", sent: 3 }]) },
    ]);
  });

  test("the same now again writes no new rows and reports sent: 0", async () => {
    const { asha, plan } = await setup();
    await plan(asha.id, WED);
    await runDueChecks(WED_1115, db);
    const before = await totalNotifications();

    const summary = await runDueChecks(WED_1115, db);

    expect(await totalNotifications()).toBe(before);
    expect(summary.workspaces[0].checks).toContainEqual({ projectKey: "WEB", date: WED, kind: "plan_missing", sent: 0 });
    expect(await runsFor(WED)).toHaveLength(1);
  });

  test("two runs at once write one set of rows", async () => {
    const { asha, plan } = await setup();
    await plan(asha.id, WED);

    await Promise.all([runDueChecks(WED_1115, db), runDueChecks(WED_1115, db)]);

    expect(await sent("plan_missing", WED)).toHaveLength(1);
    expect(await sent("plan_reminder", WED)).toHaveLength(2);
    expect(await runsFor(WED)).toHaveLength(1);
  });

  test("Asha on full-day leave is never listed and gets no reminder; half-day leave still counts", async () => {
    const { org, leo, asha, ravi, plan } = await setup();
    await makeLeave(db, { orgId: org.id, userId: asha.id, date: WED, part: "full" });
    await makeLeave(db, { orgId: org.id, userId: ravi.id, date: WED, part: "pm" });
    await plan(leo.id, WED);

    await runDueChecks(WED_1915, db);

    const [missing] = await sent("plan_missing", WED);
    expect((missing.payload as PlanMissingPayload).members).toEqual([{ userId: ravi.id, name: "Ravi" }]);
    expect((await sent("plan_reminder", WED)).map((r) => r.recipientId)).toEqual([ravi.id]);
    const [digest] = await sent("eod_digest", WED);
    expect((digest.payload as EodDigestPayload).noPlan).toEqual([{ userId: ravi.id, name: "Ravi" }]);
    expect((digest.payload as EodDigestPayload).missingEod).toEqual([{ userId: leo.id, name: "Leo" }]);
  });

  test("a project with no lead sends its alerts to the workspace admins", async () => {
    const { project, wendy, leo, asha, plan } = await setup();
    await db.update(projectMembers).set({ role: "member" }).where(eq(projectMembers.userId, leo.id));
    await plan(asha.id, WED);
    await plan(leo.id, WED);

    await runDueChecks(WED_1115, db);

    const missing = await sent("plan_missing", WED);
    expect(missing.map((m) => m.recipientId)).toEqual([wendy.id]);
    expect(missing[0].payload).toMatchObject({ projectId: project.id });
  });

  test("a member removed from the project or the workspace is not listed", async () => {
    const { ws, project, wendy, leo, asha, ravi } = await setup();
    const wendyActor = await actorFor(db, wendy.id);
    await removeProjectMember(db, wendyActor, { projectId: project.id, userId: ravi.id });
    await removeFromWorkspace(db, wendyActor, { workspaceId: ws.id, userId: asha.id });
    // The services stamp the real clock; move both removals to Wednesday 05:30 IST, before the check.
    const removedAt = new Date("2026-12-02T00:00:00Z");
    await db.update(projectMembers).set({ removedAt }).where(eq(projectMembers.projectId, project.id));
    await db.update(projectMembers).set({ removedAt: null }).where(eq(projectMembers.userId, leo.id));
    await db.update(workspaceMembers).set({ removedAt }).where(eq(workspaceMembers.userId, asha.id));

    await runDueChecks(WED_1115, db);

    const [missing] = await sent("plan_missing", WED);
    expect((missing.payload as PlanMissingPayload).members).toEqual([{ userId: leo.id, name: "Leo" }]);
    expect((await sent("plan_reminder", WED)).map((r) => r.recipientId)).toEqual([leo.id]);
  });

  test("a deactivated member is not listed", async () => {
    const { ravi, leo, plan } = await setup();
    await plan(leo.id, WED);
    await db.execute(sql`UPDATE "user" SET banned = true WHERE id = ${ravi.id}`);

    await runDueChecks(WED_1115, db);

    const [missing] = await sent("plan_missing", WED);
    expect((missing.payload as PlanMissingPayload).members.map((m) => m.name)).toEqual(["Asha"]);
  });
});

describe("runDueChecks: eod_digest", () => {
  test("the digest lists Ravi under no plan and Asha under missing EOD, plus unfinished entries, open blockers and over-estimate items", async () => {
    const { org, ws, project, leo, asha, ravi, item, plan } = await setup();
    await plan(asha.id, WED);
    await plan(leo.id, WED, { eod: true, status: "partial", eodNote: "Half the endpoints are done" });
    const blocked = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: asha.id, number: 2, title: "Payments" });
    await makeBlocker(db, {
      orgId: org.id,
      workItemId: blocked.id,
      description: "Waiting on API keys",
      raisedBy: asha.id,
      raisedAt: new Date("2026-11-30T05:00:00Z"),
      raisedOn: "2026-11-30",
    });
    // Over estimate: 1-day item worked on 2 submitted days, with an overrun note.
    const over = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: leo.id,
      number: 3,
      title: "Search",
      estimateDays: 1,
      status: "in_progress",
    });
    for (const date of ["2026-11-30", "2026-12-01"]) {
      const p = await makeDayPlan(db, { orgId: org.id, userId: leo.id, projectId: project.id, date, planSubmittedAt: new Date(`${date}T04:00:00Z`) });
      await makeEntry(db, { orgId: org.id, dayPlanId: p.id, workItemId: over.id, position: 0, status: "done" });
    }
    await db.execute(
      sql`INSERT INTO work_item_notes (org_id, work_item_id, author_id, kind, body) VALUES (${org.id}, ${over.id}, ${leo.id}, 'overrun', 'Index rebuild took longer')`,
    );

    await runDueChecks(WED_1915, db);

    const digests = await sent("eod_digest", WED);
    expect(digests).toHaveLength(1);
    expect(digests[0].recipientId).toBe(leo.id);
    expect(digests[0].link).toBe(boardLink(ws.slug, project.key, WED));
    const payload = digests[0].payload as EodDigestPayload;
    expect(payload.noPlan).toEqual([{ userId: ravi.id, name: "Ravi" }]);
    expect(payload.missingEod).toEqual([{ userId: asha.id, name: "Asha" }]);
    expect(payload.unfinished).toEqual([
      {
        userId: leo.id,
        name: "Leo",
        workItemId: item.id,
        number: 1,
        title: item.title,
        status: "partial",
        eodNote: "Half the endpoints are done",
      },
    ]);
    expect(payload.openBlockers).toEqual([
      expect.objectContaining({ workItemId: blocked.id, number: 2, title: "Payments", description: "Waiting on API keys", raisedByName: "Asha" }),
    ]);
    expect(payload.overEstimate).toEqual([
      {
        workItemId: over.id,
        number: 3,
        title: "Search",
        originalEstimateDays: 1,
        estimateDays: 1,
        daysWorked: 2,
        latestOverrunReason: "Index rebuild took longer",
      },
    ]);
  });

  test("nothing to report: no plan_missing and no eod_digest, but both check_runs rows exist", async () => {
    const { leo, asha, ravi, plan } = await setup();
    await plan(leo.id, WED, { eod: true });
    await plan(asha.id, WED, { eod: true });
    await plan(ravi.id, WED, { noWork: true });

    const summary = await runDueChecks(WED_1915, db);

    expect(await sent("plan_missing", WED)).toHaveLength(0);
    expect(await sent("eod_digest", WED)).toHaveLength(0);
    expect((await runsFor(WED)).map((r) => r.kind).sort()).toEqual(["eod_digest", "plan_missing"]);
    expect(summary.workspaces[0].checks).toEqual(
      expect.arrayContaining([
        { projectKey: "WEB", date: WED, kind: "plan_missing", sent: 0 },
        { projectKey: "WEB", date: WED, kind: "eod_digest", sent: 0 },
      ]),
    );
  });

  test("a done or cancelled item over estimate is not reported", async () => {
    const { org, project, leo, asha, ravi, plan } = await setup();
    await plan(leo.id, WED, { eod: true });
    await plan(asha.id, WED, { eod: true });
    await plan(ravi.id, WED, { eod: true });
    const done = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: leo.id, number: 9, estimateDays: 0.5, status: "done" });
    for (const date of ["2026-11-30", "2026-12-01"]) {
      const p = await makeDayPlan(db, { orgId: org.id, userId: leo.id, projectId: project.id, date, planSubmittedAt: new Date(`${date}T04:00:00Z`) });
      await makeEntry(db, { orgId: org.id, dayPlanId: p.id, workItemId: done.id, position: 0, status: "done" });
    }

    await runDueChecks(WED_1915, db);

    expect(await sent("eod_digest", WED)).toHaveLength(0);
  });

  test("EOD-due 23:30: no digest at 23:15, Wednesday's digest at Thursday 01:15, nothing new at 03:15", async () => {
    const { asha, plan } = await setup({ eodDueTime: "23:30" });
    await plan(asha.id, WED);

    await runDueChecks(WED_2315, db);
    expect(await sent("eod_digest", WED)).toHaveLength(0);

    await runDueChecks(THU_0115, db);
    const digests = await sent("eod_digest", WED);
    expect(digests).toHaveLength(1);
    expect((digests[0].payload as EodDigestPayload).missingEod?.map((m) => m.name)).toEqual(["Asha"]);
    const after = await totalNotifications();

    await runDueChecks(THU_0315, db);
    expect(await sent("eod_digest", WED)).toHaveLength(1);
    expect(await totalNotifications()).toBe(after);
  });

  test("no runs on Wednesday; the first run on Thursday sends Wednesday's plan_missing and eod_digest, and no plan_reminder", async () => {
    const { leo, asha, plan } = await setup();
    await plan(asha.id, WED);

    await runDueChecks(THU_0115, db);

    const [missing] = await sent("plan_missing", WED);
    expect(missing.recipientId).toBe(leo.id);
    expect((missing.payload as PlanMissingPayload).members.map((m) => m.name)).toEqual(["Leo", "Ravi"]);
    expect(await sent("eod_digest", WED)).toHaveLength(1);
    expect((await db.select().from(notifications).where(eq(notifications.type, "plan_reminder")))).toHaveLength(0);
    // Thursday's plan-due (10:30) has not passed yet.
    expect(await runsFor(THU)).toHaveLength(0);
  });
});

describe("runDueChecks: what is skipped", () => {
  test("Wednesday is a holiday: no rows for Wednesday", async () => {
    const { org, ws } = await setup();
    await makeHoliday(db, { orgId: org.id, workspaceId: ws.id, date: WED });

    await runDueChecks(WED_1915, db);

    expect(await runsFor(WED)).toHaveLength(0);
    expect(await sent("plan_missing", WED)).toHaveLength(0);
    expect(await sent("plan_reminder", WED)).toHaveLength(0);
  });

  test("a Saturday: no rows for Saturday", async () => {
    await setup();
    const SAT = "2026-12-05";

    await runDueChecks(new Date("2026-12-05T13:45:00Z"), db);

    expect(await runsFor(SAT)).toHaveLength(0);
    expect(await sent("plan_reminder", SAT)).toHaveLength(0);
  });

  test("an archived project gets nothing; after unarchiveProject the next run checks it", async () => {
    const { project, wendy } = await setup();
    const wendyActor = await actorFor(db, wendy.id);
    await archiveProject(db, wendyActor, { projectId: project.id });

    const summary = await runDueChecks(WED_1115, db);
    expect(summary.workspaces[0].checks).toEqual([]);
    expect(await runsFor(WED)).toHaveLength(0);
    expect(await totalNotifications()).toBe(0);

    await unarchiveProject(db, wendyActor, { projectId: project.id });
    await runDueChecks(WED_1115, db);
    expect(await runsFor(WED)).toHaveLength(1);
    expect(await sent("plan_missing", WED)).toHaveLength(1);
  });

  test("a workspace with timezone Bad/Zone is reported with an error and the other workspace's checks still run", async () => {
    const org = await makeOrg(db);
    await makeWorkspace(db, { orgId: org.id, slug: "broken", timezone: "Bad/Zone" });
    const { leo } = await setup();
    // Make sure the broken workspace is checked first.
    await db.execute(sql`UPDATE workspaces SET created_at = '2020-01-01' WHERE slug = 'broken'`);
    const errorSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    const summary = await runDueChecks(WED_1115, db);

    errorSpy.mockRestore();
    expect(summary.workspaces[0]).toMatchObject({ slug: "broken", checks: [], error: expect.stringContaining("Bad/Zone") });
    expect(summary.workspaces[1].slug).toBe("web-team");
    expect(summary.workspaces[1].error).toBeUndefined();
    expect((await sent("plan_missing", WED)).map((n) => n.recipientId)).toEqual([leo.id]);
  });

  test("a failure after claiming the check rolls back the check_runs row, so the next run sends the alert", async () => {
    const { leo } = await setup();
    vi.mocked(notifyModule.notify).mockRejectedValueOnce(new Error("boom"));
    const errorSpy = vi.spyOn(console, "log").mockImplementation(() => {});

    const failed = await runDueChecks(WED_1115, db);

    errorSpy.mockRestore();
    expect(failed.workspaces[0].error).toContain("boom");
    expect(await runsFor(WED)).toHaveLength(0);
    expect(await totalNotifications()).toBe(0);

    await runDueChecks(WED_1115, db);
    expect((await sent("plan_missing", WED)).map((n) => n.recipientId)).toEqual([leo.id]);
    expect(await runsFor(WED)).toHaveLength(1);
  });
});

describe("runDueChecks: projects of other workspaces", () => {
  test("each workspace uses its own timezone and due times", async () => {
    const { org, leo } = await setup();
    // A UTC workspace whose plan-due (10:30 UTC) has not passed at 05:45 UTC.
    const utc = await makeWorkspace(db, { orgId: org.id, slug: "utc-team", timezone: "UTC" });
    const ops = await makeProject(db, { orgId: org.id, workspaceId: utc.id, key: "OPS" });
    await makeMember(db, { orgId: org.id, projectId: ops.id, userId: leo.id, role: "lead", joinedAt: JOINED });

    const summary = await runDueChecks(WED_1115, db);

    const utcChecks = summary.workspaces.find((w) => w.slug === "utc-team")?.checks ?? [];
    expect(utcChecks.filter((c) => c.date === WED)).toEqual([]);
    const opsRuns = await db.select().from(checkRuns).where(eq(checkRuns.projectId, ops.id));
    expect(opsRuns.filter((r) => r.date === WED)).toHaveLength(0);
    expect((await db.select().from(projects)).length).toBe(2);
  });
});
