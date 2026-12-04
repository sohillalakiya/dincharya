import { and, asc, eq, inArray, isNull } from "drizzle-orm";
import { effectiveEntryStatus, effectiveEodNote } from "@/lib/day-lock";
import { isOverEstimate } from "@/lib/estimate";
import type { createDb } from "@/server/db";
import { dayPlans, holidays, planEntries, projects, workItems, workspaces } from "@/server/db/schema";
import { getSuggestions } from "@/server/queries/plannable";
import { getDaysWorked } from "@/server/queries/work-items";
import type { Actor } from "@/server/session";
import { dueAt, isLocked, isWorkingDay, localDate, type WsClock } from "@/server/time";

type Db = ReturnType<typeof createDb>;

/** The `day_plans` row for one project/date, or `null` when none has been started yet. */
export type DayPlanSummary = {
  id: string;
  noWork: boolean;
  planSubmittedAt: Date | null;
  eodSubmittedAt: Date | null;
  latePlan: boolean;
};

/**
 * One planned work item for the day, from `plan_entries` joined to its work item for `title` (and,
 * since Task 6.1, `estimateDays`/`daysWorked`/`overEstimate` — the EOD form needs these to show its
 * overrun fields only for an over-estimate item). `eodNote`/`itemCompleted` let the EOD form
 * pre-fill an edit from the entry's current saved values.
 */
export type EntryView = {
  id: string;
  workItemId: string;
  title: string;
  position: number;
  status: string;
  todayNote: string | null;
  eodNote: string | null;
  itemCompleted: boolean;
  estimateDays: number;
  daysWorked: number;
  overEstimate: boolean;
};

/** A work item offered as a one-click addition to today's plan (`getSuggestions`, in `plannable.ts`). */
export type WorkItemSummary = {
  id: string;
  number: number;
  title: string;
  type: string;
};

export type TodayProjectView = {
  project: { id: string; name: string; key: string };
  dayPlan: DayPlanSummary | null;
  entries: EntryView[];
  suggestions: WorkItemSummary[];
};

export type TodayWorkspaceView = {
  workspace: {
    id: string;
    name: string;
    slug: string;
    date: string;
    planDue: Date;
    eodDue: Date;
    isWorkingDay: boolean;
  };
  projects: TodayProjectView[];
};

export type TodayView = TodayWorkspaceView[];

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
export async function getTodayView(db: Db, actor: Actor, now: Date): Promise<TodayView> {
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
  for (const row of holidayRows) {
    const set = holidaysByWorkspace.get(row.workspaceId) ?? new Set<string>();
    set.add(row.date);
    holidaysByWorkspace.set(row.workspaceId, set);
  }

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
    const date = localDate(clock, now);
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
              title: workItems.title,
              position: planEntries.position,
              status: planEntries.status,
              todayNote: planEntries.todayNote,
              eodNote: planEntries.eodNote,
              itemCompleted: planEntries.itemCompleted,
              estimateDays: workItems.estimateDays,
            })
            .from(planEntries)
            .innerJoin(workItems, eq(planEntries.workItemId, workItems.id))
            .where(inArray(planEntries.dayPlanId, dayPlanIds))
            .orderBy(asc(planEntries.position));

    const daysWorkedMap = await getDaysWorked(
      db,
      entryRows.map((r) => r.workItemId),
    );

    const entriesByDayPlan = new Map<string, EntryView[]>();
    for (const row of entryRows) {
      const list = entriesByDayPlan.get(row.dayPlanId) ?? [];
      const daysWorked = daysWorkedMap.get(row.workItemId) ?? 0;
      list.push({
        id: row.id,
        workItemId: row.workItemId,
        title: row.title,
        position: row.position,
        status: effectiveEntryStatus(row.status, locked),
        todayNote: row.todayNote,
        eodNote: effectiveEodNote(row.status, row.eodNote, locked),
        itemCompleted: row.itemCompleted,
        estimateDays: row.estimateDays,
        daysWorked,
        overEstimate: isOverEstimate(daysWorked, row.estimateDays),
      });
      entriesByDayPlan.set(row.dayPlanId, list);
    }

    const projectViews: TodayProjectView[] = [];
    for (const p of wsProjects) {
      const dp = dayPlanByProject.get(p.id);
      const suggestions = await getSuggestions(db, actor, { projectId: p.id, date, ws: clock, holidays: holidaySet });
      projectViews.push({
        project: { id: p.id, name: p.name, key: p.key },
        dayPlan: dp
          ? {
              id: dp.id,
              noWork: dp.noWork,
              planSubmittedAt: dp.planSubmittedAt,
              eodSubmittedAt: dp.eodSubmittedAt,
              latePlan: dp.latePlan,
            }
          : null,
        entries: dp ? (entriesByDayPlan.get(dp.id) ?? []) : [],
        suggestions,
      });
    }

    result.push({
      workspace: {
        id: ws.id,
        name: ws.name,
        slug: ws.slug,
        date,
        planDue: dueAt(clock, "plan", date),
        eodDue: dueAt(clock, "eod", date),
        isWorkingDay: isWorkingDay(clock, date, holidaySet),
      },
      projects: projectViews,
    });
  }

  return result;
}
