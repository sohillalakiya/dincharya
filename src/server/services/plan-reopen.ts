import { and, count, eq, inArray, isNotNull, isNull } from "drizzle-orm";
import type { createDb } from "@/server/db";
import { dayPlans, planEntries, projects, workspaces } from "@/server/db/schema";
import { localDate } from "@/server/time";

type Db = ReturnType<typeof createDb>;
/** A database handle or an open transaction: both have the query builders used here. */
type Tx = Pick<Db, "select" | "update">;

/**
 * Puts back to "not submitted" any of the given day plans that is for today (in its workspace's
 * timezone), submitted, not "no work", has no EOD update yet, and now has no entries left. Submitting
 * needs at least one entry (`submitPlan`), so a plan emptied afterwards (by Remove, or by deleting
 * its last work item) must not keep showing as submitted on Today and the board. Clears `late_plan`
 * too: submitting again works it out afresh. A past day's plan is history and is left alone.
 *
 * Call it after the entries are gone, in the same transaction. Returns the ids it reopened.
 */
export async function reopenEmptiedPlans(tx: Tx, dayPlanIds: string[], now: Date): Promise<string[]> {
  if (dayPlanIds.length === 0) return [];

  const candidates = await tx
    .select({
      id: dayPlans.id,
      date: dayPlans.date,
      timezone: workspaces.timezone,
      workingDays: workspaces.workingDays,
      planDueTime: workspaces.planDueTime,
      eodDueTime: workspaces.eodDueTime,
    })
    .from(dayPlans)
    .innerJoin(projects, eq(dayPlans.projectId, projects.id))
    .innerJoin(workspaces, eq(projects.workspaceId, workspaces.id))
    .where(
      and(
        inArray(dayPlans.id, [...new Set(dayPlanIds)]),
        isNotNull(dayPlans.planSubmittedAt),
        isNull(dayPlans.eodSubmittedAt),
        eq(dayPlans.noWork, false),
      ),
    );
  const today = candidates.filter((p) => p.date === localDate(p, now)).map((p) => p.id);
  if (today.length === 0) return [];

  const withEntries = await tx
    .select({ dayPlanId: planEntries.dayPlanId, n: count() })
    .from(planEntries)
    .where(inArray(planEntries.dayPlanId, today))
    .groupBy(planEntries.dayPlanId);
  const nonEmpty = new Set(withEntries.filter((r) => r.n > 0).map((r) => r.dayPlanId));
  const emptied = today.filter((id) => !nonEmpty.has(id));
  if (emptied.length === 0) return [];

  await tx
    .update(dayPlans)
    .set({ planSubmittedAt: null, latePlan: false, planByAssistant: false, updatedAt: new Date() })
    .where(inArray(dayPlans.id, emptied));
  return emptied;
}
