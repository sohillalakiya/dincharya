import { and, asc, eq, inArray } from "drizzle-orm";
import { isOverEstimate } from "@/lib/estimate";
import { submitEodSchema } from "@/lib/validation/eod";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { dayPlans, holidays, planEntries, projects, workItemNotes, workItems, workspaces } from "@/server/db/schema";
import { getDaysWorked } from "@/server/queries/work-items";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";
import { isLocked, isPastDue, isWorkingDay, type WsClock } from "@/server/time";

type Db = ReturnType<typeof createDb>;

/** Throws a `VALIDATION` `AppError` keyed by `entryId` — every business-rule rejection in this file uses this one shape (R1: "one entry, one message", stop at the first violation found). */
function fieldError(entryId: string, message: string): never {
  throw new AppError("VALIDATION", message, { [entryId]: [message] });
}

/**
 * Loads the day plan's project -> workspace (as a `WsClock`), scoped to the actor's org — same
 * pattern as `day-plans.ts`'s `loadProjectForActor` — plus that workspace's holidays, built into a
 * `Set<string>` the same way `today.ts`'s per-workspace loop does.
 */
async function loadWorkspaceAndHolidays(
  db: Db,
  actor: Actor,
  projectId: string,
): Promise<{ ws: WsClock; holidays: Set<string> }> {
  const [project] = await db
    .select({ ws: workspaces })
    .from(projects)
    .innerJoin(workspaces, eq(projects.workspaceId, workspaces.id))
    .where(and(eq(projects.id, projectId), eq(projects.orgId, actor.orgId)));
  if (!project) throw new AppError("NOT_FOUND", "Not found");

  const holidayRows = await db.select().from(holidays).where(eq(holidays.workspaceId, project.ws.id));
  return { ws: project.ws, holidays: new Set(holidayRows.map((h) => h.date)) };
}

/**
 * Submits (first time) or edits (later times) one day plan's end-of-day update. Requires
 * `dayPlan.own`. `VALIDATION` "This day is locked" once the next working day's plan-due has passed
 * (blocks first submit and edits equally). Every row of `rows` must match one of the plan's actual
 * `plan_entries` (missing -> "Every entry needs a status", unexpected -> "Invalid entry", both
 * keyed by `entryId`); `partial`/`not_done` needs a `note`. On the first submit of an over-estimate
 * item, an `overrunReason` is required, and a `newEstimateDays` greater than days worked unless
 * `itemComplete` — an edit never asks for either again, even if the item is still over estimate
 * (sprint doc's Review focus, "agent's call").
 *
 * Follows R5 in the sprint's common-context exactly, in the order given there: shape parse, load +
 * own-check, lock check, entry-coverage check, note check, overrun check, then one transaction that
 * writes every entry, flips the work item done/reopened as needed, and — first submit only — the
 * overrun note/re-estimate and `eod_submitted_at`/`late_eod`.
 */
export async function submitEod(db: Db, actor: Actor, input: unknown) {
  const parsed = submitEodSchema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  const { dayPlanId, rows, now } = parsed.data;

  const [dayPlan] = await db
    .select()
    .from(dayPlans)
    .where(and(eq(dayPlans.id, dayPlanId), eq(dayPlans.orgId, actor.orgId)));
  if (!dayPlan) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "dayPlan.own", { type: "dayPlan", userId: dayPlan.userId });

  const { ws, holidays: holidaySet } = await loadWorkspaceAndHolidays(db, actor, dayPlan.projectId);
  if (isLocked(ws, dayPlan.date, holidaySet, now)) {
    throw new AppError("VALIDATION", "This day is locked");
  }

  const entryRows = await db
    .select({ id: planEntries.id, workItemId: planEntries.workItemId, itemCompleted: planEntries.itemCompleted })
    .from(planEntries)
    .where(eq(planEntries.dayPlanId, dayPlanId))
    .orderBy(asc(planEntries.position));

  const rowByEntryId = new Map(rows.map((r) => [r.entryId, r]));
  const entryByEntryId = new Map(entryRows.map((e) => [e.id, e]));

  for (const entry of entryRows) {
    if (!rowByEntryId.has(entry.id)) fieldError(entry.id, "Every entry needs a status");
  }
  for (const row of rows) {
    // Not expected to be exercised by this task's own tests, but keeps the DB the source of truth
    // rather than trusting client-supplied rows blindly.
    if (!entryByEntryId.has(row.entryId)) fieldError(row.entryId, "Invalid entry");
  }
  for (const row of rows) {
    if ((row.status === "partial" || row.status === "not_done") && !row.note) {
      fieldError(row.entryId, "A note is required");
    }
  }

  const isFirstSubmit = dayPlan.eodSubmittedAt === null;

  const workItemIds = entryRows.map((e) => e.workItemId);
  const itemRows = await db
    .select({ id: workItems.id, estimateDays: workItems.estimateDays })
    .from(workItems)
    .where(inArray(workItems.id, workItemIds));
  const itemByWorkItemId = new Map(itemRows.map((i) => [i.id, i]));
  const daysWorkedMap = await getDaysWorked(db, workItemIds);

  // Only the first submit of an over-estimate item needs the overrun fields — an edit never asks
  // for them again (today's own plan was already submitted this morning, so getDaysWorked already
  // counts it).
  const overrunByEntryId = new Map<string, { estimateDays: number; daysWorked: number }>();
  if (isFirstSubmit) {
    for (const entry of entryRows) {
      const item = itemByWorkItemId.get(entry.workItemId);
      if (!item) continue;
      const daysWorked = daysWorkedMap.get(entry.workItemId) ?? 0;
      if (isOverEstimate(daysWorked, item.estimateDays)) {
        overrunByEntryId.set(entry.id, { estimateDays: item.estimateDays, daysWorked });
      }
    }

    for (const row of rows) {
      const overrun = overrunByEntryId.get(row.entryId);
      if (!overrun) continue;
      if (!row.overrunReason) fieldError(row.entryId, "An overrun reason is required");
      if (!row.itemComplete && (row.newEstimateDays === undefined || row.newEstimateDays <= overrun.daysWorked)) {
        fieldError(row.entryId, `Must be more than days worked (${overrun.daysWorked})`);
      }
    }
  }

  return db.transaction(async (tx) => {
    for (const row of rows) {
      const entry = entryByEntryId.get(row.entryId);
      if (!entry) continue; // Already rejected above; narrows the type for TS only.

      await tx
        .update(planEntries)
        .set({ status: row.status, eodNote: row.note ?? null, itemCompleted: !!row.itemComplete, updatedAt: now })
        .where(eq(planEntries.id, row.entryId));

      if (row.itemComplete) {
        await tx
          .update(workItems)
          .set({ status: "done", completedAt: now, updatedAt: now })
          .where(eq(workItems.id, entry.workItemId));
      } else if (entry.itemCompleted) {
        // Only reachable on an edit (a first submit's previous `itemCompleted` is always false):
        // turning "Work item complete" off reopens the item (sprint doc's Review focus, "agent's call").
        await tx
          .update(workItems)
          .set({ status: "in_progress", completedAt: null, updatedAt: now })
          .where(eq(workItems.id, entry.workItemId));
      }

      const overrun = overrunByEntryId.get(row.entryId);
      if (isFirstSubmit && overrun) {
        await tx.insert(workItemNotes).values({
          orgId: actor.orgId,
          workItemId: entry.workItemId,
          authorId: actor.userId,
          kind: "overrun",
          body: row.overrunReason ?? "",
          oldEstimateDays: overrun.estimateDays,
          // Always just `newEstimateDays ?? null`: when `!itemComplete` the business check above
          // already guarantees `newEstimateDays` is present, so the `itemComplete`/non-`itemComplete`
          // branches in R5's wording reduce to the same expression.
          newEstimateDays: row.newEstimateDays ?? null,
        });

        if (row.newEstimateDays !== undefined) {
          await tx
            .update(workItems)
            .set({ estimateDays: row.newEstimateDays, updatedAt: now })
            .where(eq(workItems.id, entry.workItemId));
        }
      }
    }

    if (isFirstSubmit) {
      const [row] = await tx
        .update(dayPlans)
        .set({ eodSubmittedAt: now, lateEod: isWorkingDay(ws, dayPlan.date, holidaySet) && isPastDue(ws, "eod", now, dayPlan.date), updatedAt: now })
        .where(eq(dayPlans.id, dayPlanId))
        .returning();
      return row;
    }

    // An edit does not touch `eodSubmittedAt`/`lateEod` at all.
    const [row] = await tx.select().from(dayPlans).where(eq(dayPlans.id, dayPlanId));
    return row;
  });
}
