import { and, asc, eq, inArray, isNull, ne } from "drizzle-orm";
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

const ALREADY_SUBMITTED = "This EOD is already submitted";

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
 * Every check `submitEod` makes before it writes, in its order: the shape, the plan is the actor's own,
 * the day isn't locked, the EOD isn't already sent, the plan was submitted, every entry has a row, the
 * notes, and the overrun reason and new estimate. Returns what the write needs.
 */
async function prepareEod(db: Db, actor: Actor, input: unknown) {
  const parsed = submitEodSchema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  const { dayPlanId, rows, now, viaAssistant = false } = parsed.data;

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
  if (dayPlan.eodSubmittedAt !== null) {
    throw new AppError("VALIDATION", ALREADY_SUBMITTED);
  }
  // An EOD reports on a submitted plan; a draft that was never sent has nothing to report on (B2).
  if (dayPlan.planSubmittedAt === null) {
    throw new AppError("VALIDATION", "Submit the plan before the EOD");
  }

  const entryRows = await db
    .select({ id: planEntries.id, workItemId: planEntries.workItemId })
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

  const workItemIds = entryRows.map((e) => e.workItemId);
  const itemRows = await db
    .select({ id: workItems.id, estimateDays: workItems.estimateDays })
    .from(workItems)
    .where(inArray(workItems.id, workItemIds));
  const itemByWorkItemId = new Map(itemRows.map((i) => [i.id, i]));
  const daysWorkedMap = await getDaysWorked(db, workItemIds);

  const overrunByEntryId = new Map<string, { estimateDays: number; daysWorked: number }>();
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
    if (row.status !== "done" && (row.newEstimateDays === undefined || row.newEstimateDays <= overrun.daysWorked)) {
      fieldError(row.entryId, `Must be more than days worked (${overrun.daysWorked})`);
    }
  }

  return { dayPlan, rows, now, viaAssistant, ws, holidaySet, entryByEntryId, overrunByEntryId };
}

/**
 * Runs every check `submitEod` would, without writing anything: the MCP `submit_eod` tool calls it
 * before asking the person to confirm, so a confirmed EOD can't then fail validation (`ISSUES.md` M4).
 */
export async function checkEod(db: Db, actor: Actor, input: unknown): Promise<void> {
  await prepareEod(db, actor, input);
}

/**
 * Submits one day plan's end-of-day update. Requires `dayPlan.own`. Submitting is final (user's
 * call, 2026-12-08): the EOD is then the day's record on the board and leaves `/today`, so a second
 * submit fails with `VALIDATION` "This EOD is already submitted". `VALIDATION` "This day is locked"
 * once the next working day's plan-due has passed. Every row of `rows` must match one of the plan's
 * actual `plan_entries` (missing -> "Every entry needs a status", unexpected -> "Invalid entry", both
 * keyed by `entryId`); `partial`/`not_done` needs a `note`. Status `done` means the work item itself
 * is finished (user's call, 2026-12-09: the EOD form has no separate "Work item complete" toggle any
 * more): it sets the item `done`/`completed_at` and the entry's `item_completed`; `partial` and
 * `not_done` leave the item open. An over-estimate item needs an `overrunReason`, and, unless the
 * status is `done`, a `newEstimateDays` greater than days worked.
 *
 * `VALIDATION` "Submit the plan before the EOD" for a plan that was never submitted.
 *
 * Order: shape parse, load + own-check, lock check, already-submitted check, plan-submitted check, entry-coverage check,
 * note check, overrun check, then one transaction that writes every entry, sets completed items
 * done, writes the overrun note/re-estimate and `eod_submitted_at`/`late_eod`.
 */
export async function submitEod(db: Db, actor: Actor, input: unknown) {
  const { dayPlan, rows, now, viaAssistant, ws, holidaySet, entryByEntryId, overrunByEntryId } = await prepareEod(db, actor, input);
  const dayPlanId = dayPlan.id;

  return db.transaction(async (tx) => {
    for (const row of rows) {
      const entry = entryByEntryId.get(row.entryId);
      if (!entry) continue; // Already rejected above; narrows the type for TS only.
      const completes = row.status === "done";

      await tx
        .update(planEntries)
        .set({ status: row.status, eodNote: row.note ?? null, itemCompleted: completes, updatedAt: now })
        .where(eq(planEntries.id, row.entryId));

      if (completes) {
        // D6 (user's call, 2026-12-10): an item already done keeps its first completed_at, so the
        // 30-day summary doesn't move it; a cancelled one becomes done, as the member did the work.
        await tx
          .update(workItems)
          .set({ status: "done", completedAt: now, updatedAt: now })
          .where(and(eq(workItems.id, entry.workItemId), ne(workItems.status, "done")));
      }

      const overrun = overrunByEntryId.get(row.entryId);
      if (overrun) {
        await tx.insert(workItemNotes).values({
          orgId: actor.orgId,
          workItemId: entry.workItemId,
          authorId: actor.userId,
          kind: "overrun",
          body: row.overrunReason ?? "",
          oldEstimateDays: overrun.estimateDays,
          // A finished item has nothing left to estimate, so a new estimate sent along with `done`
          // is ignored; otherwise the check above guarantees one is present.
          newEstimateDays: completes ? null : (row.newEstimateDays ?? null),
        });

        if (!completes && row.newEstimateDays !== undefined) {
          await tx
            .update(workItems)
            .set({ estimateDays: row.newEstimateDays, updatedAt: now })
            .where(eq(workItems.id, entry.workItemId));
        }
      }
    }

    // `eod_submitted_at IS NULL` guards a second submit racing this one: the loser updates no row
    // and its whole transaction rolls back.
    const [row] = await tx
      .update(dayPlans)
      .set({
        eodSubmittedAt: now,
        lateEod: isWorkingDay(ws, dayPlan.date, holidaySet) && isPastDue(ws, "eod", now, dayPlan.date),
        eodByAssistant: viaAssistant,
        updatedAt: now,
      })
      .where(and(eq(dayPlans.id, dayPlanId), isNull(dayPlans.eodSubmittedAt)))
      .returning();
    if (!row) throw new AppError("VALIDATION", ALREADY_SUBMITTED);
    return row;
  });
}
