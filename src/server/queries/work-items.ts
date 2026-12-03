import { and, countDistinct, eq, inArray, isNotNull } from "drizzle-orm";
import type { createDb } from "@/server/db";
import { dayPlans, planEntries } from "@/server/db/schema";

type Db = ReturnType<typeof createDb>;

/**
 * Days worked per work item: `COUNT(DISTINCT day_plans.date)` across submitted plans only
 * (`plan_submitted_at` set). The returned map has an entry for every id in `workItemIds`, 0 for
 * ids with no qualifying entries.
 */
export async function getDaysWorked(db: Db, workItemIds: string[]): Promise<Map<string, number>> {
  const result = new Map<string, number>(workItemIds.map((id) => [id, 0]));
  if (workItemIds.length === 0) return result;

  const rows = await db
    .select({ workItemId: planEntries.workItemId, days: countDistinct(dayPlans.date) })
    .from(planEntries)
    .innerJoin(dayPlans, eq(planEntries.dayPlanId, dayPlans.id))
    .where(and(inArray(planEntries.workItemId, workItemIds), isNotNull(dayPlans.planSubmittedAt)))
    .groupBy(planEntries.workItemId);

  for (const row of rows) {
    result.set(row.workItemId, Number(row.days));
  }
  return result;
}
