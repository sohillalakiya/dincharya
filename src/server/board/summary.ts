/**
 * The project board's Summary tab (Task 7.4 of sprint 7): for one project, each member's last
 * 30 calendar days of plan/EOD discipline, entry outcomes, completed work, overruns and blockers.
 * `computeMemberSummary` is the pure aggregation (one member's already-fetched raw data for the
 * date range in, one row out) — `getBoardSummary` does all the querying and calls it once per
 * member, same split as Task 7.1's `states.ts` (pure) and Task 7.2's `day.ts` (impure).
 */
import { and, eq, gte, inArray, isNotNull, isNull, lte } from "drizzle-orm";
import { effectiveEntryStatus, loadHolidaySet } from "@/lib/day-lock";
import { isMemberOn } from "@/lib/membership";
import { canSeeWholeBoard, eodState, planState, type DayPlanSnapshot, type LeavePart } from "@/server/board/states";
import type { createDb } from "@/server/db";
import { blockers, dayPlans, leaves, planEntries, projectMembers, user, workItemNotes, workItemTags, workItems, workspaces } from "@/server/db/schema";
import { getProjectByKey } from "@/server/queries/projects";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";
import { sharedWorkItem } from "@/server/work-item-visibility";
import { isLocked, isPastDue, isWorkingDay, localDate, type WsClock } from "@/server/time";

type Db = ReturnType<typeof createDb>;

/** `date` shifted by `days` calendar days (UTC-based, like `date` columns themselves — no timezone math needed here). */
function addDays(date: string, days: number): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day) + days * 86_400_000).toISOString().slice(0, 10);
}

/**
 * Per-date facts shared across every member of the project (none of them depend on who the member
 * is) — computed once by `getBoardSummary` from the workspace clock and its holiday set, same spirit
 * as Task 7.2's single-date `workingDay`/`pastPlanDue`/`pastEodDue`/`locked`, just one entry per date
 * in range instead of one value for the one date being viewed.
 */
export type SummaryDateInfo = {
  date: string;
  isWorkingDay: boolean;
  pastPlanDue: boolean;
  pastEodDue: boolean;
  locked: boolean;
};

function buildDateRange(ws: WsClock, holidays: Set<string>, now: Date, rangeStart: string, rangeEnd: string): SummaryDateInfo[] {
  const dates: SummaryDateInfo[] = [];
  for (let d = rangeStart; d <= rangeEnd; d = addDays(d, 1)) {
    dates.push({
      date: d,
      isWorkingDay: isWorkingDay(ws, d, holidays),
      pastPlanDue: isPastDue(ws, "plan", now, d),
      pastEodDue: isPastDue(ws, "eod", now, d),
      locked: isLocked(ws, d, holidays, now),
    });
  }
  return dates;
}

/**
 * The 30-day window's bounds, dates-only: the 30 calendar dates ending today (`localDate(ws, now)`),
 * inclusive — except today itself only enters the window once `isPastDue(ws, "eod", now, today)` is
 * true; before that the window is the 29 earlier dates only. Exported so every caller that needs the
 * header's date range (the Summary tab's UI included) derives it from this one rule instead of a
 * second, private copy of it.
 */
export function summaryRange(ws: WsClock, now: Date): { rangeStart: string; rangeEnd: string; includesToday: boolean } {
  const todayStr = localDate(ws, now);
  const includesToday = isPastDue(ws, "eod", now, todayStr);
  const rangeEnd = includesToday ? todayStr : addDays(todayStr, -1);
  const rangeStart = addDays(todayStr, -29);
  return { rangeStart, rangeEnd, includesToday };
}

/**
 * The 30-day window's dates, as `SummaryDateInfo` (see `computeMemberSummary`'s doc for why every
 * date here already has `pastPlanDue`/`pastEodDue` true). Exported so the unit test exercises the
 * same range rule `getBoardSummary` uses, instead of a second, private copy of it.
 */
export function summaryDates(ws: WsClock, holidays: Set<string>, now: Date): SummaryDateInfo[] {
  const { rangeStart, rangeEnd } = summaryRange(ws, now);
  return buildDateRange(ws, holidays, now, rangeStart, rangeEnd);
}

/** One `plan_entries` row the member owns in the range: its effective-status-relevant fields. */
export type SummaryEntryInput = { status: string; date: string };

export type SummaryInput = {
  userId: string;
  name: string;
  /** The member's `project_members` row — used with `ws` to derive `isMemberOn` per date. */
  membership: { joinedAt: Date; removedAt: Date | null };
  /** The workspace clock, for `isMemberOn`'s date-of-timestamp conversion. */
  ws: WsClock;
  /** Every date in the effective range (29 or 30 entries — see `getBoardSummary`), shared across members. */
  dates: SummaryDateInfo[];
  /** This member's `leaves` rows in range, keyed by date. */
  leaveByDate: Map<string, LeavePart>;
  /** This member's `day_plans` rows in range (submitted or not), keyed by date. */
  plansByDate: Map<string, DayPlanSnapshot>;
  /** This member's `plan_entries` rows (from submitted plans) in range. */
  entries: SummaryEntryInput[];
  /** `completedAt` of work items assigned to this member in this project (any date; filtered to range below). */
  completedAt: Date[];
  /** `createdAt` of this member's `overrun`-kind work item notes in this project (any date; filtered to range below). */
  overrunNoteCreatedAt: Date[];
  /** `raisedOn` of blockers this member raised in this project (any date; filtered to range below). */
  blockersRaisedOn: string[];
};

export type SummaryRow = {
  userId: string;
  name: string;
  expectedDays: number;
  plansOnTime: number;
  /**
   * `plansOnTime / expectedDays`, rounded to a whole number. `null` when `expectedDays` is 0 — there
   * is nothing to measure. Task 7.5 renders `null` as `"-"`.
   */
  onTimePercent: number | null;
  latePlans: number;
  missingPlans: number;
  lateEods: number;
  missingEods: number;
  entriesDone: number;
  entriesPartial: number;
  entriesNotDone: number;
  workItemsCompleted: number;
  overruns: number;
  blockersRaised: number;
  /**
   * The most recent date in range with a submitted plan for this member (a no-work day counts), or
   * `null` if none — Task 7.5 links the member's name on the Summary tab to the Day tab at this
   * date. Drafts don't count: the Day tab shows only submitted plans (`ISSUES.md` B7).
   */
  lastPlanDate: string | null;
};

/**
 * One member's 30-day summary row, from their already-fetched raw data — no database access. Reuses
 * Task 7.1's `planState`/`eodState` per expected day: within the effective range every date already
 * has `pastPlanDue`/`pastEodDue` true (the window only ever includes dates whose due times have
 * passed — see `getBoardSummary`), so the only state outcomes that occur here are `no_work`,
 * `submitted`, `late` and `no_plan` for plans, and `submitted`/`late`/`missing_eod`/`null` for EODs.
 *
 * "Expected day" = a working day (`isWorkingDay`, already holiday-aware) on which the member was
 * active (`isMemberOn`) and not on full-day leave — half-day leave still counts (functionality.md).
 * Only expected days feed the plan/EOD metrics; entries, completed items, overruns and blockers are
 * independent of expected-day status (they're literal data in range, per the spec's own wording).
 */
export function computeMemberSummary(input: SummaryInput): SummaryRow {
  const { userId, name, membership, ws, dates, leaveByDate, plansByDate, entries, completedAt, overrunNoteCreatedAt, blockersRaisedOn } =
    input;

  let expectedDays = 0;
  let plansOnTime = 0;
  let latePlans = 0;
  let missingPlans = 0;
  let lateEods = 0;
  let missingEods = 0;

  for (const d of dates) {
    if (!d.isWorkingDay) continue;
    if (!isMemberOn(membership, d.date, ws)) continue;
    const leavePart = leaveByDate.get(d.date) ?? null;
    if (leavePart === "full") continue;
    expectedDays++;

    const plan = plansByDate.get(d.date) ?? null;
    const pState = planState({ plan, leavePart, isWorkingDay: d.isWorkingDay, pastPlanDue: d.pastPlanDue });
    if (pState === "submitted" || pState === "no_work") plansOnTime++;
    else if (pState === "late") latePlans++;
    else if (pState === "no_plan") missingPlans++;

    const eState = eodState({ plan, isWorkingDay: d.isWorkingDay, pastEodDue: d.pastEodDue });
    if (eState === "late") lateEods++;
    else if (eState === "missing_eod") missingEods++;
  }

  const onTimePercent = expectedDays === 0 ? null : Math.round((plansOnTime / expectedDays) * 100);

  let entriesDone = 0;
  let entriesPartial = 0;
  let entriesNotDone = 0;
  const lockedByDate = new Map(dates.map((d) => [d.date, d.locked]));
  for (const e of entries) {
    const effective = effectiveEntryStatus(e.status, lockedByDate.get(e.date) ?? false);
    if (effective === "done") entriesDone++;
    else if (effective === "partial") entriesPartial++;
    else if (effective === "not_done") entriesNotDone++;
    // Still `planned` and not locked: work in progress, not yet an EOD outcome — not counted.
  }

  const dateSet = new Set(dates.map((d) => d.date));
  const workItemsCompleted = completedAt.filter((ts) => dateSet.has(localDate(ws, ts))).length;
  const overruns = overrunNoteCreatedAt.filter((ts) => dateSet.has(localDate(ws, ts))).length;
  const blockersRaised = blockersRaisedOn.filter((d) => dateSet.has(d)).length;

  let lastPlanDate: string | null = null;
  for (const [d, plan] of plansByDate) {
    if (plan.planSubmittedAt && (lastPlanDate === null || d > lastPlanDate)) lastPlanDate = d;
  }

  return {
    userId,
    name,
    expectedDays,
    plansOnTime,
    onTimePercent,
    latePlans,
    missingPlans,
    lateEods,
    missingEods,
    entriesDone,
    entriesPartial,
    entriesNotDone,
    workItemsCompleted,
    overruns,
    blockersRaised,
    lastPlanDate,
  };
}

export type GetBoardSummaryInput = {
  wsSlug: string;
  key: string;
  now: Date;
  /** Only this member's row (same `member` filter as the Day tab). Someone not in the summary gives no rows. */
  memberId?: string;
  /**
   * Only work items with any of these tags count towards the per-item columns: entries done,
   * partial and not done, work items completed, overruns and blockers raised. The plan and EOD
   * columns are about whole days, not items, so tags leave them as they are.
   */
  tagIds?: string[];
};

/**
 * The project board's Summary tab: one project, every member active in it at any point during the
 * last 30 calendar days ending today (`localDate(ws, now)`), each with their `computeMemberSummary`
 * row. Today itself only enters the range once `isPastDue(ws, "eod", now, today)` — before that the
 * effective range is the 29 earlier dates only (see `computeMemberSummary`'s doc for why this makes
 * every date's `pastPlanDue`/`pastEodDue` true).
 *
 * Visibility: a plain project member gets only their own row; the Super Admin, a workspace admin, or
 * this project's lead get every row (`canSeeWholeBoard`, shared with the Day tab).
 *
 * A deleted work item's entries, overruns and blockers are not counted: its history stays in the
 * database but is hidden everywhere (work-items functionality.md, "Delete and cancel").
 */
export async function getBoardSummary(db: Db, actor: Actor, input: GetBoardSummaryInput): Promise<SummaryRow[]> {
  const project = await getProjectByKey(db, actor, input.wsSlug, input.key);
  const projectId = project.id;
  const workspaceId = project.workspaceId;

  const [wsRow] = await db.select().from(workspaces).where(eq(workspaces.id, workspaceId));
  if (!wsRow) throw new AppError("NOT_FOUND", "Not found");
  const clock: WsClock = wsRow;
  const holidaySet = await loadHolidaySet(db, workspaceId);

  const dates = summaryDates(clock, holidaySet, input.now);
  const rangeStart = dates[0].date;
  const rangeEnd = dates[dates.length - 1].date;

  const memberRows = await db
    .select({ userId: user.id, name: user.name, joinedAt: projectMembers.joinedAt, removedAt: projectMembers.removedAt })
    .from(projectMembers)
    .innerJoin(user, eq(projectMembers.userId, user.id))
    .where(eq(projectMembers.projectId, projectId));

  // Someone who left partway through the range still gets a row covering the days they were active.
  const overlapping = memberRows.filter((m) =>
    dates.some((d) => isMemberOn({ joinedAt: m.joinedAt, removedAt: m.removedAt }, d.date, clock)),
  );
  if (overlapping.length === 0) return [];
  const memberIds = overlapping.map((m) => m.userId);

  // With a tag filter, the project's work items that have any of the tags; `null` means no filter.
  let taggedItemIds: Set<string> | null = null;
  if (input.tagIds && input.tagIds.length > 0) {
    const tagged = await db
      .selectDistinct({ workItemId: workItemTags.workItemId })
      .from(workItemTags)
      .innerJoin(workItems, eq(workItemTags.workItemId, workItems.id))
      .where(and(eq(workItems.projectId, projectId), inArray(workItemTags.tagId, input.tagIds)));
    taggedItemIds = new Set(tagged.map((t) => t.workItemId));
  }
  const counts = (workItemId: string) => taggedItemIds === null || taggedItemIds.has(workItemId);

  const [planRows, leaveRows, entryRows, completedRows, overrunRows, blockerRows] = await Promise.all([
    db
      .select({
        userId: dayPlans.userId,
        date: dayPlans.date,
        noWork: dayPlans.noWork,
        planSubmittedAt: dayPlans.planSubmittedAt,
        eodSubmittedAt: dayPlans.eodSubmittedAt,
        latePlan: dayPlans.latePlan,
        lateEod: dayPlans.lateEod,
      })
      .from(dayPlans)
      .where(
        and(eq(dayPlans.projectId, projectId), inArray(dayPlans.userId, memberIds), gte(dayPlans.date, rangeStart), lte(dayPlans.date, rangeEnd)),
      ),
    db
      .select({ userId: leaves.userId, date: leaves.date, part: leaves.part })
      .from(leaves)
      .where(and(inArray(leaves.userId, memberIds), gte(leaves.date, rangeStart), lte(leaves.date, rangeEnd))),
    // Only from submitted plans — a draft's entries aren't real EOD data yet (same reasoning as day.ts).
    db
      .select({ userId: dayPlans.userId, date: dayPlans.date, status: planEntries.status, workItemId: planEntries.workItemId })
      .from(planEntries)
      .innerJoin(dayPlans, eq(planEntries.dayPlanId, dayPlans.id))
      .innerJoin(workItems, eq(planEntries.workItemId, workItems.id))
      .where(
        and(
          eq(dayPlans.projectId, projectId),
          inArray(dayPlans.userId, memberIds),
          gte(dayPlans.date, rangeStart),
          lte(dayPlans.date, rangeEnd),
          isNotNull(dayPlans.planSubmittedAt),
          isNull(workItems.deletedAt),
        ),
      ),
    db
      .select({ userId: workItems.assigneeId, completedAt: workItems.completedAt, workItemId: workItems.id })
      .from(workItems)
      // Shared items only: an item still private to its creator counts for nobody yet.
      .where(and(eq(workItems.projectId, projectId), inArray(workItems.assigneeId, memberIds), isNull(workItems.deletedAt), sharedWorkItem)),
    db
      .select({ userId: workItemNotes.authorId, createdAt: workItemNotes.createdAt, workItemId: workItemNotes.workItemId })
      .from(workItemNotes)
      .innerJoin(workItems, eq(workItemNotes.workItemId, workItems.id))
      .where(
        and(
          eq(workItems.projectId, projectId),
          inArray(workItemNotes.authorId, memberIds),
          eq(workItemNotes.kind, "overrun"),
          isNull(workItemNotes.deletedAt),
          isNull(workItems.deletedAt),
        ),
      ),
    db
      .select({ userId: blockers.raisedBy, raisedOn: blockers.raisedOn, workItemId: blockers.workItemId })
      .from(blockers)
      .innerJoin(workItems, eq(blockers.workItemId, workItems.id))
      .where(
        and(
          eq(workItems.projectId, projectId),
          inArray(blockers.raisedBy, memberIds),
          gte(blockers.raisedOn, rangeStart),
          lte(blockers.raisedOn, rangeEnd),
          isNull(workItems.deletedAt),
        ),
      ),
  ]);

  const leaveByUser = new Map<string, Map<string, LeavePart>>();
  for (const r of leaveRows) {
    const m = leaveByUser.get(r.userId) ?? new Map<string, LeavePart>();
    m.set(r.date, r.part);
    leaveByUser.set(r.userId, m);
  }

  const planByUser = new Map<string, Map<string, DayPlanSnapshot>>();
  for (const r of planRows) {
    const m = planByUser.get(r.userId) ?? new Map<string, DayPlanSnapshot>();
    m.set(r.date, {
      noWork: r.noWork,
      planSubmittedAt: r.planSubmittedAt,
      eodSubmittedAt: r.eodSubmittedAt,
      latePlan: r.latePlan,
      lateEod: r.lateEod,
    });
    planByUser.set(r.userId, m);
  }

  const entriesByUser = new Map<string, SummaryEntryInput[]>();
  for (const r of entryRows) {
    if (!counts(r.workItemId)) continue;
    const list = entriesByUser.get(r.userId) ?? [];
    list.push({ status: r.status, date: r.date });
    entriesByUser.set(r.userId, list);
  }

  const completedByUser = new Map<string, Date[]>();
  for (const r of completedRows) {
    if (!r.userId || !r.completedAt || !counts(r.workItemId)) continue;
    const list = completedByUser.get(r.userId) ?? [];
    list.push(r.completedAt);
    completedByUser.set(r.userId, list);
  }

  const overrunByUser = new Map<string, Date[]>();
  for (const r of overrunRows) {
    if (!counts(r.workItemId)) continue;
    const list = overrunByUser.get(r.userId) ?? [];
    list.push(r.createdAt);
    overrunByUser.set(r.userId, list);
  }

  const blockersByUser = new Map<string, string[]>();
  for (const r of blockerRows) {
    if (!counts(r.workItemId)) continue;
    const list = blockersByUser.get(r.userId) ?? [];
    list.push(r.raisedOn);
    blockersByUser.set(r.userId, list);
  }

  const rows: SummaryRow[] = overlapping.map((m) =>
    computeMemberSummary({
      userId: m.userId,
      name: m.name,
      membership: { joinedAt: m.joinedAt, removedAt: m.removedAt },
      ws: clock,
      dates,
      leaveByDate: leaveByUser.get(m.userId) ?? new Map(),
      plansByDate: planByUser.get(m.userId) ?? new Map(),
      entries: entriesByUser.get(m.userId) ?? [],
      completedAt: completedByUser.get(m.userId) ?? [],
      overrunNoteCreatedAt: overrunByUser.get(m.userId) ?? [],
      blockersRaisedOn: blockersByUser.get(m.userId) ?? [],
    }),
  );

  rows.sort((a, b) => a.name.localeCompare(b.name));

  const visible = canSeeWholeBoard(actor, project) ? rows : rows.filter((r) => r.userId === actor.userId);
  return input.memberId ? visible.filter((r) => r.userId === input.memberId) : visible;
}
