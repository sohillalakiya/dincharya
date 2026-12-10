import { and, asc, desc, eq, ilike, inArray, isNotNull, isNull, ne, not, notInArray, or } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { isOverEstimate } from "@/lib/estimate";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { dayPlans, planEntries, projects, tags, user, workItems, workItemTags } from "@/server/db/schema";
import { getDaysWorked, type ProjectTag } from "@/server/queries/work-items";
import type { WorkItemSummary } from "@/server/queries/today";
import { AppError } from "@/server/result";
import { visibleWorkItem } from "@/server/work-item-visibility";
import type { Actor } from "@/server/session";
import { previousWorkingDay, type WsClock } from "@/server/time";

type Db = ReturnType<typeof createDb>;

/** Each work item's tags, by name, for a batch of ids: one query per batch. Shared by Today's entries, suggestions and search. */
export async function loadTagsByItem(db: Db, workItemIds: string[]): Promise<Map<string, ProjectTag[]>> {
  const byItem = new Map<string, ProjectTag[]>();
  if (workItemIds.length === 0) return byItem;
  const rows = await db
    .select({ workItemId: workItemTags.workItemId, id: tags.id, name: tags.name, color: tags.color })
    .from(workItemTags)
    .innerJoin(tags, eq(workItemTags.tagId, tags.id))
    .where(inArray(workItemTags.workItemId, workItemIds))
    .orderBy(asc(tags.name));
  for (const { workItemId, ...tag } of rows) {
    const list = byItem.get(workItemId) ?? [];
    list.push(tag);
    byItem.set(workItemId, list);
  }
  return byItem;
}

/**
 * Finds the actor's `day_plans` row for `(projectId, date)`, if any, and the set of work item ids
 * already in it — shared by `getSuggestions` (exclude from suggestions) and `searchPlannableItems`
 * (exclude from search results), both of which need the exact same "already in today's plan" set.
 */
async function todaysPlannedItemIds(db: Db, actor: Actor, projectId: string, date: string): Promise<Set<string>> {
  const [plan] = await db
    .select({ id: dayPlans.id })
    .from(dayPlans)
    .where(and(eq(dayPlans.userId, actor.userId), eq(dayPlans.projectId, projectId), eq(dayPlans.date, date)));
  if (!plan) return new Set();

  const entries = await db
    .select({ workItemId: planEntries.workItemId })
    .from(planEntries)
    .where(eq(planEntries.dayPlanId, plan.id));
  return new Set(entries.map((e) => e.workItemId));
}

/**
 * Next-morning suggestions (functionality.md "Suggestions"): the actor's work items that were in
 * their *submitted* plan on `previousWorkingDay(ws, date, holidays)`, are still `in_progress` (the
 * work item's own status, not the plan-entry status), and are not already in today's plan for this
 * project. `ws`/`holidays` are passed in already-computed by `getTodayView`'s per-workspace loop
 * (which already has them), rather than recomputed here — avoids a duplicate `holidays` query per
 * project.
 *
 * (agent's call) No `project.view`/authz check here: `getTodayView` only ever calls this for
 * projects already in `actor.projectRoles` (the actor's own projects), the same trust boundary the
 * rest of `getTodayView`'s per-project mapping already relies on without re-checking `assertCan`.
 */
export async function getSuggestions(
  db: Db,
  actor: Actor,
  { projectId, date, ws, holidays }: { projectId: string; date: string; ws: WsClock; holidays: Set<string> },
): Promise<WorkItemSummary[]> {
  const prevDate = previousWorkingDay(ws, date, holidays);

  const [prevPlan] = await db
    .select({ id: dayPlans.id })
    .from(dayPlans)
    .where(
      and(
        eq(dayPlans.userId, actor.userId),
        eq(dayPlans.projectId, projectId),
        eq(dayPlans.date, prevDate),
        isNotNull(dayPlans.planSubmittedAt),
      ),
    );
  if (!prevPlan) return [];

  const todayItemIds = await todaysPlannedItemIds(db, actor, projectId, date);

  const rows = await db
    .select({ id: workItems.id, number: workItems.number, title: workItems.title, type: workItems.type })
    .from(planEntries)
    .innerJoin(workItems, eq(planEntries.workItemId, workItems.id))
    .where(and(eq(planEntries.dayPlanId, prevPlan.id), eq(workItems.status, "in_progress"), isNull(workItems.deletedAt)))
    .orderBy(asc(workItems.number));

  const suggested = rows.filter((r) => !todayItemIds.has(r.id));
  const tagsByItem = await loadTagsByItem(
    db,
    suggested.map((r) => r.id),
  );
  return suggested.map((r) => ({ ...r, tags: tagsByItem.get(r.id) ?? [] }));
}

/** Loads the project's key and workspace (scoped to the actor's org) and asserts `project.view` — same masking pattern as `work-items.ts`'s `assertProjectView`, plus the `key` that search needs to match `WEB-12`-style queries. */
async function loadProjectForSearch(db: Db, actor: Actor, projectId: string): Promise<{ id: string; key: string; workspaceId: string }> {
  const [project] = await db
    .select({ id: projects.id, key: projects.key, workspaceId: projects.workspaceId })
    .from(projects)
    .where(and(eq(projects.id, projectId), eq(projects.orgId, actor.orgId)));
  if (!project) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "project.view", { type: "project", projectId, workspaceId: project.workspaceId });
  return project;
}

/** A richer shape than `WorkItemSummary`, for the "Pick work item" search (screens.md: "number, title, tags, type, priority, days worked and estimate, and an 'over estimate' badge if it applies"). */
export type PlannableItemSummary = {
  id: string;
  number: number;
  title: string;
  type: string;
  priority: string;
  estimateDays: number;
  daysWorked: number;
  overEstimate: boolean;
  tags: ProjectTag[];
};

const MAX_RESULTS = 20;

/**
 * Searches a project's plannable work items (screens.md "Pick work item"): assigned to the actor or
 * unassigned, status `open` or `in_progress`, not soft-deleted, in `projectId`. `q` matches the
 * project's own key + number (`WEB-12`, case-insensitive on the key), a bare number (`12`), a title
 * word (case-insensitive substring), or a tag name (case-insensitive) — reusing `listWorkItems`'s
 * tag-join pattern. Capped at `MAX_RESULTS`.
 *
 * (agent's call) `date` excludes items already in today's `(actor, projectId, date)` plan: the
 * simplest reading of why it's passed in at all is that an item already added today shouldn't
 * clutter search results (adding it again would just fail `addEntry`'s own "already in today's
 * plan" `VALIDATION`), so this filters it out here instead of making the picker show, then reject, it.
 *
 * (agent's call) An empty/whitespace-only `q` returns `[]` rather than every plannable item — the
 * screen always pairs this with a search box, so there is no "list everything" use case to support.
 */
export async function searchPlannableItems(
  db: Db,
  actor: Actor,
  { projectId, q, date }: { projectId: string; q: string; date: string },
): Promise<PlannableItemSummary[]> {
  const project = await loadProjectForSearch(db, actor, projectId);

  const trimmed = q.trim();
  if (trimmed.length === 0) return [];

  // `WEB-12` matched against this project's own key (case-insensitive); otherwise a bare number.
  let numberMatch: number | null = null;
  const keyNumberMatch = /^([a-zA-Z]+)-(\d+)$/.exec(trimmed);
  if (keyNumberMatch && keyNumberMatch[1].toLowerCase() === project.key.toLowerCase()) {
    numberMatch = Number(keyNumberMatch[2]);
  } else if (/^\d+$/.test(trimmed)) {
    numberMatch = Number(trimmed);
  }

  const tagMatchRows = await db
    .select({ workItemId: workItemTags.workItemId })
    .from(workItemTags)
    .innerJoin(tags, eq(workItemTags.tagId, tags.id))
    .where(and(eq(tags.workspaceId, project.workspaceId), ilike(tags.name, `%${trimmed}%`)));
  const tagMatchedIds = tagMatchRows.map((r) => r.workItemId);

  const matchClauses = [ilike(workItems.title, `%${trimmed}%`)];
  if (numberMatch !== null) matchClauses.push(eq(workItems.number, numberMatch));
  if (tagMatchedIds.length > 0) matchClauses.push(inArray(workItems.id, tagMatchedIds));

  const rows = await db
    .select(plannableColumns)
    .from(workItems)
    .where(
      and(
        eq(workItems.projectId, projectId),
        isNull(workItems.deletedAt),
        inArray(workItems.status, ["open", "in_progress"]),
        or(isNull(workItems.assigneeId), eq(workItems.assigneeId, actor.userId)),
        visibleWorkItem(actor),
        or(...matchClauses),
      ),
    )
    .orderBy(asc(workItems.number));

  const todayItemIds = await todaysPlannedItemIds(db, actor, projectId, date);
  const matched = rows.filter((r) => !todayItemIds.has(r.id)).slice(0, MAX_RESULTS);

  return toPlannableSummaries(db, matched);
}

type PlannableRow = { id: string; number: number; title: string; type: string; priority: string; estimateDays: number };

const plannableColumns = {
  id: workItems.id,
  number: workItems.number,
  title: workItems.title,
  type: workItems.type,
  priority: workItems.priority,
  estimateDays: workItems.estimateDays,
};

/** Adds tags, days worked and the over-estimate flag to plannable rows; the one shape search and "Your open items" share. */
async function toPlannableSummaries(db: Db, rows: PlannableRow[]): Promise<PlannableItemSummary[]> {
  const ids = rows.map((r) => r.id);
  const [tagsByItem, daysWorkedMap] = await Promise.all([loadTagsByItem(db, ids), getDaysWorked(db, ids)]);
  return rows.map((r) => {
    const daysWorked = daysWorkedMap.get(r.id) ?? 0;
    return { ...r, daysWorked, overEstimate: isOverEstimate(daysWorked, r.estimateDays), tags: tagsByItem.get(r.id) ?? [] };
  });
}

/** How many of the actor's own open items Today lists before pointing to the search. */
export const MY_OPEN_ITEMS_LIMIT = 20;

export type MyOpenItems = { items: PlannableItemSummary[]; total: number };

/**
 * "Your open items" under Pick work item on `/today` (user's call, 2026-12-08): the actor's work items
 * in this project that are assigned to them, open or in progress, not deleted and not already in
 * today's plan, newest first. Includes the ones they created from Today with **Create only**, which
 * stay private to them until planned and submitted (`visibleWorkItem` lets the reporter see them).
 * `excludeIds` keeps out what Today already offers as Suggestions. Unassigned items are left to the
 * search. Called by `getTodayView` for the actor's own projects only, like `getSuggestions`.
 */
export async function listMyOpenItems(
  db: Db,
  actor: Actor,
  { projectId, date, excludeIds = [] }: { projectId: string; date: string; excludeIds?: string[] },
): Promise<MyOpenItems> {
  const skip = [...(await todaysPlannedItemIds(db, actor, projectId, date)), ...excludeIds];
  const rows = await db
    .select(plannableColumns)
    .from(workItems)
    .where(
      and(
        eq(workItems.projectId, projectId),
        isNull(workItems.deletedAt),
        inArray(workItems.status, ["open", "in_progress"]),
        eq(workItems.assigneeId, actor.userId),
        // An offer still waiting on "Assigned to you" shows there instead (F1).
        not(pendingOffer(actor)),
        visibleWorkItem(actor),
        skip.length > 0 ? notInArray(workItems.id, skip) : undefined,
      ),
    )
    .orderBy(desc(workItems.number));
  return { items: await toPlannableSummaries(db, rows.slice(0, MY_OPEN_ITEMS_LIMIT)), total: rows.length };
}

/**
 * Someone else assigned the item to the actor and they haven't answered yet (Add to plan or Not now):
 * what "Assigned to you" lists (F1, user's call 2026-12-10). Items assigned before 2026-12-10 have no
 * `assigned_by`, so they are never offered.
 */
function pendingOffer(actor: Actor) {
  return and(
    eq(workItems.assigneeId, actor.userId),
    isNotNull(workItems.assignedBy),
    ne(workItems.assignedBy, actor.userId),
    isNull(workItems.assigneeAckAt),
  )!;
}

export type AssignedToMeItem = PlannableItemSummary & { assignedByName: string };

/**
 * "Assigned to you" on `/today` (F1): open or in-progress items in this project that someone else
 * assigned to the actor and they haven't answered yet, not in today's plan, newest first, at most
 * `MY_OPEN_ITEMS_LIMIT`. Each says who assigned it. Shown whatever the day (owner's default).
 */
export async function listAssignedToMe(
  db: Db,
  actor: Actor,
  { projectId, date }: { projectId: string; date: string },
): Promise<AssignedToMeItem[]> {
  const skip = [...(await todaysPlannedItemIds(db, actor, projectId, date))];
  const assigner = alias(user, "assigner");
  const rows = await db
    .select({ ...plannableColumns, assignedByName: assigner.name })
    .from(workItems)
    .innerJoin(assigner, eq(workItems.assignedBy, assigner.id))
    .where(
      and(
        eq(workItems.projectId, projectId),
        isNull(workItems.deletedAt),
        inArray(workItems.status, ["open", "in_progress"]),
        pendingOffer(actor),
        visibleWorkItem(actor),
        skip.length > 0 ? notInArray(workItems.id, skip) : undefined,
      ),
    )
    .orderBy(desc(workItems.number))
    .limit(MY_OPEN_ITEMS_LIMIT);
  const byId = new Map(rows.map((r) => [r.id, r.assignedByName]));
  const summaries = await toPlannableSummaries(db, rows);
  return summaries.map((item) => ({ ...item, assignedByName: byId.get(item.id) ?? "" }));
}

export type AssignedByMeItem = { id: string; number: number; title: string; status: "open" | "in_progress"; assigneeName: string };

/**
 * "Assigned by you" on `/today` (F1, user's call 2026-12-10): open or in-progress items in this
 * project the actor reported and someone else is assigned to, newest first, at most
 * `MY_OPEN_ITEMS_LIMIT`. Read-only: each belongs in its assignee's plan.
 */
export async function listAssignedByMe(db: Db, actor: Actor, { projectId }: { projectId: string }): Promise<AssignedByMeItem[]> {
  const assignee = alias(user, "assignee");
  const rows = await db
    .select({
      id: workItems.id,
      number: workItems.number,
      title: workItems.title,
      status: workItems.status,
      assigneeName: assignee.name,
    })
    .from(workItems)
    .innerJoin(assignee, eq(workItems.assigneeId, assignee.id))
    .where(
      and(
        eq(workItems.projectId, projectId),
        eq(workItems.reporterId, actor.userId),
        ne(workItems.assigneeId, actor.userId),
        isNull(workItems.deletedAt),
        inArray(workItems.status, ["open", "in_progress"]),
        visibleWorkItem(actor),
      ),
    )
    .orderBy(desc(workItems.number))
    .limit(MY_OPEN_ITEMS_LIMIT);
  return rows.map((r) => ({ ...r, status: r.status as AssignedByMeItem["status"] }));
}
