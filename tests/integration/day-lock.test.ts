import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { planEntries } from "@/server/db/schema";
import { getDaysWorked, getWorkItemDetail } from "@/server/queries/work-items";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeDayPlan, makeEntry, makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

afterAll(async () => {
  await db.$client.end();
});

describe("day lock on read", () => {
  beforeEach(async () => {
    await resetDb();
  });

  test("a planned entry read after its lock shows not_done and 'no EOD'; the row and days-worked are unchanged", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, {
      orgId: org.id,
      workingDays: [1, 2, 3, 4, 5],
      planDueTime: "10:30",
      timezone: "Asia/Kolkata",
    });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id });
    const reporter = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: reporter.id, role: "member" });
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, number: 1 });

    // Friday 2026-12-04, plan submitted (so it counts toward days worked), one entry left `planned`.
    const plan = await makeDayPlan(db, {
      orgId: org.id,
      userId: reporter.id,
      projectId: project.id,
      date: "2026-12-04",
      planSubmittedAt: new Date(),
    });
    await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId: item.id, position: 0 });

    const actor = await actorFor(db, reporter.id);
    // Monday 2026-12-07T05:01Z = 10:31 IST, one minute past Monday's 10:30 plan-due (no holiday in between).
    const detail = await getWorkItemDetail(db, actor, ws.slug, project.key, item.number, new Date("2026-12-07T05:01:00Z"));

    const fridayRow = detail.dailyLog.find((row) => row.date === "2026-12-04");
    expect(fridayRow?.eodStatus).toBe("not_done");
    expect(fridayRow?.eodNote).toBe("no EOD");

    // The lock is read-time only — the underlying row is never rewritten.
    const [rawEntry] = await db.select().from(planEntries).where(eq(planEntries.dayPlanId, plan.id));
    expect(rawEntry.status).toBe("planned");

    // getDaysWorked only checks plan_submitted_at, which this lock logic never touches.
    const daysWorked = await getDaysWorked(db, [item.id]);
    expect(daysWorked.get(item.id)).toBe(1);
  });
});
