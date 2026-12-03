import { and, asc, eq, inArray, isNull } from "drizzle-orm";
import type { createDb } from "@/server/db";
import { dayPlans, holidays, projects, workspaces } from "@/server/db/schema";
import type { Actor } from "@/server/session";
import { dueAt, isWorkingDay, localDate, type WsClock } from "@/server/time";

type Db = ReturnType<typeof createDb>;

/** The `day_plans` row for one project/date, or `null` when none has been started yet. */
export type DayPlanSummary = {
  id: string;
  noWork: boolean;
  planSubmittedAt: Date | null;
  eodSubmittedAt: Date | null;
};

/**
 * One planned work item for the day. Always `[]` for now — Task 5.2 fills this in from
 * `plan_entries` joined to its work item.
 */
export type EntryView = {
  id: string;
  workItemId: string;
  title: string;
  position: number;
  status: string;
  todayNote: string | null;
};

/**
 * A work item offered as a one-click addition to today's plan. Always `[]` for now — Task 5.4
 * extends `getTodayView` to compute real suggestions and adds the picker UI.
 */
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

    const projectViews: TodayProjectView[] = wsProjects.map((p) => {
      const dp = dayPlanByProject.get(p.id);
      return {
        project: { id: p.id, name: p.name, key: p.key },
        dayPlan: dp
          ? { id: dp.id, noWork: dp.noWork, planSubmittedAt: dp.planSubmittedAt, eodSubmittedAt: dp.eodSubmittedAt }
          : null,
        entries: [],
        suggestions: [],
      };
    });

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
