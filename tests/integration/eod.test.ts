import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { planEntries, workItemNotes, workItems } from "@/server/db/schema";
import { searchPlannableItems } from "@/server/queries/plannable";
import { submitEod } from "@/server/services/eod";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import {
  makeDayPlan,
  makeEntry,
  makeMember,
  makeOrg,
  makeProject,
  makeUser,
  makeWorkItem,
  makeWorkspace,
} from "../helpers/factories";

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, {
    orgId: org.id,
    slug: "web-team",
    timezone: "Asia/Kolkata",
    planDueTime: "10:30",
    eodDueTime: "19:00",
  });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const member = await makeUser(db, { orgId: org.id, name: "Member" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: member.id, role: "member" });
  return { org, ws, project, member, actor: await actorFor(db, member.id) };
}

/** A submitted `day_plans` row for `date` with one entry on `workItemId` — one qualifying day worked. */
async function submittedEntry(
  org: { id: string },
  project: { id: string },
  userId: string,
  workItemId: string,
  date: string,
) {
  const plan = await makeDayPlan(db, {
    orgId: org.id,
    userId,
    projectId: project.id,
    date,
    planSubmittedAt: new Date(`${date}T04:00:00Z`),
  });
  const entry = await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId, position: 0 });
  return { plan, entry };
}

/** A fresh over-estimate fixture (estimate 1, 2 days worked): one past submitted day plus today's (the one under test). */
async function setupOverEstimate() {
  const { org, project, member, actor } = await setup();
  const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: member.id, estimateDays: 1 });
  await submittedEntry(org, project, member.id, item.id, "2026-12-01");
  const { plan, entry } = await submittedEntry(org, project, member.id, item.id, "2026-12-02");
  return { org, project, member, actor, item, plan, entry };
}

async function entryRow(id: string) {
  const [row] = await db.select().from(planEntries).where(eq(planEntries.id, id));
  return row;
}

async function itemRow(id: string) {
  const [row] = await db.select().from(workItems).where(eq(workItems.id, id));
  return row;
}

describe("submitEod", () => {
  test("a plan that was never submitted gives VALIDATION and changes nothing (B2)", async () => {
    const { org, project, member, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: member.id, estimateDays: 5 });
    const plan = await makeDayPlan(db, { orgId: org.id, userId: member.id, projectId: project.id, date: "2026-12-02" });
    const entry = await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: item.id, position: 0 });

    await expect(
      submitEod(db, actor, {
        dayPlanId: plan.id,
        rows: [{ entryId: entry.id, status: "done" }],
        now: new Date("2026-12-02T12:00:00Z"),
      }),
    ).rejects.toMatchObject({ code: "VALIDATION", message: "Submit the plan before the EOD" });
    expect((await entryRow(entry.id)).status).toBe("planned");
    expect((await itemRow(item.id)).status).not.toBe("done");
  });

  test("partial with an empty note gives VALIDATION with fieldErrors on that row", async () => {
    const { org, project, member, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: member.id, estimateDays: 5 });
    const plan = await makeDayPlan(db, {
      orgId: org.id,
      userId: member.id,
      projectId: project.id,
      date: "2026-12-02",
      planSubmittedAt: new Date("2026-12-02T04:00:00Z"),
    });
    const entry = await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: item.id, position: 0 });

    await expect(
      submitEod(db, actor, {
        dayPlanId: plan.id,
        rows: [{ entryId: entry.id, status: "partial", note: "" }],
        now: new Date("2026-12-02T10:00:00Z"),
      }),
    ).rejects.toMatchObject({
      code: "VALIDATION",
      message: "A note is required",
      fieldErrors: { [entry.id]: ["A note is required"] },
    });
  });

  test("a missing row gives VALIDATION", async () => {
    const { org, project, member, actor } = await setup();
    const itemA = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: member.id, estimateDays: 5 });
    const itemB = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: member.id, estimateDays: 5 });
    const plan = await makeDayPlan(db, {
      orgId: org.id,
      userId: member.id,
      projectId: project.id,
      date: "2026-12-02",
      planSubmittedAt: new Date("2026-12-02T04:00:00Z"),
    });
    const entryA = await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: itemA.id, position: 0 });
    const entryB = await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: itemB.id, position: 1 });

    await expect(
      submitEod(db, actor, {
        dayPlanId: plan.id,
        rows: [{ entryId: entryA.id, status: "done" }],
        now: new Date("2026-12-02T10:00:00Z"),
      }),
    ).rejects.toMatchObject({
      code: "VALIDATION",
      message: "Every entry needs a status",
      fieldErrors: { [entryB.id]: ["Every entry needs a status"] },
    });
  });

  test("Done on an item already done keeps its first completed_at; on a cancelled item it completes it (D6)", async () => {
    const { org, project, member, actor } = await setup();
    const firstDone = new Date("2026-11-20T09:00:00Z");
    const doneItem = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: member.id,
      status: "done",
      completedAt: firstDone,
    });
    const cancelledItem = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: member.id, status: "cancelled" });
    const plan = await makeDayPlan(db, {
      orgId: org.id,
      userId: member.id,
      projectId: project.id,
      date: "2026-12-02",
      planSubmittedAt: new Date("2026-12-02T04:00:00Z"),
    });
    const e1 = await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: doneItem.id, position: 0 });
    const e2 = await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: cancelledItem.id, position: 1 });
    const now = new Date("2026-12-02T10:00:00Z");

    await submitEod(db, actor, {
      dayPlanId: plan.id,
      rows: [
        { entryId: e1.id, status: "done" },
        { entryId: e2.id, status: "done" },
      ],
      now,
    });

    const done2 = await itemRow(doneItem.id);
    expect(done2.status).toBe("done");
    expect(done2.completedAt).toEqual(firstDone);
    const cancelled2 = await itemRow(cancelledItem.id);
    expect(cancelled2.status).toBe("done");
    expect(cancelled2.completedAt).toEqual(now);
    expect((await entryRow(e1.id)).itemCompleted).toBe(true);
  });

  test("Done sets the item done, completed_at, and item_completed; searchPlannableItems no longer returns it", async () => {
    const { org, project, member, actor } = await setup();
    const item = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: member.id,
      title: "Fix login bug",
      estimateDays: 5,
    });
    const plan = await makeDayPlan(db, {
      orgId: org.id,
      userId: member.id,
      projectId: project.id,
      date: "2026-12-02",
      planSubmittedAt: new Date("2026-12-02T04:00:00Z"),
    });
    const entry = await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: item.id, position: 0 });

    await submitEod(db, actor, {
      dayPlanId: plan.id,
      rows: [{ entryId: entry.id, status: "done" }],
      now: new Date("2026-12-02T10:00:00Z"),
    });

    const item2 = await itemRow(item.id);
    expect(item2.status).toBe("done");
    expect(item2.completedAt).not.toBeNull();
    const entry2 = await entryRow(entry.id);
    expect(entry2.itemCompleted).toBe(true);

    const results = await searchPlannableItems(db, actor, { projectId: project.id, q: "Fix login", date: "2099-01-01" });
    expect(results).toHaveLength(0);
  });

  test.each(["partial", "not_done"] as const)("%s leaves the item open and item_completed false", async (status) => {
    const { org, project, member, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: member.id, estimateDays: 5 });
    const plan = await makeDayPlan(db, {
      orgId: org.id,
      userId: member.id,
      projectId: project.id,
      date: "2026-12-02",
      planSubmittedAt: new Date("2026-12-02T04:00:00Z"),
    });
    const entry = await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: item.id, position: 0 });
    const before = await itemRow(item.id);

    await submitEod(db, actor, {
      dayPlanId: plan.id,
      rows: [{ entryId: entry.id, status, note: "More to do tomorrow" }],
      now: new Date("2026-12-02T10:00:00Z"),
    });

    const item2 = await itemRow(item.id);
    expect(item2.status).toBe(before.status);
    expect(item2.completedAt).toBeNull();
    const entry2 = await entryRow(entry.id);
    expect(entry2.status).toBe(status);
    expect(entry2.itemCompleted).toBe(false);
  });

  describe("over-estimate overrun (estimate 1, 2 days worked)", () => {
    test("no overrunReason gives VALIDATION", async () => {
      const { actor, plan, entry } = await setupOverEstimate();

      await expect(
        submitEod(db, actor, {
          dayPlanId: plan.id,
          rows: [{ entryId: entry.id, status: "done" }],
          now: new Date("2026-12-02T10:00:00Z"),
        }),
      ).rejects.toMatchObject({
        code: "VALIDATION",
        message: "An overrun reason is required",
        fieldErrors: { [entry.id]: ["An overrun reason is required"] },
      });
    });

    test("overrunReason with newEstimateDays equal to days worked gives VALIDATION", async () => {
      const { actor, plan, entry } = await setupOverEstimate();

      await expect(
        submitEod(db, actor, {
          dayPlanId: plan.id,
          rows: [{ entryId: entry.id, status: "partial", note: "Half way", overrunReason: "Scope grew", newEstimateDays: 2 }],
          now: new Date("2026-12-02T10:00:00Z"),
        }),
      ).rejects.toMatchObject({
        code: "VALIDATION",
        message: "Must be more than days worked (2)",
        fieldErrors: { [entry.id]: ["Must be more than days worked (2)"] },
      });
    });

    test("overrunReason with newEstimateDays 3 succeeds and writes an overrun note 1 -> 3", async () => {
      const { item, actor, plan, entry } = await setupOverEstimate();

      const result = await submitEod(db, actor, {
        dayPlanId: plan.id,
        rows: [{ entryId: entry.id, status: "partial", note: "Half way", overrunReason: "Scope grew", newEstimateDays: 3 }],
        now: new Date("2026-12-02T10:00:00Z"),
      });

      expect(result.eodSubmittedAt).toBeTruthy();
      const entry2 = await entryRow(entry.id);
      expect(entry2.status).toBe("partial");

      const item2 = await itemRow(item.id);
      expect(item2.estimateDays).toBe(3);
      expect(item2.originalEstimateDays).toBe(1);

      const [note] = await db.select().from(workItemNotes).where(eq(workItemNotes.workItemId, item.id));
      expect(note).toMatchObject({ kind: "overrun", oldEstimateDays: 1, newEstimateDays: 3, body: "Scope grew" });
    });

    test("Done and a reason with no new estimate succeeds, with newEstimateDays null on the note", async () => {
      const { item, actor, plan, entry } = await setupOverEstimate();

      await submitEod(db, actor, {
        dayPlanId: plan.id,
        rows: [{ entryId: entry.id, status: "done", overrunReason: "Wrapped it up" }],
        now: new Date("2026-12-02T10:00:00Z"),
      });

      const item2 = await itemRow(item.id);
      expect(item2.status).toBe("done");
      expect(item2.completedAt).not.toBeNull();
      expect(item2.estimateDays).toBe(1); // unchanged: nothing to update it to
      const entry2 = await entryRow(entry.id);
      expect(entry2.itemCompleted).toBe(true);

      const [note] = await db.select().from(workItemNotes).where(eq(workItemNotes.workItemId, item.id));
      expect(note).toMatchObject({ kind: "overrun", oldEstimateDays: 1, newEstimateDays: null });
    });

    test("Done ignores a new estimate sent along with it: item closed, estimate unchanged, note has no new estimate", async () => {
      const { item, actor, plan, entry } = await setupOverEstimate();

      await submitEod(db, actor, {
        dayPlanId: plan.id,
        rows: [{ entryId: entry.id, status: "done", overrunReason: "Wrapped it up", newEstimateDays: 4 }],
        now: new Date("2026-12-02T10:00:00Z"),
      });

      const item2 = await itemRow(item.id);
      expect(item2.status).toBe("done");
      expect(item2.estimateDays).toBe(1);
      const [note] = await db.select().from(workItemNotes).where(eq(workItemNotes.workItemId, item.id));
      expect(note).toMatchObject({ kind: "overrun", oldEstimateDays: 1, newEstimateDays: null });
    });
  });

  test("an EOD submitted after EOD-due on a Saturday (not a working day) is not late", async () => {
    const { org, project, member, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: member.id, estimateDays: 5 });
    const plan = await makeDayPlan(db, {
      orgId: org.id,
      userId: member.id,
      projectId: project.id,
      date: "2026-12-05",
      planSubmittedAt: new Date("2026-12-05T08:00:00Z"),
    });
    const entry = await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: item.id, position: 0 });

    const submitted = await submitEod(db, actor, {
      dayPlanId: plan.id,
      rows: [{ entryId: entry.id, status: "done" }],
      now: new Date("2026-12-05T14:00:00Z"), // Saturday 19:30 IST, after the 19:00 eod-due
    });
    expect(submitted.lateEod).toBe(false);
    expect(submitted.eodSubmittedAt).toEqual(new Date("2026-12-05T14:00:00Z"));
  });

  test("late EOD on first submit; a second submit before the next plan-due is refused and changes nothing; one after it is locked", async () => {
    const { org, project, member, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: member.id, estimateDays: 5 });
    const plan = await makeDayPlan(db, {
      orgId: org.id,
      userId: member.id,
      projectId: project.id,
      date: "2026-12-02",
      planSubmittedAt: new Date("2026-12-02T04:00:00Z"),
    });
    const entry = await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: item.id, position: 0 });

    const first = await submitEod(db, actor, {
      dayPlanId: plan.id,
      rows: [{ entryId: entry.id, status: "done" }],
      now: new Date("2026-12-02T13:31:00Z"), // 19:01 IST, after the 19:00 eod-due
    });
    expect(first.lateEod).toBe(true);
    expect(first.eodSubmittedAt).toEqual(new Date("2026-12-02T13:31:00Z"));

    // Submitting is final (user's call, 2026-12-08).
    await expect(
      submitEod(db, actor, {
        dayPlanId: plan.id,
        rows: [{ entryId: entry.id, status: "partial", note: "Still finishing up" }],
        now: new Date("2026-12-03T04:00:00Z"), // before Thursday's 10:30 IST plan-due
      }),
    ).rejects.toMatchObject({ code: "VALIDATION", message: "This EOD is already submitted" });
    const entry2 = await entryRow(entry.id);
    expect(entry2.status).toBe("done");
    expect(entry2.eodNote).toBeNull();

    await expect(
      submitEod(db, actor, {
        dayPlanId: plan.id,
        rows: [{ entryId: entry.id, status: "done" }],
        now: new Date("2026-12-03T05:01:00Z"), // after Thursday's 10:30 IST plan-due
      }),
    ).rejects.toMatchObject({ code: "VALIDATION", message: "This day is locked" });
  });

  test("two submits racing for the same plan: one wins, the other is refused", async () => {
    const { org, project, member, actor } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: member.id, estimateDays: 5 });
    const { plan, entry } = await submittedEntry(org, project, member.id, item.id, "2026-12-02");
    const submit = (note: string) =>
      submitEod(db, actor, {
        dayPlanId: plan.id,
        rows: [{ entryId: entry.id, status: "partial", note }],
        now: new Date("2026-12-02T12:00:00Z"),
      });

    const results = await Promise.allSettled([submit("first"), submit("second")]);
    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    const [rejected] = results.filter((r) => r.status === "rejected");
    expect(rejected).toMatchObject({ reason: { code: "VALIDATION", message: "This EOD is already submitted" } });
  });
});
