import { and, asc, desc, eq, inArray, isNotNull, isNull } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { effectiveEntryStatus, effectiveEodNote, loadHolidaySet } from "@/lib/day-lock";
import { isOverEstimate } from "@/lib/estimate";
import { isMemberOn } from "@/lib/membership";
import { canSeeWholeBoard, eodState, planState, type EodState, type LeavePart, type PlanState } from "@/server/board/states";
import type { createDb } from "@/server/db";
import {
  blockers,
  dayPlans,
  holidays,
  leaves,
  planEntries,
  projectMembers,
  tags,
  user,
  workItemNotes,
  workItemPriorityEnum,
  workItems,
  workItemTags,
  workItemTypeEnum,
  workspaces,
} from "@/server/db/schema";
import { getDaysWorked } from "@/server/queries/work-items";
import { getProjectByKey } from "@/server/queries/projects";
import type { WeekDay } from "@/server/queries/today";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";
import { ownWorkItem, visibleWorkItem } from "@/server/work-item-visibility";
import { dueAt, isLocked, isPastDue, isoDayOfWeek, isWorkingDay, localDate, shiftDateString, type WsClock } from "@/server/time";

type Db = ReturnType<typeof createDb>;

type WorkItemType = (typeof workItemTypeEnum.enumValues)[number];
type WorkItemPriority = (typeof workItemPriorityEnum.enumValues)[number];

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** `DATE_RE`-shaped, but also a real calendar date (rejects e.g. `2026-02-30`, which Postgres's `date` type would otherwise 500 on). */
function isValidDateString(d: string): boolean {
  if (!DATE_RE.test(d)) return false;
  const dt = new Date(`${d}T00:00:00Z`);
  if (Number.isNaN(dt.getTime())) return false; // e.g. 2026-13-45: month/day out of JS's own parseable range.
  return dt.toISOString().slice(0, 10) === d;
}

export type BoardTag = { id: string; name: string; color: string };

export type BoardEntry = {
  id: string;
  workItemId: string;
  number: number;
  title: string;
  type: WorkItemType;
  priority: WorkItemPriority;
  tags: BoardTag[];
  todayNote: string | null;
  status: string;
  eodNote: string | null;
  itemCompleted: boolean;
  estimateDays: number;
  daysWorked: number;
  overEstimate: boolean;
};

/** One open blocker, shown both in the project-wide panel and on the row of the member its work item is assigned to. */
export type BoardBlocker = {
  id: string;
  description: string;
  raisedBy: string;
  raisedByName: string;
  raisedAt: Date;
  workItemId: string;
  workItemNumber: number;
  workItemTitle: string;
};

export type BoardMemberRow = {
  userId: string;
  name: string;
  role: "lead" | "member";
  planState: PlanState;
  eodState: EodState;
  /**
   * The raw leave part for this date, independent of `planState`: `planState` itself collapses
   * `on_leave_half` into `no_plan` once plan-due has passed (see `states.ts`), so a half-day badge
   * must be rendered from this field directly rather than from `planState`.
   */
  leavePart: LeavePart;
  /** The leave row backing `leavePart`, or `null` when not on leave — targets `removeLeave`. */
  leaveId: string | null;
  /** Whether the submitted plan and EOD came through an AI assistant (MCP), printed "via assistant" (`ISSUES.md` M3). */
  assistant: { plan: boolean; eod: boolean };
  entries: BoardEntry[];
  /** Open blockers on work items assigned to this member (project-wide, not scoped to this date). */
  openBlockers: BoardBlocker[];
};

export type OverEstimateItem = {
  workItemId: string;
  number: number;
  title: string;
  estimateDays: number;
  originalEstimateDays: number | null;
  daysWorked: number;
  assigneeId: string | null;
  assigneeName: string | null;
  latestOverrunReason: string | null;
};

export type BoardCounts = {
  plansSubmitted: number;
  noPlan: number;
  eodsSubmitted: number;
  missingEod: number;
  onLeave: number;
  openBlockers: number;
  overEstimate: number;
};

/**
 * The date's calendar facts for the board's day-sheet header: display only, nothing here gates
 * an action. `planDue`/`eodDue` are instants (print them in `timezone`); `pastPlanDue`/`pastEodDue`
 * are the same comparisons `planState`/`eodState` used.
 */
export type BoardCalendar = {
  /** Whether `date` is the workspace's own today, so "next due" means something. */
  isToday: boolean;
  isWorkingDay: boolean;
  holidayName: string | null;
  timezone: string;
  planDue: Date;
  eodDue: Date;
  pastPlanDue: boolean;
  pastEodDue: boolean;
  /** Monday to Sunday of `date`'s week, for the dateline's week strip (the same shape Today's leaf uses). */
  week: WeekDay[];
};

export type BoardDay = {
  /** The date actually used (after the invalid/missing-date fallback), `yyyy-MM-dd`. */
  date: string;
  calendar: BoardCalendar;
  counts: BoardCounts;
  members: BoardMemberRow[];
  /** Every work item in the project currently over estimate, regardless of date. */
  overEstimate: OverEstimateItem[];
  /** Every open blocker in the project, regardless of date. */
  openBlockers: BoardBlocker[];
};

export type GetBoardDayInput = {
  wsSlug: string;
  key: string;
  date?: string;
  memberId?: string;
  tagIds?: string[];
  now: Date;
};

/**
 * The project board's Day tab (Task 7.2 of sprint 7): one project, one date, every member shown
 * for that date (project members active on the date, per `isMemberOn`, plus anyone with a day plan
 * for it — a removed member with a *submitted* plan that day still shows, see `functionality.md`), their plan
 * and EOD state (via Task 7.1's `planState`/`eodState`), their entries (day-locked the same way
 * `getWorkItemDetail` locks its daily log) and their open blockers. `overEstimate`/`openBlockers`
 * are project-wide, not scoped to `date` (see the sprint brief's controller rulings).
 *
 * `date` falls back to `localDate(ws, now)` when missing or not `yyyy-MM-dd` — a future date is
 * allowed and simply reads as "not yet due" throughout. `memberId` for someone not shown on `date`
 * gives an empty `members[]`, not an error. `tagIds` narrows `members[].entries` to entries whose
 * work item has any of the given tags (same "any tag matches" semantics as `listWorkItems`); omitted
 * or empty does no filtering.
 *
 * Visibility (`canSeeWholeBoard`): the Super Admin, a workspace admin and this project's lead see
 * everything above. A plain member sees only their own row, the over-estimate items assigned to
 * them, and the open blockers on their items or raised by them; `counts` count only what they see,
 * and a `memberId` for anyone else gives an empty `members[]`.
 */
export async function getBoardDay(db: Db, actor: Actor, input: GetBoardDayInput): Promise<BoardDay> {
  const project = await getProjectByKey(db, actor, input.wsSlug, input.key);
  const projectId = project.id;
  const seeAll = canSeeWholeBoard(actor, project);

  const [wsRow] = await db.select().from(workspaces).where(eq(workspaces.id, project.workspaceId));
  if (!wsRow) throw new AppError("NOT_FOUND", "Not found");
  const clock: WsClock = wsRow;
  const holidaySet = await loadHolidaySet(db, project.workspaceId);

  const date = input.date && isValidDateString(input.date) ? input.date : localDate(clock, input.now);
  const workingDay = isWorkingDay(clock, date, holidaySet);
  const pastPlanDue = isPastDue(clock, "plan", input.now, date);
  const pastEodDue = isPastDue(clock, "eod", input.now, date);
  const locked = isLocked(clock, date, holidaySet, input.now);
  const weekDates = Array.from({ length: 7 }, (_, i) => shiftDateString(date, i + 1 - isoDayOfWeek(date)));
  const weekHolidays = weekDates.filter((d) => holidaySet.has(d));
  const holidayNames = new Map(
    weekHolidays.length === 0
      ? []
      : (
          await db
            .select({ date: holidays.date, name: holidays.name })
            .from(holidays)
            .where(and(eq(holidays.workspaceId, project.workspaceId), inArray(holidays.date, weekHolidays)))
        ).map((h) => [h.date, h.name]),
  );
  const holidayName = holidayNames.get(date) ?? null;
  const calendar: BoardCalendar = {
    isToday: date === localDate(clock, input.now),
    isWorkingDay: workingDay,
    holidayName,
    timezone: clock.timezone,
    planDue: dueAt(clock, "plan", date),
    eodDue: dueAt(clock, "eod", date),
    pastPlanDue,
    pastEodDue,
    week: weekDates.map((d) => ({
      date: d,
      isWorkingDay: isWorkingDay(clock, d, holidaySet),
      holidayName: holidayNames.get(d) ?? null,
    })),
  };

  const assignee = alias(user, "assignee");
  const raiser = alias(user, "raiser");

  const [memberRows, planRows, leaveRows, itemRows, openBlockerRows] = await Promise.all([
    db
      .select({
        userId: user.id,
        name: user.name,
        role: projectMembers.role,
        joinedAt: projectMembers.joinedAt,
        removedAt: projectMembers.removedAt,
      })
      .from(projectMembers)
      .innerJoin(user, eq(projectMembers.userId, user.id))
      .where(eq(projectMembers.projectId, projectId)),
    db
      .select({
        dayPlanId: dayPlans.id,
        userId: dayPlans.userId,
        name: user.name,
        noWork: dayPlans.noWork,
        planSubmittedAt: dayPlans.planSubmittedAt,
        eodSubmittedAt: dayPlans.eodSubmittedAt,
        latePlan: dayPlans.latePlan,
        lateEod: dayPlans.lateEod,
        planByAssistant: dayPlans.planByAssistant,
        eodByAssistant: dayPlans.eodByAssistant,
      })
      .from(dayPlans)
      .innerJoin(user, eq(dayPlans.userId, user.id))
      // Only a *submitted* plan counts as "has a day plan for that date" — for board visibility
      // (a removed member's unsubmitted draft doesn't resurrect their row) and for entries (a draft's
      // entries aren't real EOD data yet), matching `getWorkItemDetail`'s own `isNotNull` filter.
      .where(and(eq(dayPlans.projectId, projectId), eq(dayPlans.date, date), isNotNull(dayPlans.planSubmittedAt))),
    db
      .select({ id: leaves.id, userId: leaves.userId, part: leaves.part })
      .from(leaves)
      .where(and(eq(leaves.orgId, actor.orgId), eq(leaves.date, date))),
    db
      .select({
        id: workItems.id,
        number: workItems.number,
        title: workItems.title,
        type: workItems.type,
        priority: workItems.priority,
        estimateDays: workItems.estimateDays,
        originalEstimateDays: workItems.originalEstimateDays,
        assigneeId: workItems.assigneeId,
        assigneeName: assignee.name,
      })
      .from(workItems)
      .leftJoin(assignee, eq(workItems.assigneeId, assignee.id))
      .where(and(eq(workItems.projectId, projectId), isNull(workItems.deletedAt), visibleWorkItem(actor), seeAll ? undefined : ownWorkItem(actor))),
    db
      .select({
        id: blockers.id,
        description: blockers.description,
        raisedBy: blockers.raisedBy,
        raisedByName: raiser.name,
        raisedAt: blockers.raisedAt,
        workItemId: workItems.id,
        workItemNumber: workItems.number,
        workItemTitle: workItems.title,
        assigneeId: workItems.assigneeId,
      })
      .from(blockers)
      .innerJoin(workItems, eq(blockers.workItemId, workItems.id))
      .innerJoin(raiser, eq(blockers.raisedBy, raiser.id))
      .where(
        and(
          eq(workItems.projectId, projectId),
          isNull(blockers.resolvedAt),
          isNull(workItems.deletedAt),
          visibleWorkItem(actor),
          seeAll ? undefined : ownWorkItem(actor),
        ),
      )
      .orderBy(desc(blockers.raisedAt)),
  ]);

  const daysWorkedMap = await getDaysWorked(
    db,
    itemRows.map((r) => r.id),
  );

  let taggedIds: Set<string> | null = null;
  if (input.tagIds && input.tagIds.length > 0 && itemRows.length > 0) {
    const tagMatches = await db
      .select({ workItemId: workItemTags.workItemId })
      .from(workItemTags)
      .where(
        and(
          inArray(
            workItemTags.workItemId,
            itemRows.map((r) => r.id),
          ),
          inArray(workItemTags.tagId, input.tagIds),
        ),
      );
    taggedIds = new Set(tagMatches.map((t) => t.workItemId));
  }

  const tagsByItem = new Map<string, BoardTag[]>();
  if (itemRows.length > 0) {
    const tagRows = await db
      .select({ workItemId: workItemTags.workItemId, id: tags.id, name: tags.name, color: tags.color })
      .from(workItemTags)
      .innerJoin(tags, eq(workItemTags.tagId, tags.id))
      .where(
        inArray(
          workItemTags.workItemId,
          itemRows.map((r) => r.id),
        ),
      );
    for (const row of tagRows) {
      const list = tagsByItem.get(row.workItemId) ?? [];
      list.push({ id: row.id, name: row.name, color: row.color });
      tagsByItem.set(row.workItemId, list);
    }
  }

  const itemMap = new Map(
    itemRows.map((r) => {
      const daysWorked = daysWorkedMap.get(r.id) ?? 0;
      return [r.id, { ...r, daysWorked, overEstimate: isOverEstimate(daysWorked, r.estimateDays) }];
    }),
  );

  const dayPlanIds = planRows.map((p) => p.dayPlanId);
  const entryRows =
    dayPlanIds.length === 0
      ? []
      : await db
          .select({
            id: planEntries.id,
            dayPlanId: planEntries.dayPlanId,
            workItemId: planEntries.workItemId,
            todayNote: planEntries.todayNote,
            status: planEntries.status,
            eodNote: planEntries.eodNote,
            itemCompleted: planEntries.itemCompleted,
            position: planEntries.position,
          })
          .from(planEntries)
          .where(inArray(planEntries.dayPlanId, dayPlanIds))
          .orderBy(asc(planEntries.position));

  const entriesByDayPlan = new Map<string, BoardEntry[]>();
  for (const row of entryRows) {
    if (taggedIds && !taggedIds.has(row.workItemId)) continue;
    const item = itemMap.get(row.workItemId);
    if (!item) continue; // Defensive: a plan entry for a (soft-)deleted work item has nothing to show.
    const list = entriesByDayPlan.get(row.dayPlanId) ?? [];
    list.push({
      id: row.id,
      workItemId: row.workItemId,
      number: item.number,
      title: item.title,
      type: item.type,
      priority: item.priority,
      tags: tagsByItem.get(row.workItemId) ?? [],
      todayNote: row.todayNote,
      status: effectiveEntryStatus(row.status, locked),
      eodNote: effectiveEodNote(row.status, row.eodNote, locked),
      itemCompleted: row.itemCompleted,
      estimateDays: item.estimateDays,
      daysWorked: item.daysWorked,
      overEstimate: item.overEstimate,
    });
    entriesByDayPlan.set(row.dayPlanId, list);
  }

  const openBlockers: BoardBlocker[] = [];
  const openBlockersByAssignee = new Map<string, BoardBlocker[]>();
  for (const row of openBlockerRows) {
    if (!seeAll && row.assigneeId !== actor.userId && row.raisedBy !== actor.userId) continue;
    const blocker: BoardBlocker = {
      id: row.id,
      description: row.description,
      raisedBy: row.raisedBy,
      raisedByName: row.raisedByName,
      raisedAt: row.raisedAt,
      workItemId: row.workItemId,
      workItemNumber: row.workItemNumber,
      workItemTitle: row.workItemTitle,
    };
    openBlockers.push(blocker);
    if (row.assigneeId) {
      const list = openBlockersByAssignee.get(row.assigneeId) ?? [];
      list.push(blocker);
      openBlockersByAssignee.set(row.assigneeId, list);
    }
  }

  const leaveByUser = new Map<string, { id: string; part: LeavePart }>(leaveRows.map((r) => [r.userId, { id: r.id, part: r.part }]));
  const planByUser = new Map(planRows.map((p) => [p.userId, p]));
  const memberByUser = new Map(memberRows.map((m) => [m.userId, m]));

  const shownIds = new Set<string>();
  for (const m of memberRows) {
    if (isMemberOn({ joinedAt: m.joinedAt, removedAt: m.removedAt }, date, clock)) shownIds.add(m.userId);
  }
  for (const p of planRows) shownIds.add(p.userId);

  const allMembers: BoardMemberRow[] = [...shownIds].filter((userId) => seeAll || userId === actor.userId).map((userId) => {
    const memberRow = memberByUser.get(userId);
    const plan = planByUser.get(userId);
    const leave = leaveByUser.get(userId);
    const leavePart: LeavePart = leave?.part ?? null;

    return {
      userId,
      name: memberRow?.name ?? plan?.name ?? "",
      role: memberRow?.role ?? "member",
      planState: planState({
        plan: plan ? { noWork: plan.noWork, planSubmittedAt: plan.planSubmittedAt, latePlan: plan.latePlan } : null,
        leavePart,
        isWorkingDay: workingDay,
        pastPlanDue,
      }),
      eodState: eodState({
        plan: plan
          ? { noWork: plan.noWork, planSubmittedAt: plan.planSubmittedAt, eodSubmittedAt: plan.eodSubmittedAt, lateEod: plan.lateEod }
          : null,
        isWorkingDay: workingDay,
        pastEodDue,
      }),
      leavePart,
      leaveId: leave?.id ?? null,
      assistant: {
        plan: Boolean(plan?.planSubmittedAt && plan.planByAssistant),
        eod: Boolean(plan?.eodSubmittedAt && plan.eodByAssistant),
      },
      entries: plan ? (entriesByDayPlan.get(plan.dayPlanId) ?? []) : [],
      openBlockers: openBlockersByAssignee.get(userId) ?? [],
    };
  });

  allMembers.sort((a, b) => a.name.localeCompare(b.name));

  const visibleOverEstimate = [...itemMap.values()].filter((item) => item.overEstimate && (seeAll || item.assigneeId === actor.userId));
  const overEstimateIds = visibleOverEstimate.map((i) => i.id);
  const overrunNotes =
    overEstimateIds.length === 0
      ? []
      : await db
          .select({ workItemId: workItemNotes.workItemId, body: workItemNotes.body })
          .from(workItemNotes)
          .where(and(inArray(workItemNotes.workItemId, overEstimateIds), eq(workItemNotes.kind, "overrun"), isNull(workItemNotes.deletedAt)))
          .orderBy(desc(workItemNotes.createdAt));
  const latestOverrunByItem = new Map<string, string>();
  for (const n of overrunNotes) {
    if (!latestOverrunByItem.has(n.workItemId)) latestOverrunByItem.set(n.workItemId, n.body);
  }

  const overEstimate: OverEstimateItem[] = visibleOverEstimate.map((item) => ({
      workItemId: item.id,
      number: item.number,
      title: item.title,
      estimateDays: item.estimateDays,
      originalEstimateDays: item.originalEstimateDays,
      daysWorked: item.daysWorked,
      assigneeId: item.assigneeId,
      assigneeName: item.assigneeName,
      latestOverrunReason: latestOverrunByItem.get(item.id) ?? null,
    }));

  const counts: BoardCounts = {
    // `no_work` also counts: `markNoWork` sets `planSubmittedAt` too, so it's a real submission
    // (see the Summary tab's "plans on time" metric, which counts `no_work` as on time).
    plansSubmitted: allMembers.filter((m) => m.planState === "submitted" || m.planState === "late" || m.planState === "no_work").length,
    noPlan: allMembers.filter((m) => m.planState === "no_plan").length,
    eodsSubmitted: allMembers.filter((m) => m.eodState === "submitted" || m.eodState === "late").length,
    missingEod: allMembers.filter((m) => m.eodState === "missing_eod").length,
    onLeave: allMembers.filter((m) => m.leavePart !== null).length,
    openBlockers: openBlockers.length,
    overEstimate: overEstimate.length,
  };

  const members = input.memberId ? allMembers.filter((m) => m.userId === input.memberId) : allMembers;

  return { date, calendar, counts, members, overEstimate, openBlockers };
}
