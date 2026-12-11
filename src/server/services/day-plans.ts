import { and, count, desc, eq, isNull } from "drizzle-orm";
import {
  addEntrySchema,
  createAndPlanWorkItemSchema,
  markNoWorkSchema,
  removeEntrySchema,
  reorderEntriesSchema,
  setEntryDoneSchema,
  setTodayNoteSchema,
  submitPlanSchema,
  undoNoWorkSchema,
} from "@/lib/validation/day-plans";
import { loadHolidaySet } from "@/lib/day-lock";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { dayPlans, planEntries, projects, workItemTags, workItems, workspaces } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";
import { isLocked, isPastDue, isWorkingDay, localDate, type WsClock } from "@/server/time";
import { shareWorkItems, visibleWorkItem } from "@/server/work-item-visibility";
import { reopenEmptiedPlans } from "./plan-reopen";
import { createWorkItem } from "./work-items";

type Db = ReturnType<typeof createDb>;

/** True for the Postgres unique-violation raised by a unique index (same pattern as `workspaces.ts`/`tags.ts`). */
function isUniqueViolation(error: unknown): boolean {
  return (error as { cause?: { code?: string } })?.cause?.code === "23505";
}

async function findDayPlan(db: Db, userId: string, projectId: string, date: string) {
  const [row] = await db
    .select()
    .from(dayPlans)
    .where(and(eq(dayPlans.userId, userId), eq(dayPlans.projectId, projectId), eq(dayPlans.date, date)));
  return row ?? null;
}

/**
 * Loads `projectId`'s workspace (as a `WsClock`), scoped to the actor's org — same masking pattern
 * as `loadDayPlanForActor`/`loadEntryForActor` (`NOT_FOUND` if missing or outside the org). This is
 * the only project-access check `addEntry` makes for `projectId`; `submitPlan`/`markNoWork`/
 * `undoNoWork` reuse it rather than inventing a membership check of their own.
 */
async function loadProjectForActor(db: Db, actor: Actor, projectId: string) {
  const [project] = await db
    .select({ id: projects.id, workspaceId: projects.workspaceId, ws: workspaces })
    .from(projects)
    .innerJoin(workspaces, eq(projects.workspaceId, workspaces.id))
    .where(and(eq(projects.id, projectId), eq(projects.orgId, actor.orgId)));
  if (!project) throw new AppError("NOT_FOUND", "Not found");
  return project;
}

/**
 * Finds today's (`date`'s) `day_plans` row for `(actor.userId, projectId)`, creating it if this is
 * the first time anything has touched that day's plan — racing concurrent creators on the row's own
 * unique index, same as `addEntry`'s original inline version of this. Used by `addEntry`,
 * `submitPlan` and `markNoWork` so that calling any of the three first behaves the same way.
 */
async function findOrCreateDayPlan(db: Db, actor: Actor, projectId: string, date: string) {
  let dayPlan = await findDayPlan(db, actor.userId, projectId, date);
  if (!dayPlan) {
    try {
      const [inserted] = await db
        .insert(dayPlans)
        .values({ orgId: actor.orgId, userId: actor.userId, projectId, date })
        .returning();
      dayPlan = inserted;
    } catch (error) {
      if (!isUniqueViolation(error)) throw error;
      // Lost the race to create the day_plans row (two concurrent first-touches-of-the-day) —
      // the winner's row is there now.
      dayPlan = await findDayPlan(db, actor.userId, projectId, date);
      if (!dayPlan) throw error;
    }
  }
  return dayPlan;
}

/** `NOT_FOUND` if the day plan is missing or outside the actor's org — same masking pattern as `loadWorkItemForActor`. */
async function loadDayPlanForActor(db: Db, actor: Actor, dayPlanId: string) {
  const [row] = await db
    .select()
    .from(dayPlans)
    .where(and(eq(dayPlans.id, dayPlanId), eq(dayPlans.orgId, actor.orgId)));
  if (!row) throw new AppError("NOT_FOUND", "Not found");
  return row;
}

/**
 * Loads a plan entry joined to its day plan's owner and close state — enough to build the
 * `{type:"dayPlan",...}` authz resource and check `eodSubmittedAt` without a second query.
 * `NOT_FOUND` if missing or outside the actor's org.
 */
async function loadEntryForActor(db: Db, actor: Actor, entryId: string) {
  const [row] = await db
    .select({
      id: planEntries.id,
      dayPlanId: planEntries.dayPlanId,
      workItemId: planEntries.workItemId,
      dayPlanUserId: dayPlans.userId,
      dayPlanProjectId: dayPlans.projectId,
      dayPlanDate: dayPlans.date,
      eodSubmittedAt: dayPlans.eodSubmittedAt,
    })
    .from(planEntries)
    .innerJoin(dayPlans, eq(planEntries.dayPlanId, dayPlans.id))
    .where(and(eq(planEntries.id, entryId), eq(planEntries.orgId, actor.orgId)));
  if (!row) throw new AppError("NOT_FOUND", "Not found");
  return row;
}

/**
 * `VALIDATION` "This day is locked" once the next working day's plan-due has passed for `date` in
 * `projectId`'s workspace — the same check and message as `submitEod`. Past days are read-only, so
 * every edit to an existing plan's entries goes through this, not only the ones Today offers (B9).
 */
async function assertDayOpen(db: Db, actor: Actor, projectId: string, date: string, now: Date) {
  const project = await loadProjectForActor(db, actor, projectId);
  const holidaySet = await loadHolidaySet(db, project.workspaceId);
  if (isLocked(project.ws, date, holidaySet, now)) throw new AppError("VALIDATION", "This day is locked");
}

/**
 * Adds a work item to the actor's day plan for `projectId`'s workspace's local date, finding or
 * creating that `day_plans` row as needed (racing concurrent creators on the row's own unique
 * index, same as the `plan_entries` race below). Rejects `VALIDATION` when the item is in another
 * project, assigned to someone else, not plannable (`done`, `cancelled`, deleted), already in
 * today's plan, or the plan is closed (R: "What can be planned" / "Edit windows").
 *
 * An unassigned item is assigned to the actor; a first-time (`open`) item moves to `in_progress`
 * (R: "Planning an unassigned item assigns it to the member", "The first time an item is planned,
 * its status moves from open to in_progress").
 */
export async function addEntry(db: Db, actor: Actor, input: unknown) {
  const parsed = addEntrySchema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  const { projectId, workItemId, todayNote, now } = parsed.data;

  const project = await loadProjectForActor(db, actor, projectId);

  const [item] = await db
    .select({
      id: workItems.id,
      projectId: workItems.projectId,
      assigneeId: workItems.assigneeId,
      status: workItems.status,
      deletedAt: workItems.deletedAt,
    })
    .from(workItems)
    .where(and(eq(workItems.id, workItemId), eq(workItems.orgId, actor.orgId), visibleWorkItem(actor)));
  if (!item || item.deletedAt) throw new AppError("VALIDATION", "This item can't be planned");
  if (item.projectId !== projectId) throw new AppError("VALIDATION", "This item belongs to a different project");
  if (item.assigneeId && item.assigneeId !== actor.userId) {
    throw new AppError("VALIDATION", "This item is assigned to someone else");
  }
  if (item.status === "done" || item.status === "cancelled") {
    throw new AppError("VALIDATION", "This item can't be planned");
  }

  const clock: WsClock = project.ws;
  const date = localDate(clock, now);

  const dayPlan = await findOrCreateDayPlan(db, actor, projectId, date);
  if (dayPlan.eodSubmittedAt) throw new AppError("VALIDATION", "The plan is closed");

  const dayPlanId = dayPlan.id;
  return db.transaction(async (tx) => {
    if (!item.assigneeId || item.status === "open") {
      await tx
        .update(workItems)
        .set({
          ...(item.assigneeId ? {} : { assigneeId: actor.userId }),
          ...(item.status === "open" ? { status: "in_progress" } : {}),
          updatedAt: new Date(),
        })
        .where(eq(workItems.id, workItemId));
    }
    // Planning an item offered on "Assigned to you" answers the offer (F1).
    if (item.assigneeId === actor.userId) {
      await tx
        .update(workItems)
        .set({ assigneeAckAt: now })
        .where(and(eq(workItems.id, workItemId), isNull(workItems.assigneeAckAt)));
    }

    const [last] = await tx
      .select({ position: planEntries.position })
      .from(planEntries)
      .where(eq(planEntries.dayPlanId, dayPlanId))
      .orderBy(desc(planEntries.position))
      .limit(1);
    const position = last ? last.position + 1 : 0;

    try {
      const [entry] = await tx
        .insert(planEntries)
        .values({ orgId: actor.orgId, dayPlanId, workItemId, todayNote: todayNote ?? null, position })
        .returning();
      // Added to a plan that is already submitted ("Add & submit"): the lead sees it now.
      if (dayPlan.planSubmittedAt) await shareWorkItems(tx, [workItemId], now);
      return entry;
    } catch (error) {
      if (isUniqueViolation(error)) throw new AppError("VALIDATION", "This item is already in today's plan");
      throw error;
    }
  });
}

/**
 * Creates a work item and plans it into the actor's day plan for `projectId`'s workspace's local
 * date, in one call (sprint doc Task 5.5's "+ New work item" pop-up). Always calls `createWorkItem`
 * with `source: "today"`, so the item is forced-assigned to the actor and starts `open` regardless
 * of input (see `createWorkItem`'s doc comment) — `createAndPlanWorkItemSchema` has no `assigneeId`
 * field at all, and no `todayNote` field (the pop-up doesn't have one).
 *
 * (agent's call) Atomicity: `createWorkItem` runs its own `db.transaction(...)`, and part of
 * `addEntry` does too. `Tx` (see the type comment in `notify.ts`) supports the same query builders as
 * `Db` but not a nested `.transaction()`, so `createWorkItem` can't just be called with this
 * function's own `tx` and get a real nested transaction — there's no outer transaction wrapping both
 * calls here. That's fine for the one case that actually matters: a *validation* error on the item's
 * own fields (bad `type`/`title`/`description`/`estimateDays`, or a bad assignee/membership check)
 * is caught by `createWorkItem`'s own zod parsing and checks before any insert runs, so it creates
 * nothing no matter how the two calls are sequenced. The narrower real risk is `addEntry` throwing
 * *after* `createWorkItem`'s insert already committed. A freshly created `source: "today"` item can't
 * trigger most of `addEntry`'s other rejections (wrong project, assigned to someone else, already
 * planned, `done`/`cancelled`/deleted) since it was just created with none of those states — the one
 * rejection it can still hit is "the plan is closed" (`eodSubmittedAt` already set on today's plan).
 * That's rare but real, and left alone it would orphan a work item nobody asked for and nobody else
 * has ever seen or referenced. So on that failure this does a real (non-soft) delete of the
 * just-created row before rethrowing: a true `DELETE`, not `deleteWorkItem`'s soft-delete, which is
 * safe only because nothing else can have touched, referenced, or soft-state-changed a row created
 * microseconds earlier inside this same call.
 */
export async function createAndPlanWorkItem(db: Db, actor: Actor, input: unknown) {
  const parsed = createAndPlanWorkItemSchema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  const { projectId, now, ...fields } = parsed.data;

  const item = await createWorkItem(db, actor, { ...fields, projectId, source: "today" });

  try {
    const entry = await addEntry(db, actor, { projectId, workItemId: item.id, now });
    return { item, entry };
  } catch (error) {
    // Its tags first: `work_item_tags` refers to the item and has no cascade.
    await db.delete(workItemTags).where(eq(workItemTags.workItemId, item.id));
    await db.delete(workItems).where(eq(workItems.id, item.id));
    throw error;
  }
}

/**
 * Removes an entry from the plan. Requires `dayPlan.own`; `VALIDATION` "The plan is closed" once
 * `eodSubmittedAt` is set. Removing the last entry of today's submitted plan puts the plan back to
 * "not submitted" (`reopenEmptiedPlans`), since a submitted plan needs at least one entry.
 */
export async function removeEntry(db: Db, actor: Actor, input: unknown) {
  const parsed = removeEntrySchema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  const { entryId, now } = parsed.data;

  const entry = await loadEntryForActor(db, actor, entryId);
  assertCan(actor, "dayPlan.own", { type: "dayPlan", userId: entry.dayPlanUserId });
  if (entry.eodSubmittedAt) throw new AppError("VALIDATION", "The plan is closed");
  await assertDayOpen(db, actor, entry.dayPlanProjectId, entry.dayPlanDate, now);

  await db.transaction(async (tx) => {
    await tx.delete(planEntries).where(eq(planEntries.id, entryId));
    await reopenEmptiedPlans(tx, [entry.dayPlanId], now);
  });
  return { id: entryId };
}

/**
 * Reorders the entries of one day plan to `0..n-1` following `entryIds`'s order. Requires
 * `dayPlan.own`. Blocked once the plan is closed — screens.md: "Entries can be added, removed and
 * reordered until the EOD update is submitted."
 */
export async function reorderEntries(db: Db, actor: Actor, input: unknown) {
  const parsed = reorderEntriesSchema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  const { dayPlanId, entryIds, now } = parsed.data;

  const dayPlan = await loadDayPlanForActor(db, actor, dayPlanId);
  assertCan(actor, "dayPlan.own", { type: "dayPlan", userId: dayPlan.userId });
  if (dayPlan.eodSubmittedAt) throw new AppError("VALIDATION", "The plan is closed");
  await assertDayOpen(db, actor, dayPlan.projectId, dayPlan.date, now);

  await db.transaction(async (tx) => {
    for (const [position, entryId] of entryIds.entries()) {
      await tx
        .update(planEntries)
        .set({ position, updatedAt: new Date() })
        .where(and(eq(planEntries.id, entryId), eq(planEntries.dayPlanId, dayPlanId)));
    }
  });
}

/**
 * Sets an entry's `today_note`. Requires `dayPlan.own` (via the entry's day plan). Blocked once the
 * plan is closed, same edit window as add/remove/reorder (functionality.md "Edit windows": "The plan
 * can be edited until the EOD update is submitted").
 */
export async function setTodayNote(db: Db, actor: Actor, input: unknown) {
  const parsed = setTodayNoteSchema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  const { entryId, todayNote, now } = parsed.data;

  const entry = await loadEntryForActor(db, actor, entryId);
  assertCan(actor, "dayPlan.own", { type: "dayPlan", userId: entry.dayPlanUserId });
  if (entry.eodSubmittedAt) throw new AppError("VALIDATION", "The plan is closed");
  await assertDayOpen(db, actor, entry.dayPlanProjectId, entry.dayPlanDate, now);

  const [row] = await db
    .update(planEntries)
    .set({ todayNote, updatedAt: new Date() })
    .where(eq(planEntries.id, entryId))
    .returning();
  return row;
}

/**
 * Toggles today's status toggle (screens.md "Today's entries (during the day)"): `done: true` sets
 * `plan_entries.status` to `"done"`, `done: false` back to `"planned"`. This is the daytime toggle,
 * not the EOD form (`eod.status`/`eod.note`/overrun are Sprint 6, out of scope here). Requires
 * `dayPlan.own`.
 *
 * (agent's call) The spec doesn't say whether this toggle is blocked once the plan is closed. Made
 * consistent with every other plan-entry edit (add/remove/reorder/today's-note), which functionality.md's
 * "Edit windows" blocks once `eod_submitted_at` is set — no screen note carves out an exception for the
 * toggle, so it's blocked the same way.
 */
export async function setEntryDone(db: Db, actor: Actor, input: unknown) {
  const parsed = setEntryDoneSchema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  const { entryId, done, now } = parsed.data;

  const entry = await loadEntryForActor(db, actor, entryId);
  assertCan(actor, "dayPlan.own", { type: "dayPlan", userId: entry.dayPlanUserId });
  if (entry.eodSubmittedAt) throw new AppError("VALIDATION", "The plan is closed");
  await assertDayOpen(db, actor, entry.dayPlanProjectId, entry.dayPlanDate, now);

  const [row] = await db
    .update(planEntries)
    .set({ status: done ? "done" : "planned", updatedAt: new Date() })
    .where(eq(planEntries.id, entryId))
    .returning();
  return row;
}

/**
 * Submits today's plan for `projectId`: sets `plan_submitted_at = now` and `late_plan =
 * isPastDue(ws, "plan", now)` (functionality.md "Daily flow": "the member picks work items... and
 * submits the plan, which sets plan_submitted_at. A plan submitted after plan-due sets late_plan =
 * true"). `VALIDATION` "Pick at least one work item, or mark no work today" for an empty plan
 * (zero `plan_entries` rows) — sprint doc's "Review focus" (agent's call on the exact message).
 *
 * (agent's call) The day_plans row may not exist yet (submitPlan called before any addEntry ever
 * ran). Simplest consistent behavior: find-or-create it the same way addEntry does, then apply the
 * same empty-plan check — so submitPlan-first and addEntry-first behave the same way.
 *
 * No membership check beyond `loadProjectForActor`'s org scoping, and no `dayPlan.own` check: the
 * plan is found/created keyed on `actor.userId`, so it's inherently the actor's own, same as `addEntry`.
 *
 * Also shares every item in the plan (`shareWorkItems`): an item created from Today is private to
 * its creator until it is in a submitted plan.
 */
export async function submitPlan(db: Db, actor: Actor, input: unknown) {
  const parsed = submitPlanSchema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  const { projectId, now, viaAssistant = false } = parsed.data;

  const project = await loadProjectForActor(db, actor, projectId);
  const clock: WsClock = project.ws;
  const date = localDate(clock, now);

  const dayPlan = await findOrCreateDayPlan(db, actor, projectId, date);
  // Nothing is due on a non-working day (a weekend or a holiday), so a plan made then is never late.
  const workingDay = isWorkingDay(clock, date, await loadHolidaySet(db, project.workspaceId));

  const [{ value: entryCount }] = await db
    .select({ value: count() })
    .from(planEntries)
    .where(eq(planEntries.dayPlanId, dayPlan.id));
  if (entryCount === 0) {
    throw new AppError("VALIDATION", "Pick at least one work item, or mark no work today");
  }

  return db.transaction(async (tx) => {
    const [row] = await tx
      .update(dayPlans)
      .set({
        planSubmittedAt: now,
        latePlan: workingDay && isPastDue(clock, "plan", now, date),
        planByAssistant: viaAssistant,
        updatedAt: new Date(),
      })
      .where(eq(dayPlans.id, dayPlan.id))
      .returning();
    // Submitting shares every item in the plan, including ones created from Today and still private.
    const entries = await tx.select({ workItemId: planEntries.workItemId }).from(planEntries).where(eq(planEntries.dayPlanId, dayPlan.id));
    await shareWorkItems(
      tx,
      entries.map((e) => e.workItemId),
      now,
    );
    return row;
  });
}

/**
 * Marks "no work on this project today" (functionality.md "'No work on this project today'"): sets
 * `no_work = true`, both `plan_submitted_at` and `eod_submitted_at` to `now`, and leaves `late_plan`
 * and `late_eod` false — "It never sets late_plan or late_eod, even after the due times" (agent's
 * call, already documented at that section and in the sprint doc's edge-case table). Works only on
 * a plan with no entries; `VALIDATION` if any `plan_entries` row exists for the day.
 *
 * Find-or-creates the day_plans row for today if missing, same reasoning as `submitPlan`: a member
 * should be able to mark "no work" without ever having added an entry first.
 */
export async function markNoWork(db: Db, actor: Actor, input: unknown) {
  const parsed = markNoWorkSchema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  const { projectId, now, viaAssistant = false } = parsed.data;

  const project = await loadProjectForActor(db, actor, projectId);
  const clock: WsClock = project.ws;
  const date = localDate(clock, now);

  const dayPlan = await findOrCreateDayPlan(db, actor, projectId, date);

  const [{ value: entryCount }] = await db
    .select({ value: count() })
    .from(planEntries)
    .where(eq(planEntries.dayPlanId, dayPlan.id));
  if (entryCount > 0) throw new AppError("VALIDATION", "This plan already has entries");

  const [row] = await db
    .update(dayPlans)
    .set({
      noWork: true,
      planSubmittedAt: now,
      eodSubmittedAt: now,
      latePlan: false,
      lateEod: false,
      planByAssistant: viaAssistant,
      eodByAssistant: viaAssistant,
      updatedAt: new Date(),
    })
    .where(eq(dayPlans.id, dayPlan.id))
    .returning();
  return row;
}

/**
 * Undoes "no work on this project today" for today's (`localDate(ws, now)`'s) plan only — it never
 * reaches back to a historical day's row, hence "the same day" in the spec. Clears `no_work`,
 * `plan_submitted_at` and `eod_submitted_at` back to their unsubmitted state (`false`/`null`/`null`).
 *
 * (agent's call) If today's plan isn't currently `no_work` (never marked, or already undone), this
 * is a no-op that returns the row unchanged rather than `VALIDATION` — an undo button firing twice
 * (e.g. a double click, or two tabs) shouldn't be an error, and there's no state it could corrupt.
 * `NOT_FOUND` only if the day_plans row doesn't exist at all (nothing was ever marked no-work, so
 * there's nothing to undo and nothing to find-or-create for).
 */
export async function undoNoWork(db: Db, actor: Actor, input: unknown) {
  const parsed = undoNoWorkSchema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  const { projectId, now } = parsed.data;

  const project = await loadProjectForActor(db, actor, projectId);
  const clock: WsClock = project.ws;
  const date = localDate(clock, now);

  const dayPlan = await findDayPlan(db, actor.userId, projectId, date);
  if (!dayPlan) throw new AppError("NOT_FOUND", "Not found");
  if (!dayPlan.noWork) return dayPlan;

  const [row] = await db
    .update(dayPlans)
    .set({ noWork: false, planSubmittedAt: null, eodSubmittedAt: null, planByAssistant: false, eodByAssistant: false, updatedAt: new Date() })
    .where(eq(dayPlans.id, dayPlan.id))
    .returning();
  return row;
}
