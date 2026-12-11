import { and, asc, eq, inArray, isNull } from "drizzle-orm";
import { effectiveEntryStatus, effectiveEodNote } from "@/lib/day-lock";
import { isOverEstimate } from "@/lib/estimate";
import type { createDb } from "@/server/db";
import { blockers, dayPlans, holidays, leaves, planEntries, projects, workItems, workspaces } from "@/server/db/schema";
import {
  type AssignedByMeItem,
  type AssignedToMeItem,
  getSuggestions,
  listAssignedByMe,
  listAssignedToMe,
  listMyOpenItems,
  loadTagsByItem,
  type MyOpenItems,
} from "@/server/queries/plannable";
import { type ActiveProjectMember, getDaysWorked, listActiveProjectMembers, type ProjectTag } from "@/server/queries/work-items";
import type { Actor } from "@/server/session";
import { canDeleteWorkItem } from "@/server/work-item-permissions";
import {
  dueAt,
  isLocked,
  isoDayOfWeek,
  isWorkingDay,
  localDate,
  previousWorkingDay,
  shiftDateString,
  type WsClock,
} from "@/server/time";

type Db = ReturnType<typeof createDb>;

/** The columns common to the "today" and "yesterday" plan-entry selects — just enough to build an `EntryView` (plus whatever grouping key, e.g. `dayPlanId`, a caller's own select also carries). */
type PlanEntryRow = {
  id: string;
  workItemId: string;
  number: number;
  type: string;
  priority: string;
  title: string;
  position: number;
  status: string;
  todayNote: string | null;
  eodNote: string | null;
  itemCompleted: boolean;
  estimateDays: number;
  projectId: string;
  workspaceId: string;
  reporterId: string;
  assigneeId: string | null;
};

/** The `day_plans` row for one project/date, or `null` when none has been started yet. */
export type DayPlanSummary = {
  id: string;
  noWork: boolean;
  planSubmittedAt: Date | null;
  eodSubmittedAt: Date | null;
  latePlan: boolean;
  /** Shown as "late" on Today and on past days (D2, user's call 2026-12-10). */
  lateEod: boolean;
};

/**
 * One planned work item for the day, from `plan_entries` joined to its work item for `title` (and,
 * since Task 6.1, `estimateDays`/`daysWorked`/`overEstimate` — the EOD form needs these to show its
 * overrun fields only for an over-estimate item). `eodNote` lets the EOD form pre-fill from the
 * entry's saved value; `itemCompleted` (set when the EOD status was Done) is shown on past days.
 */
export type EntryView = {
  id: string;
  workItemId: string;
  /** The work item's number within its project, shown as `KEY-number`. */
  number: number;
  type: string;
  priority: string;
  title: string;
  position: number;
  status: string;
  todayNote: string | null;
  eodNote: string | null;
  itemCompleted: boolean;
  estimateDays: number;
  daysWorked: number;
  overEstimate: boolean;
  blocked: boolean;
  /** The work item's tags, by name. */
  tags: ProjectTag[];
  /** Whether the actor may delete the work item itself (`canDeleteWorkItem`), not just remove the entry. */
  canDeleteItem: boolean;
};

/** A work item offered as a one-click addition to today's plan (`getSuggestions`, in `plannable.ts`). */
export type WorkItemSummary = {
  id: string;
  number: number;
  title: string;
  type: string;
  /** The work item's tags, by name. */
  tags: ProjectTag[];
};

/**
 * Yesterday's (i.e. the previous working day's) day plan/entries for one project, shown on
 * `/today` until today's own plan-due (Task 6.3) so a skipped EOD can still be sent. Only while
 * that EOD is pending: a submitted EOD is final and lives on the board (user's call, 2026-12-08),
 * so `loadYesterday` returns `null` for it, as it does for a date with no `day_plans` row.
 */
export type YesterdayView = {
  date: string;
  dayPlan: DayPlanSummary;
  entries: EntryView[];
};

/** Whether a day plan's EOD is in, closing the project for the day on `/today`. "No work" also sets `eodSubmittedAt` but stays open, so it can be undone. */
export function isEodClosed(dayPlan: Pick<DayPlanSummary, "eodSubmittedAt" | "noWork"> | null): boolean {
  return !!dayPlan?.eodSubmittedAt && !dayPlan.noWork;
}

export type TodayProjectView = {
  project: { id: string; name: string; key: string };
  dayPlan: DayPlanSummary | null;
  entries: EntryView[];
  suggestions: WorkItemSummary[];
  /** The actor's own open items not in today's plan, for "Your open items" (user's call, 2026-12-08); empty on a past or closed day. */
  myOpenItems: MyOpenItems;
  /** Items someone else assigned to the actor that they haven't answered yet (F1, user's call 2026-12-10); empty on a past or closed day. */
  assignedToMe: AssignedToMeItem[];
  /** Open items the actor reported and handed to someone else (F1); empty on a past or closed day. */
  assignedByMe: AssignedByMeItem[];
  /** The project's active members, for the "+ New work item" Assignee select; empty on a past or closed day. */
  members: ActiveProjectMember[];
  yesterday: YesterdayView | null;
};

export type TodayWorkspaceView = {
  workspace: {
    id: string;
    name: string;
    slug: string;
    /** IANA timezone, for showing the due times and other instants in the workspace's local time. */
    timezone: string;
    date: string;
    /** The workspace's real local date now; `date` is earlier than it on a past day (user's call, 2026-12-08). */
    today: string;
    planDue: Date;
    eodDue: Date;
    isWorkingDay: boolean;
    /** The holiday's name when `date` is a workspace holiday. */
    holidayName: string | null;
    /** The actor's leave on `date`, if any: a full day or one half. */
    leave: "full" | "am" | "pm" | null;
    /** Monday to Sunday of `date`'s week, for the calendar leaf's week strip. */
    week: WeekDay[];
  };
  projects: TodayProjectView[];
};

/** One day of the calendar leaf's week strip. */
export type WeekDay = { date: string; isWorkingDay: boolean; holidayName: string | null };

export type TodayView = TodayWorkspaceView[];

/**
 * Builds one `EntryView` from a raw `plan_entries`/`work_items` row. Factored out (agent's call,
 * per Task 6.3's brief) so the "today" and "yesterday" entry selects build the exact same shape
 * from the day lock onward rather than keeping two copies that could quietly diverge.
 */
function toEntryView(
  actor: Actor,
  row: PlanEntryRow,
  daysWorked: number,
  locked: boolean,
  blocked: boolean,
  tags: ProjectTag[],
): EntryView {
  return {
    id: row.id,
    workItemId: row.workItemId,
    number: row.number,
    type: row.type,
    priority: row.priority,
    title: row.title,
    position: row.position,
    status: effectiveEntryStatus(row.status, locked),
    todayNote: row.todayNote,
    eodNote: effectiveEodNote(row.status, row.eodNote, locked),
    itemCompleted: row.itemCompleted,
    estimateDays: row.estimateDays,
    daysWorked,
    overEstimate: isOverEstimate(daysWorked, row.estimateDays),
    blocked,
    tags,
    canDeleteItem: canDeleteWorkItem(actor, { id: row.projectId, workspaceId: row.workspaceId }, row),
  };
}

/**
 * Work item ids with at least one open (`resolvedAt` null) blocker, from a batch of ids already
 * collected for one entries query — one extra query per batch (shared by `getTodayView`'s
 * per-workspace batch and `loadYesterday`'s per-project one, Task 6.4, R7), not one query per entry.
 */
async function loadOpenBlockerSet(db: Db, workItemIds: string[]): Promise<Set<string>> {
  if (workItemIds.length === 0) return new Set();
  const rows = await db
    .select({ workItemId: blockers.workItemId })
    .from(blockers)
    .where(and(inArray(blockers.workItemId, workItemIds), isNull(blockers.resolvedAt)));
  return new Set(rows.map((r) => r.workItemId));
}

/**
 * Yesterday's (previous working day's) day plan + entries for one project, for the "Yesterday's
 * EOD" section (Task 6.3). Returns `null` when there's no `day_plans` row at all for that date, its
 * plan was never submitted (a draft has no EOD to send, B2), or its EOD is already in (submitted or
 * "no work") — see `YesterdayView`'s doc comment.
 * `locked` is computed the same way `getTodayView`'s own entries compute it, rather than hardcoded
 * `false`: it is always `false` here in practice (the caller only reaches this before today's
 * plan-due, and `isLocked` for yesterday's date keys off that same plan-due — see `isLocked`), but
 * going through the real function keeps one lock-aware code path for "entries, wherever read"
 * instead of a documented exception, per R6 in the sprint's common-context.
 */
async function loadYesterday(
  db: Db,
  actor: Actor,
  projectId: string,
  clock: WsClock,
  holidaySet: Set<string>,
  todayDate: string,
  now: Date,
): Promise<YesterdayView | null> {
  const yDate = previousWorkingDay(clock, todayDate, holidaySet);

  const [dp] = await db
    .select()
    .from(dayPlans)
    .where(and(eq(dayPlans.userId, actor.userId), eq(dayPlans.projectId, projectId), eq(dayPlans.date, yDate)));
  // A never-submitted draft has no EOD to send (B2), and a sent EOD has left /today.
  if (!dp || !dp.planSubmittedAt || dp.eodSubmittedAt) return null;

  const entryRows = await db
    .select({
      id: planEntries.id,
      workItemId: planEntries.workItemId,
      number: workItems.number,
      type: workItems.type,
      priority: workItems.priority,
      title: workItems.title,
      position: planEntries.position,
      status: planEntries.status,
      todayNote: planEntries.todayNote,
      eodNote: planEntries.eodNote,
      itemCompleted: planEntries.itemCompleted,
      estimateDays: workItems.estimateDays,
      projectId: workItems.projectId,
      workspaceId: projects.workspaceId,
      reporterId: workItems.reporterId,
      assigneeId: workItems.assigneeId,
    })
    .from(planEntries)
    .innerJoin(workItems, eq(planEntries.workItemId, workItems.id))
    .innerJoin(projects, eq(workItems.projectId, projects.id))
    // A deleted item's entry stays in a closed plan as history, but isn't shown.
    .where(and(eq(planEntries.dayPlanId, dp.id), isNull(workItems.deletedAt)))
    .orderBy(asc(planEntries.position));

  const workItemIds = entryRows.map((r) => r.workItemId);
  const [daysWorkedMap, blockedSet, tagsByItem] = await Promise.all([
    getDaysWorked(db, workItemIds),
    loadOpenBlockerSet(db, workItemIds),
    loadTagsByItem(db, workItemIds),
  ]);
  const locked = isLocked(clock, yDate, holidaySet, now);

  return {
    date: yDate,
    dayPlan: {
      id: dp.id,
      noWork: dp.noWork,
      planSubmittedAt: dp.planSubmittedAt,
      eodSubmittedAt: dp.eodSubmittedAt,
      latePlan: dp.latePlan,
      lateEod: dp.lateEod,
    },
    entries: entryRows.map((row) =>
      toEntryView(actor, row, daysWorkedMap.get(row.workItemId) ?? 0, locked, blockedSet.has(row.workItemId), tagsByItem.get(row.workItemId) ?? []),
    ),
  };
}

/**
 * The actor's "Today" page: every workspace holding at least one non-archived project the actor
 * is an active member of (lead or member — no special-casing for leads), each project paired with
 * the actor's `day_plans` row for that workspace's local date, if one exists yet.
 *
 * Visibility is deliberately narrower than the header switcher (`listSwitcher`): this is "projects
 * I'm in", not "projects I administer", so workspace-admin/Super-Admin visibility is not applied
 * here — only `actor.projectRoles`, which `loadActor` already limits to active (non-removed)
 * memberships.
 */
/**
 * `opts.date` (user's call, 2026-12-08) shows a past day instead of today, read-only: the same
 * entries and day plans for that date, with no suggestions and no pending yesterday. The caller
 * checks the date is before today; entries of a past day are day-locked as usual.
 */
export async function getTodayView(db: Db, actor: Actor, now: Date, opts: { date?: string } = {}): Promise<TodayView> {
  const projectIds = Object.keys(actor.projectRoles);
  if (projectIds.length === 0) return [];

  const projectRows = await db
    .select()
    .from(projects)
    .where(and(inArray(projects.id, projectIds), eq(projects.orgId, actor.orgId), isNull(projects.archivedAt)))
    .orderBy(asc(projects.name));
  if (projectRows.length === 0) return [];

  const workspaceIds = [...new Set(projectRows.map((p) => p.workspaceId))];

  const [workspaceRows, holidayRows] = await Promise.all([
    db.select().from(workspaces).where(inArray(workspaces.id, workspaceIds)).orderBy(asc(workspaces.name)),
    db.select().from(holidays).where(inArray(holidays.workspaceId, workspaceIds)),
  ]);

  const holidaysByWorkspace = new Map<string, Set<string>>();
  const holidayNames = new Map<string, string>();
  for (const row of holidayRows) {
    const set = holidaysByWorkspace.get(row.workspaceId) ?? new Set<string>();
    set.add(row.date);
    holidaysByWorkspace.set(row.workspaceId, set);
    holidayNames.set(`${row.workspaceId}:${row.date}`, row.name);
  }

  // The actor's own leave on each workspace's local date (at most two distinct dates in practice).
  const localDates = [...new Set(workspaceRows.map((ws) => opts.date ?? localDate(ws, now)))];
  const leaveRows = await db
    .select({ date: leaves.date, part: leaves.part })
    .from(leaves)
    .where(and(eq(leaves.userId, actor.userId), eq(leaves.orgId, actor.orgId), inArray(leaves.date, localDates)));
  const leaveByDate = new Map(leaveRows.map((row) => [row.date, row.part]));

  const projectsByWorkspace = new Map<string, typeof projectRows>();
  for (const p of projectRows) {
    const list = projectsByWorkspace.get(p.workspaceId) ?? [];
    list.push(p);
    projectsByWorkspace.set(p.workspaceId, list);
  }

  const result: TodayView = [];
  for (const ws of workspaceRows) {
    const wsProjects = projectsByWorkspace.get(ws.id) ?? [];
    if (wsProjects.length === 0) continue;

    const clock: WsClock = ws;
    const today = localDate(clock, now);
    const date = opts.date ?? today;
    const pastDay = date < today;
    const holidaySet = holidaysByWorkspace.get(ws.id) ?? new Set<string>();
    // Always false for the still-current day in every real scenario — applied anyway so "entries,
    // wherever read" is one code path rather than a documented exception (see day-lock.ts).
    const locked = isLocked(clock, date, holidaySet, now);

    const dayPlanRows = await db
      .select()
      .from(dayPlans)
      .where(
        and(
          eq(dayPlans.userId, actor.userId),
          inArray(
            dayPlans.projectId,
            wsProjects.map((p) => p.id),
          ),
          eq(dayPlans.date, date),
        ),
      );
    const dayPlanByProject = new Map(dayPlanRows.map((dp) => [dp.projectId, dp]));

    const dayPlanIds = dayPlanRows.map((dp) => dp.id);
    const entryRows =
      dayPlanIds.length === 0
        ? []
        : await db
            .select({
              id: planEntries.id,
              dayPlanId: planEntries.dayPlanId,
              workItemId: planEntries.workItemId,
              number: workItems.number,
              type: workItems.type,
              priority: workItems.priority,
              title: workItems.title,
              position: planEntries.position,
              status: planEntries.status,
              todayNote: planEntries.todayNote,
              eodNote: planEntries.eodNote,
              itemCompleted: planEntries.itemCompleted,
              estimateDays: workItems.estimateDays,
              projectId: workItems.projectId,
              workspaceId: projects.workspaceId,
              reporterId: workItems.reporterId,
              assigneeId: workItems.assigneeId,
            })
            .from(planEntries)
            .innerJoin(workItems, eq(planEntries.workItemId, workItems.id))
            .innerJoin(projects, eq(workItems.projectId, projects.id))
            .where(and(inArray(planEntries.dayPlanId, dayPlanIds), isNull(workItems.deletedAt)))
            .orderBy(asc(planEntries.position));

    const workspaceWorkItemIds = entryRows.map((r) => r.workItemId);
    const [daysWorkedMap, blockedSet, tagsByItem] = await Promise.all([
      getDaysWorked(db, workspaceWorkItemIds),
      loadOpenBlockerSet(db, workspaceWorkItemIds),
      loadTagsByItem(db, workspaceWorkItemIds),
    ]);

    const entriesByDayPlan = new Map<string, EntryView[]>();
    for (const row of entryRows) {
      const list = entriesByDayPlan.get(row.dayPlanId) ?? [];
      const daysWorked = daysWorkedMap.get(row.workItemId) ?? 0;
      list.push(toEntryView(actor, row, daysWorked, locked, blockedSet.has(row.workItemId), tagsByItem.get(row.workItemId) ?? []));
      entriesByDayPlan.set(row.dayPlanId, list);
    }

    const projectViews: TodayProjectView[] = [];
    for (const p of wsProjects) {
      const dp = dayPlanByProject.get(p.id);
      // A day closed by its EOD shows only a summary, so it needs no suggestions.
      const planning = !pastDay && !isEodClosed(dp ?? null);
      const assignedToMe = planning ? await listAssignedToMe(db, actor, { projectId: p.id, date }) : [];
      const offered = new Set(assignedToMe.map((i) => i.id));
      // An item waiting on "Assigned to you" is offered there, not again as a suggestion.
      const suggestions = planning
        ? (await getSuggestions(db, actor, { projectId: p.id, date, ws: clock, holidays: holidaySet })).filter((i) => !offered.has(i.id))
        : [];
      const assignedByMe = planning ? await listAssignedByMe(db, actor, { projectId: p.id }) : [];
      const members = planning ? await listActiveProjectMembers(db, actor, p.id) : [];
      const myOpenItems = planning
        ? await listMyOpenItems(db, actor, { projectId: p.id, date, excludeIds: suggestions.map((s) => s.id) })
        : { items: [], total: 0 };
      // Shown only up to today's own plan-due (the sprint doc's literal condition — see
      // `loadYesterday`'s doc comment for why this isn't re-derived through `isLocked` instead).
      // Shown until the previous working day locks, at the plan-due of the working day after it: on a
      // working day that is today's plan-due, and at a weekend Friday's stays open until Monday's (B3).
      const yesterday = pastDay || isLocked(clock, previousWorkingDay(clock, date, holidaySet), holidaySet, now)
        ? null
        : await loadYesterday(db, actor, p.id, clock, holidaySet, date, now);
      projectViews.push({
        project: { id: p.id, name: p.name, key: p.key },
        dayPlan: dp
          ? {
              id: dp.id,
              noWork: dp.noWork,
              planSubmittedAt: dp.planSubmittedAt,
              eodSubmittedAt: dp.eodSubmittedAt,
              // Nothing is due on a non-working day, so a late mark saved then is not shown.
              latePlan: dp.latePlan && isWorkingDay(clock, date, holidaySet),
              lateEod: dp.lateEod && isWorkingDay(clock, date, holidaySet),
            }
          : null,
        entries: dp ? (entriesByDayPlan.get(dp.id) ?? []) : [],
        suggestions,
        myOpenItems,
        assignedToMe,
        assignedByMe,
        members,
        yesterday,
      });
    }

    result.push({
      workspace: {
        id: ws.id,
        name: ws.name,
        slug: ws.slug,
        timezone: ws.timezone,
        date,
        today,
        planDue: dueAt(clock, "plan", date),
        eodDue: dueAt(clock, "eod", date),
        isWorkingDay: isWorkingDay(clock, date, holidaySet),
        holidayName: holidayNames.get(`${ws.id}:${date}`) ?? null,
        leave: leaveByDate.get(date) ?? null,
        week: Array.from({ length: 7 }, (_, i) => {
          const day = shiftDateString(date, i + 1 - isoDayOfWeek(date));
          return {
            date: day,
            isWorkingDay: isWorkingDay(clock, day, holidaySet),
            holidayName: holidayNames.get(`${ws.id}:${day}`) ?? null,
          };
        }),
      },
      projects: projectViews,
    });
  }

  return result;
}
