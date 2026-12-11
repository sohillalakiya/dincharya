import { and, asc, countDistinct, desc, eq, inArray, isNotNull, isNull, notInArray, or, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { effectiveEntryStatus, effectiveEodNote, loadHolidaySet } from "@/lib/day-lock";
import { isOverEstimate } from "@/lib/estimate";
import { ASSIGNEE_MINE, ASSIGNEE_NONE } from "@/lib/links";
import { assertCan, can } from "@/server/authz";
import type { createDb } from "@/server/db";
import {
  blockers,
  dayPlans,
  planEntries,
  projectMembers,
  projects,
  tags,
  user,
  workItemNotes,
  workItemPriorityEnum,
  workItems,
  workItemStatusEnum,
  workItemTags,
  workItemTypeEnum,
  workspaces,
} from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";
import { isLocked, type WsClock } from "@/server/time";
import { canDeleteWorkItem } from "@/server/work-item-permissions";
import { visibleWorkItem } from "@/server/work-item-visibility";
import { getProjectByKey } from "./projects";

type Db = ReturnType<typeof createDb>;

export type WorkItemType = (typeof workItemTypeEnum.enumValues)[number];
export type WorkItemPriority = (typeof workItemPriorityEnum.enumValues)[number];
type WorkItemStatus = (typeof workItemStatusEnum.enumValues)[number];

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

/** Loads the project's workspaceId (scoped to the actor's org) and asserts `project.view`; `NOT_FOUND` otherwise. */
async function assertProjectView(db: Db, actor: Actor, projectId: string): Promise<{ workspaceId: string }> {
  const [project] = await db
    .select({ workspaceId: projects.workspaceId })
    .from(projects)
    .where(and(eq(projects.id, projectId), eq(projects.orgId, actor.orgId)));
  if (!project) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "project.view", { type: "project", projectId, workspaceId: project.workspaceId });
  return project;
}

export type ActiveProjectMember = { userId: string; name: string; email: string };

/** Active members of a project, ordered by name — the assignee picker on the work items page (`project.view`). */
export async function listActiveProjectMembers(db: Db, actor: Actor, projectId: string): Promise<ActiveProjectMember[]> {
  await assertProjectView(db, actor, projectId);

  return db
    .select({ userId: user.id, name: user.name, email: user.email })
    .from(projectMembers)
    .innerJoin(user, eq(projectMembers.userId, user.id))
    .where(and(eq(projectMembers.projectId, projectId), isNull(projectMembers.removedAt)))
    .orderBy(asc(user.name));
}

export type ProjectTag = { id: string; name: string; color: string };

/** Every tag in the project's workspace, ordered by name — the tags filter on the work items page (`project.view`). */
export async function listProjectTags(db: Db, actor: Actor, projectId: string): Promise<ProjectTag[]> {
  const { workspaceId } = await assertProjectView(db, actor, projectId);

  return db
    .select({ id: tags.id, name: tags.name, color: tags.color })
    .from(tags)
    .where(eq(tags.workspaceId, workspaceId))
    .orderBy(asc(tags.name));
}

export type WorkItemListFilters = {
  types?: WorkItemType[];
  statuses?: WorkItemStatus[];
  /** A user id, `ASSIGNEE_MINE` (the actor's own items plus unassigned ones) or `ASSIGNEE_NONE` (unassigned only). */
  assigneeId?: string;
  priorities?: WorkItemPriority[];
  tagIds?: string[];
  overEstimateOnly?: boolean;
  /**
   * Created on or after / on or before these `yyyy-MM-dd` days, read in the workspace's timezone
   * (user's call, 2026-12-08). Either end may be left open.
   */
  createdFrom?: string;
  createdTo?: string;
};

export type WorkItemListRow = {
  id: string;
  number: number;
  title: string;
  type: WorkItemType;
  priority: WorkItemPriority;
  status: WorkItemStatus;
  assigneeId: string | null;
  assigneeName: string | null;
  estimateDays: number;
  daysWorked: number;
  overEstimate: boolean;
  tags: ProjectTag[];
  description: string;
  /** Whether the actor may edit its fields (`workItem.edit`): its reporter, leads, WS admins, the Super Admin. */
  canEdit: boolean;
  /** Whether the actor may change its tags (`workItem.tag`): any project member or WS admin. */
  canTag: boolean;
  /** Whether the actor may delete it (`canDeleteWorkItem`): its reporter, leads, admins. */
  canDelete: boolean;
  /** Created from Today and not yet in a submitted plan: only its creator sees it (`visibleWorkItem`). */
  notSubmitted: boolean;
};

/**
 * Work items of a project, defaulting to open/in-progress items only (deleted items are always
 * excluded). Does its own `project.view` check (defense-in-depth, same style as
 * `listProjectMembers`). `getDaysWorked` is called once for all matched rows, and
 * `overEstimateOnly` is applied in application code against the computed flag.
 */
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** The ids in `ids` that are tags of this workspace now; anything else from the URL is dropped. */
async function existingTagIds(db: Db, workspaceId: string, ids: string[]): Promise<string[]> {
  const candidates = ids.filter((id) => UUID.test(id));
  if (candidates.length === 0) return [];
  const rows = await db
    .select({ id: tags.id })
    .from(tags)
    .where(and(inArray(tags.id, candidates), eq(tags.workspaceId, workspaceId)));
  return rows.map((r) => r.id);
}

export async function listWorkItems(
  db: Db,
  actor: Actor,
  projectId: string,
  filters: WorkItemListFilters = {},
): Promise<WorkItemListRow[]> {
  const project = { id: projectId, ...(await assertProjectView(db, actor, projectId)) };

  const conditions = [eq(workItems.projectId, projectId), isNull(workItems.deletedAt), visibleWorkItem(actor)];
  if (filters.statuses && filters.statuses.length > 0) {
    conditions.push(inArray(workItems.status, filters.statuses));
  } else {
    conditions.push(notInArray(workItems.status, ["done", "cancelled"]));
  }
  if (filters.types && filters.types.length > 0) conditions.push(inArray(workItems.type, filters.types));
  if (filters.priorities && filters.priorities.length > 0) conditions.push(inArray(workItems.priority, filters.priorities));
  if (filters.assigneeId === ASSIGNEE_MINE) {
    conditions.push(or(eq(workItems.assigneeId, actor.userId), isNull(workItems.assigneeId))!);
  } else if (filters.assigneeId === ASSIGNEE_NONE) {
    conditions.push(isNull(workItems.assigneeId));
  } else if (filters.assigneeId) {
    conditions.push(eq(workItems.assigneeId, filters.assigneeId));
  }
  if (filters.createdFrom || filters.createdTo) {
    // A day means the workspace's local day, as everywhere else in the app.
    const [ws] = await db.select({ timezone: workspaces.timezone }).from(workspaces).where(eq(workspaces.id, project.workspaceId));
    const createdDay = sql`(${workItems.createdAt} at time zone ${ws.timezone})::date`;
    if (filters.createdFrom) conditions.push(sql`${createdDay} >= ${filters.createdFrom}::date`);
    if (filters.createdTo) conditions.push(sql`${createdDay} <= ${filters.createdTo}::date`);
  }

  const rows = await db
    .select({
      id: workItems.id,
      number: workItems.number,
      title: workItems.title,
      description: workItems.description,
      type: workItems.type,
      priority: workItems.priority,
      status: workItems.status,
      assigneeId: workItems.assigneeId,
      assigneeName: user.name,
      estimateDays: workItems.estimateDays,
      reporterId: workItems.reporterId,
      sharedAt: workItems.sharedAt,
    })
    .from(workItems)
    .leftJoin(user, eq(workItems.assigneeId, user.id))
    .where(and(...conditions))
    .orderBy(asc(workItems.number));

  // Only tags that still exist in this workspace: one deleted since the URL was made is dropped
  // rather than emptying the list with no chip left to remove (B1).
  const tagIds = await existingTagIds(db, project.workspaceId, filters.tagIds ?? []);
  let matched = rows;
  if (tagIds.length > 0 && rows.length > 0) {
    const tagMatches = await db
      .select({ workItemId: workItemTags.workItemId })
      .from(workItemTags)
      .where(and(inArray(workItemTags.workItemId, rows.map((r) => r.id)), inArray(workItemTags.tagId, tagIds)));
    const matchedIds = new Set(tagMatches.map((t) => t.workItemId));
    matched = rows.filter((r) => matchedIds.has(r.id));
  }

  const tagsByItem = new Map<string, ProjectTag[]>();
  if (matched.length > 0) {
    const tagRows = await db
      .select({ workItemId: workItemTags.workItemId, id: tags.id, name: tags.name, color: tags.color })
      .from(workItemTags)
      .innerJoin(tags, eq(workItemTags.tagId, tags.id))
      .where(inArray(workItemTags.workItemId, matched.map((r) => r.id)));
    for (const row of tagRows) {
      const list = tagsByItem.get(row.workItemId) ?? [];
      list.push({ id: row.id, name: row.name, color: row.color });
      tagsByItem.set(row.workItemId, list);
    }
  }

  const daysWorkedMap = await getDaysWorked(db, matched.map((r) => r.id));

  const result = matched.map(({ reporterId, sharedAt, ...r }) => {
    const daysWorked = daysWorkedMap.get(r.id) ?? 0;
    const editable = canDeleteWorkItem(actor, project, { reporterId, assigneeId: r.assigneeId });
    return {
      ...r,
      daysWorked,
      overEstimate: isOverEstimate(daysWorked, r.estimateDays),
      tags: tagsByItem.get(r.id) ?? [],
      canEdit: editable,
      // Per item since F2: a member tags only items they reported, are assigned, or nobody is.
      canTag: can(actor, "workItem.tag", {
        type: "workItem",
        projectId: project.id,
        workspaceId: project.workspaceId,
        reporterId,
        assigneeId: r.assigneeId,
      }),
      canDelete: editable,
      notSubmitted: sharedAt === null,
    };
  });

  return filters.overEstimateOnly ? result.filter((r) => r.overEstimate) : result;
}

export type WorkItemDailyLogRow = {
  date: string;
  memberName: string;
  todayNote: string | null;
  eodStatus: string;
  eodNote: string | null;
  itemCompleted: boolean;
};

export type WorkItemNoteRow = {
  id: string;
  kind: string;
  body: string;
  oldEstimateDays: number | null;
  newEstimateDays: number | null;
  authorId: string;
  authorName: string;
  createdAt: Date;
};

/** One `blockers` row (Task 6.4), open or resolved. */
export type BlockerRow = {
  id: string;
  description: string;
  raisedBy: string;
  raisedByName: string;
  raisedAt: Date;
  resolvedAt: Date | null;
  resolvedBy: string | null;
  resolvedByName: string | null;
};

export type WorkItemDetail = {
  id: string;
  /** Created from Today and not yet in a submitted plan: only its creator can open it. */
  notSubmitted: boolean;
  workspaceId: string;
  number: number;
  title: string;
  description: string;
  type: WorkItemType;
  priority: WorkItemPriority;
  status: WorkItemStatus;
  assigneeId: string | null;
  assigneeName: string | null;
  reporterId: string;
  reporterName: string;
  estimateDays: number;
  originalEstimateDays: number | null;
  daysWorked: number;
  overEstimate: boolean;
  completedAt: Date | null;
  tags: ProjectTag[];
  dailyLog: WorkItemDailyLogRow[];
  notes: WorkItemNoteRow[];
  blockers: BlockerRow[];
};

/**
 * The full detail of one work item, resolved by `(wsSlug, key, number)`. Reuses `getProjectByKey`
 * (which throws `NOT_FOUND` for a project outside the actor's org or sight), so an item in another
 * project is `NOT_FOUND` before the item itself is even looked up. Missing or deleted is also
 * `NOT_FOUND`. `blockers` (Task 6.4) are open and resolved alike, newest first.
 *
 * `now` drives the day lock on `dailyLog`'s rows (`effectiveEntryStatus`/`effectiveEodNote`): this
 * is the one read that actually shows old, lockable dates, unlike `getTodayView`'s always-current
 * day. Callers (the work item detail page) pass `new Date()`.
 */
export async function getWorkItemDetail(
  db: Db,
  actor: Actor,
  wsSlug: string,
  key: string,
  number: number,
  now: Date,
): Promise<WorkItemDetail> {
  const project = await getProjectByKey(db, actor, wsSlug, key);

  const [wsRow] = await db.select().from(workspaces).where(eq(workspaces.id, project.workspaceId));
  if (!wsRow) throw new AppError("NOT_FOUND", "Not found");
  const clock: WsClock = wsRow;
  const holidaySet = await loadHolidaySet(db, project.workspaceId);

  const reporter = alias(user, "reporter");
  const assignee = alias(user, "assignee");
  const raiser = alias(user, "raiser");
  const resolver = alias(user, "resolver");

  const [item] = await db
    .select({
      id: workItems.id,
      number: workItems.number,
      title: workItems.title,
      description: workItems.description,
      type: workItems.type,
      priority: workItems.priority,
      status: workItems.status,
      assigneeId: workItems.assigneeId,
      assigneeName: assignee.name,
      reporterId: workItems.reporterId,
      reporterName: reporter.name,
      estimateDays: workItems.estimateDays,
      originalEstimateDays: workItems.originalEstimateDays,
      completedAt: workItems.completedAt,
      sharedAt: workItems.sharedAt,
    })
    .from(workItems)
    .innerJoin(reporter, eq(workItems.reporterId, reporter.id))
    .leftJoin(assignee, eq(workItems.assigneeId, assignee.id))
    .where(
      and(eq(workItems.projectId, project.id), eq(workItems.number, number), isNull(workItems.deletedAt), visibleWorkItem(actor)),
    );
  if (!item) throw new AppError("NOT_FOUND", "Not found");

  const [daysWorkedMap, tagRows, dailyLogRows, noteRows, blockerRows] = await Promise.all([
    getDaysWorked(db, [item.id]),
    db
      .select({ id: tags.id, name: tags.name, color: tags.color })
      .from(workItemTags)
      .innerJoin(tags, eq(workItemTags.tagId, tags.id))
      .where(eq(workItemTags.workItemId, item.id))
      .orderBy(asc(tags.name)),
    db
      .select({
        date: dayPlans.date,
        memberName: user.name,
        todayNote: planEntries.todayNote,
        eodStatus: planEntries.status,
        eodNote: planEntries.eodNote,
        itemCompleted: planEntries.itemCompleted,
      })
      .from(planEntries)
      .innerJoin(dayPlans, eq(planEntries.dayPlanId, dayPlans.id))
      .innerJoin(user, eq(dayPlans.userId, user.id))
      .where(and(eq(planEntries.workItemId, item.id), isNotNull(dayPlans.planSubmittedAt)))
      .orderBy(asc(dayPlans.date), asc(user.name)),
    db
      .select({
        id: workItemNotes.id,
        kind: workItemNotes.kind,
        body: workItemNotes.body,
        oldEstimateDays: workItemNotes.oldEstimateDays,
        newEstimateDays: workItemNotes.newEstimateDays,
        authorId: workItemNotes.authorId,
        authorName: user.name,
        createdAt: workItemNotes.createdAt,
      })
      .from(workItemNotes)
      .innerJoin(user, eq(workItemNotes.authorId, user.id))
      .where(and(eq(workItemNotes.workItemId, item.id), isNull(workItemNotes.deletedAt)))
      .orderBy(desc(workItemNotes.createdAt)),
    db
      .select({
        id: blockers.id,
        description: blockers.description,
        raisedBy: blockers.raisedBy,
        raisedByName: raiser.name,
        raisedAt: blockers.raisedAt,
        resolvedAt: blockers.resolvedAt,
        resolvedBy: blockers.resolvedBy,
        resolvedByName: resolver.name,
      })
      .from(blockers)
      .innerJoin(raiser, eq(blockers.raisedBy, raiser.id))
      .leftJoin(resolver, eq(blockers.resolvedBy, resolver.id))
      .where(eq(blockers.workItemId, item.id))
      .orderBy(desc(blockers.raisedAt)),
  ]);

  const daysWorked = daysWorkedMap.get(item.id) ?? 0;

  const dailyLog = dailyLogRows.map((row) => {
    const locked = isLocked(clock, row.date, holidaySet, now);
    return {
      ...row,
      eodStatus: effectiveEntryStatus(row.eodStatus, locked),
      eodNote: effectiveEodNote(row.eodStatus, row.eodNote, locked),
    };
  });

  const { sharedAt, ...fields } = item;
  return {
    ...fields,
    notSubmitted: sharedAt === null,
    workspaceId: project.workspaceId,
    daysWorked,
    overEstimate: isOverEstimate(daysWorked, item.estimateDays),
    tags: tagRows,
    dailyLog,
    notes: noteRows,
    blockers: blockerRows,
  };
}
