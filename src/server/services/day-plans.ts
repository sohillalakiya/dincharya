import { and, desc, eq } from "drizzle-orm";
import {
  addEntrySchema,
  removeEntrySchema,
  reorderEntriesSchema,
  setEntryDoneSchema,
  setTodayNoteSchema,
} from "@/lib/validation/day-plans";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { dayPlans, planEntries, projects, workItems, workspaces } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";
import { localDate, type WsClock } from "@/server/time";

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
      eodSubmittedAt: dayPlans.eodSubmittedAt,
    })
    .from(planEntries)
    .innerJoin(dayPlans, eq(planEntries.dayPlanId, dayPlans.id))
    .where(and(eq(planEntries.id, entryId), eq(planEntries.orgId, actor.orgId)));
  if (!row) throw new AppError("NOT_FOUND", "Not found");
  return row;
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

  const [project] = await db
    .select({ id: projects.id, workspaceId: projects.workspaceId, ws: workspaces })
    .from(projects)
    .innerJoin(workspaces, eq(projects.workspaceId, workspaces.id))
    .where(and(eq(projects.id, projectId), eq(projects.orgId, actor.orgId)));
  if (!project) throw new AppError("NOT_FOUND", "Not found");

  const [item] = await db
    .select({
      id: workItems.id,
      projectId: workItems.projectId,
      assigneeId: workItems.assigneeId,
      status: workItems.status,
      deletedAt: workItems.deletedAt,
    })
    .from(workItems)
    .where(and(eq(workItems.id, workItemId), eq(workItems.orgId, actor.orgId)));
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
      // Lost the race to create the day_plans row (two concurrent first-entries-of-the-day) —
      // the winner's row is there now.
      dayPlan = await findDayPlan(db, actor.userId, projectId, date);
      if (!dayPlan) throw error;
    }
  }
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
      return entry;
    } catch (error) {
      if (isUniqueViolation(error)) throw new AppError("VALIDATION", "This item is already in today's plan");
      throw error;
    }
  });
}

/** Removes an entry from the plan. Requires `dayPlan.own`; `VALIDATION` "The plan is closed" once `eodSubmittedAt` is set. */
export async function removeEntry(db: Db, actor: Actor, input: unknown) {
  const parsed = removeEntrySchema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  const { entryId } = parsed.data; // `now` is accepted for signature parity with `addEntry` but unused: removing an entry has no time-dependent behavior.

  const entry = await loadEntryForActor(db, actor, entryId);
  assertCan(actor, "dayPlan.own", { type: "dayPlan", userId: entry.dayPlanUserId });
  if (entry.eodSubmittedAt) throw new AppError("VALIDATION", "The plan is closed");

  await db.delete(planEntries).where(eq(planEntries.id, entryId));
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
  const { dayPlanId, entryIds } = parsed.data;

  const dayPlan = await loadDayPlanForActor(db, actor, dayPlanId);
  assertCan(actor, "dayPlan.own", { type: "dayPlan", userId: dayPlan.userId });
  if (dayPlan.eodSubmittedAt) throw new AppError("VALIDATION", "The plan is closed");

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
  const { entryId, todayNote } = parsed.data;

  const entry = await loadEntryForActor(db, actor, entryId);
  assertCan(actor, "dayPlan.own", { type: "dayPlan", userId: entry.dayPlanUserId });
  if (entry.eodSubmittedAt) throw new AppError("VALIDATION", "The plan is closed");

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
  const { entryId, done } = parsed.data;

  const entry = await loadEntryForActor(db, actor, entryId);
  assertCan(actor, "dayPlan.own", { type: "dayPlan", userId: entry.dayPlanUserId });
  if (entry.eodSubmittedAt) throw new AppError("VALIDATION", "The plan is closed");

  const [row] = await db
    .update(planEntries)
    .set({ status: done ? "done" : "planned", updatedAt: new Date() })
    .where(eq(planEntries.id, entryId))
    .returning();
  return row;
}
