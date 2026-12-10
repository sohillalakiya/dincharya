import { and, eq, inArray, isNull, sql } from "drizzle-orm";
import { z } from "zod";
import { workItemLink } from "@/lib/links";
import { createWorkItemSchema, requiredTagsField, updateWorkItemSchema } from "@/lib/validation/work-items";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { dayPlans, planEntries, projectMembers, projects, workItems, workspaces } from "@/server/db/schema";
import { actorName, notify } from "@/server/notify";
import { AppError } from "@/server/result";
import { shareWorkItems, visibleWorkItem } from "@/server/work-item-visibility";
import { reopenEmptiedPlans } from "./plan-reopen";
import { distinctTagNames, replaceItemTags } from "./tag-names";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

// `createWorkItemSchema` (Task 4.1) plus the literal `source` the create form/flow always sends.
// Not a change to `createWorkItemSchema` itself — composed here, exported so the action wrapper
// (which must validate the same shape at the Server Action boundary) reuses this instead of
// redefining it.
export const createWorkItemWithSourceSchema = createWorkItemSchema.extend({
  source: z.enum(["list", "today"]),
});

/** The create form's Server Action shape: as above, with at least one tag required. */
export const createWorkItemActionSchema = createWorkItemWithSourceSchema.extend({ tags: requiredTagsField });

/**
 * Creates a work item with the next per-project number and notifies the assignee (R3). Requires
 * `workItem.create` on the item's project, and `workItem.tag` when `tags` are given: they are
 * attached in the same transaction, so the item never exists without the tags it was created with.
 * `source: 'today'` forces the assignee to the creator
 * (no notification, self-assignment is always suppressed); `source: 'list'` uses the input's
 * `assigneeId` (must be an active project member, R9) or none.
 */
export async function createWorkItem(
  db: Db,
  actor: Actor,
  input: unknown,
): Promise<{ id: string; number: number }> {
  const parsed = createWorkItemWithSourceSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { projectId, type, title, description, priority, estimateDays, source } = parsed.data;
  // Checked before anything is written, so a bad tag name creates nothing.
  const tagNames = distinctTagNames(parsed.data.tags ?? []);

  return db.transaction(async (tx) => {
    const [project] = await tx
      .select({
        id: projects.id,
        orgId: projects.orgId,
        workspaceId: projects.workspaceId,
        key: projects.key,
        wsSlug: workspaces.slug,
      })
      .from(projects)
      .innerJoin(workspaces, eq(projects.workspaceId, workspaces.id))
      .where(and(eq(projects.id, projectId), eq(projects.orgId, actor.orgId)));
    if (!project) throw new AppError("NOT_FOUND", "Not found");

    assertCan(actor, "workItem.create", {
      type: "project",
      projectId: project.id,
      workspaceId: project.workspaceId,
    });
    if (tagNames.length > 0) {
      assertCan(actor, "workItem.tag", { type: "project", projectId: project.id, workspaceId: project.workspaceId });
    }

    // From Today the assignee defaults to the creator; the Work items form may leave it unassigned.
    // Any active project member may be picked either way (F1, user's call 2026-12-10).
    const assigneeId = parsed.data.assigneeId ?? (source === "today" ? actor.userId : null);
    if (assigneeId) await assertActiveProjectMember(tx, project.id, assigneeId);
    const forSomeoneElse = assigneeId !== null && assigneeId !== actor.userId;

    const [{ next }] = await tx
      .update(projects)
      .set({ nextItemNumber: sql`${projects.nextItemNumber} + 1` })
      .where(eq(projects.id, project.id))
      .returning({ next: projects.nextItemNumber });
    const number = next - 1;

    const [row] = await tx
      .insert(workItems)
      .values({
        orgId: project.orgId,
        projectId: project.id,
        number,
        type,
        title,
        description,
        priority,
        status: "open",
        assigneeId,
        assignedBy: assigneeId ? actor.userId : null,
        reporterId: actor.userId,
        estimateDays,
        originalEstimateDays: estimateDays,
        // From Today: private to its creator until it is in a submitted plan (`work-item-visibility.ts`),
        // unless it is for someone else, who has to see it to plan it.
        sharedAt: source === "today" && !forSomeoneElse ? null : new Date(),
      })
      .returning({ id: workItems.id });

    if (tagNames.length > 0) {
      await replaceItemTags(tx, { orgId: project.orgId, workspaceId: project.workspaceId, workItemId: row.id }, tagNames);
    }

    if (forSomeoneElse) {
      await notify(tx, {
        orgId: project.orgId,
        recipientIds: [assigneeId],
        type: "work_item_assigned",
        payload: { workItemId: row.id, projectKey: project.key, number, title, actorName: await actorName(tx, actor.userId) },
        link: workItemLink(project.wsSlug, project.key, number),
      });
    }

    return { id: row.id, number };
  });
}

// Task 4.5 schemas, composed alongside the service functions that use them (same precedent as
// `createWorkItemWithSourceSchema`): the action wrapper in `src/server/actions/work-items.ts` reuses
// these directly rather than redefining them in `src/lib/validation/work-items.ts`.
export const changeStatusSchema = z.object({
  id: z.string(),
  to: z.enum(["in_progress", "done", "reopen"]),
});
export type ChangeStatusInput = z.infer<typeof changeStatusSchema>;

export const changeAssigneeSchema = z.object({
  id: z.string(),
  assigneeId: z.string().nullable(),
});
export type ChangeAssigneeInput = z.infer<typeof changeAssigneeSchema>;

export const workItemIdSchema = z.object({ id: z.string() });
export type WorkItemIdInput = z.infer<typeof workItemIdSchema>;

/**
 * Loads a work item joined to its project and workspace, scoped to the actor's org, excluding
 * soft-deleted items — enough to build both the `{type:"project",...}` and `{type:"workItem",...}`
 * authz resources (plus `wsSlug`/`projectKey`/`number` for a notification link) without a second
 * query. `NOT_FOUND` if missing, deleted, outside the actor's org, or still private to someone else
 * (`visibleWorkItem`).
 *
 * Also carries the workspace's clock fields (`timezone`/`workingDays`/`planDueTime`/`eodDueTime`,
 * i.e. enough to assign to a `WsClock`) since the workspace row is already joined in here — added
 * in Task 6.4 so `raiseBlocker` can compute `localDate(ws, now)` without a second, differently-shaped
 * "load work item" helper (agent's call, per that task's brief).
 */
export async function loadWorkItemForActor(db: Db, actor: Actor, workItemId: string) {
  const [row] = await db
    .select({
      id: workItems.id,
      number: workItems.number,
      title: workItems.title,
      status: workItems.status,
      projectId: workItems.projectId,
      workspaceId: projects.workspaceId,
      reporterId: workItems.reporterId,
      assigneeId: workItems.assigneeId,
      estimateDays: workItems.estimateDays,
      sharedAt: workItems.sharedAt,
      wsSlug: workspaces.slug,
      projectKey: projects.key,
      timezone: workspaces.timezone,
      workingDays: workspaces.workingDays,
      planDueTime: workspaces.planDueTime,
      eodDueTime: workspaces.eodDueTime,
    })
    .from(workItems)
    .innerJoin(projects, eq(workItems.projectId, projects.id))
    .innerJoin(workspaces, eq(projects.workspaceId, workspaces.id))
    .where(
      and(eq(workItems.id, workItemId), eq(workItems.orgId, actor.orgId), isNull(workItems.deletedAt), visibleWorkItem(actor)),
    );
  if (!row) throw new AppError("NOT_FOUND", "Not found");
  return row;
}

/** "in_progress" if the item has any `plan_entries` row (submitted or not), else "open" (R4) — shared by `changeStatus`'s "reopen" and `uncancelWorkItem`. */
async function statusAfterReopen(db: Db, workItemId: string): Promise<"in_progress" | "open"> {
  const [entry] = await db.select({ id: planEntries.id }).from(planEntries).where(eq(planEntries.workItemId, workItemId)).limit(1);
  return entry ? "in_progress" : "open";
}

/** Throws `VALIDATION` unless `userId` is an active `project_members` row for `projectId` (R9). */
async function assertActiveProjectMember(db: Pick<Db, "select">, projectId: string, userId: string): Promise<void> {
  const [membership] = await db
    .select({ id: projectMembers.id })
    .from(projectMembers)
    .where(and(eq(projectMembers.projectId, projectId), eq(projectMembers.userId, userId), isNull(projectMembers.removedAt)));
  if (!membership) throw new AppError("VALIDATION", "Assignee must be an active member of this project");
}

/**
 * Changes a work item's status. Requires `workItem.changeStatus` (any project member, not just the
 * reporter). `to: "done"` sets `completed_at`; `to: "in_progress"` is a direct manual start/restart
 * and clears `completed_at`; `to: "reopen"` is only valid from `done` (`VALIDATION` otherwise) and
 * resolves to `in_progress` or `open` depending on whether the item has any `plan_entries` row (R4),
 * clearing `completed_at` either way.
 */
export async function changeStatus(db: Db, actor: Actor, input: unknown) {
  const parsed = changeStatusSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { id, to } = parsed.data;

  const item = await loadWorkItemForActor(db, actor, id);
  assertCan(actor, "workItem.changeStatus", {
    type: "workItem",
    projectId: item.projectId,
    workspaceId: item.workspaceId,
    reporterId: item.reporterId,
    assigneeId: item.assigneeId,
  });

  // A cancelled item has to be un-cancelled first (`uncancelWorkItem`); only the UI hid these before (B10).
  if (item.status === "cancelled" && (to === "done" || to === "in_progress")) {
    throw new AppError("VALIDATION", "Un-cancel the item first");
  }

  if (to === "done") {
    const [row] = await db
      .update(workItems)
      .set({ status: "done", completedAt: new Date(), updatedAt: new Date() })
      .where(eq(workItems.id, id))
      .returning();
    return row;
  }

  if (to === "in_progress") {
    const [row] = await db
      .update(workItems)
      .set({ status: "in_progress", completedAt: null, updatedAt: new Date() })
      .where(eq(workItems.id, id))
      .returning();
    return row;
  }

  // to === "reopen": the done -> active transition specifically (un-cancelling is a separate function).
  if (item.status !== "done") throw new AppError("VALIDATION", "Only a done item can be reopened");
  const status = await statusAfterReopen(db, id);
  const [row] = await db
    .update(workItems)
    .set({ status, completedAt: null, updatedAt: new Date() })
    .where(eq(workItems.id, id))
    .returning();
  return row;
}

/**
 * Changes a work item's assignee. Requires `workItem.assign` (any project member, including
 * assigning to themselves). A non-null `assigneeId` must be an active project member (R9). Sends
 * `work_item_assigned` the same way `createWorkItem` does (R3) when the new assignee is non-null and
 * isn't the actor themselves; the update and the notify run in one transaction so they're atomic.
 */
export async function changeAssignee(db: Db, actor: Actor, input: unknown) {
  const parsed = changeAssigneeSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { id, assigneeId } = parsed.data;

  const item = await loadWorkItemForActor(db, actor, id);
  assertCan(actor, "workItem.assign", {
    type: "workItem",
    projectId: item.projectId,
    workspaceId: item.workspaceId,
    reporterId: item.reporterId,
    assigneeId: item.assigneeId,
  });

  if (assigneeId) await assertActiveProjectMember(db, item.projectId, assigneeId);

  return db.transaction(async (tx) => {
    const [row] = await tx
      .update(workItems)
      .set({
        assigneeId,
        updatedAt: new Date(),
        // A new assignee is offered the item on Today (F1); keeping the same one changes nothing.
        ...(assigneeId !== item.assigneeId ? { assignedBy: assigneeId ? actor.userId : null, assigneeAckAt: null } : {}),
      })
      .where(eq(workItems.id, id))
      .returning();

    if (assigneeId && assigneeId !== actor.userId) {
      // Someone else now owns it, so it can no longer be private to its creator.
      await shareWorkItems(tx, [id]);
      await notify(tx, {
        orgId: actor.orgId,
        recipientIds: [assigneeId],
        type: "work_item_assigned",
        payload: { workItemId: id, projectKey: item.projectKey, number: item.number, title: item.title, actorName: await actorName(tx, actor.userId) },
        link: workItemLink(item.wsSlug, item.projectKey, item.number),
      });
    }

    return row;
  });
}

export const answerAssignmentSchema = z.object({ workItemId: z.string(), now: z.date() });

/**
 * The assignee's answer to an item offered on Today's "Assigned to you" (F1, user's call 2026-12-10):
 * **Not now** hides it from that section for good, leaving it in "Your open items". Planning it
 * (`addEntry`) answers the offer too. Only the current assignee may answer (`VALIDATION` otherwise);
 * answering twice keeps the first time.
 */
export async function answerAssignment(db: Db, actor: Actor, input: unknown): Promise<void> {
  const parsed = answerAssignmentSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { workItemId, now } = parsed.data;
  const item = await loadWorkItemForActor(db, actor, workItemId);
  if (item.assigneeId !== actor.userId) throw new AppError("VALIDATION", "Only the assignee can answer this");
  await db
    .update(workItems)
    .set({ assigneeAckAt: now })
    .where(and(eq(workItems.id, workItemId), isNull(workItems.assigneeAckAt)));
}

/**
 * Cancels a work item (`status = "cancelled"`). Requires `workItem.edit` (reporter, leads, WS
 * admins, Super Admin only — a non-reporter member is denied `NOT_FOUND`). No existing-status
 * precondition: a `done` item can also be cancelled.
 */
export async function cancelWorkItem(db: Db, actor: Actor, input: unknown) {
  const parsed = workItemIdSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { id } = parsed.data;

  const item = await loadWorkItemForActor(db, actor, id);
  assertCan(actor, "workItem.edit", {
    type: "workItem",
    projectId: item.projectId,
    workspaceId: item.workspaceId,
    reporterId: item.reporterId,
    assigneeId: item.assigneeId,
  });

  const [row] = await db
    .update(workItems)
    .set({ status: "cancelled", updatedAt: new Date() })
    .where(eq(workItems.id, id))
    .returning();
  return row;
}

/**
 * Un-cancels a work item. Requires `workItem.edit` (same actor set as `cancelWorkItem`).
 * `VALIDATION` unless the item is currently `cancelled`. Resolves to `in_progress` or `open`
 * depending on whether the item has any `plan_entries` row (R4, shared with `changeStatus`'s
 * "reopen"), clearing `completed_at`.
 */
export async function uncancelWorkItem(db: Db, actor: Actor, input: unknown) {
  const parsed = workItemIdSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { id } = parsed.data;

  const item = await loadWorkItemForActor(db, actor, id);
  assertCan(actor, "workItem.edit", {
    type: "workItem",
    projectId: item.projectId,
    workspaceId: item.workspaceId,
    reporterId: item.reporterId,
    assigneeId: item.assigneeId,
  });
  if (item.status !== "cancelled") throw new AppError("VALIDATION", "Only a cancelled item can be un-cancelled");

  const status = await statusAfterReopen(db, id);
  const [row] = await db
    .update(workItems)
    .set({ status, completedAt: null, updatedAt: new Date() })
    .where(eq(workItems.id, id))
    .returning();
  return row;
}

/**
 * Updates a work item's editable fields (title, description, type, priority). Requires
 * `workItem.edit` (same actor set as cancel/un-cancel). `updateWorkItemSchema` has no `estimateDays`
 * field, so it's structurally impossible for this function to touch the estimate — re-estimating is
 * a separate flow (Task 4.7). With `tags` it also replaces the item's tags (`workItem.tag` too), in
 * the same transaction, so the Edit form saves everything with one Save.
 */
export async function updateWorkItem(db: Db, actor: Actor, input: unknown) {
  const parsed = updateWorkItemSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { id, tags: tagInput, ...rest } = parsed.data;
  // Checked before anything is written, so a bad tag name changes nothing.
  const tagNames = tagInput === undefined ? undefined : distinctTagNames(tagInput);

  const item = await loadWorkItemForActor(db, actor, id);
  assertCan(actor, "workItem.edit", {
    type: "workItem",
    projectId: item.projectId,
    workspaceId: item.workspaceId,
    reporterId: item.reporterId,
    assigneeId: item.assigneeId,
  });
  if (tagNames !== undefined) {
    assertCan(actor, "workItem.tag", {
      type: "workItem",
      projectId: item.projectId,
      workspaceId: item.workspaceId,
      reporterId: item.reporterId,
      assigneeId: item.assigneeId,
    });
  }

  // Fields and tags are saved together: either both change or neither does.
  return db.transaction(async (tx) => {
    const [row] = await tx
      .update(workItems)
      .set({ ...rest, updatedAt: new Date() })
      .where(eq(workItems.id, id))
      .returning();
    if (tagNames !== undefined) {
      await replaceItemTags(tx, { orgId: actor.orgId, workspaceId: item.workspaceId, workItemId: id }, tagNames);
    }
    return row;
  });
}

/**
 * Soft-deletes a work item (`deleted_at`, never a real SQL `DELETE`). Requires `workItem.edit` (same
 * actor set as cancel/un-cancel/edit, per R2): the reporter, project leads, WS admins, Super Admin.
 * An item that has been planned can be deleted too (user's call, 2026-12-07): in the same
 * transaction its entries leave every still-open day plan (EOD not submitted), so nobody is left
 * reporting on a deleted item; today's submitted plan left with no entries goes back to "not
 * submitted" (`reopenEmptiedPlans`). Entries in EOD-submitted plans stay in the database as history, but
 * the board, the summary and Today skip deleted items, so they are not shown.
 */
export async function deleteWorkItem(db: Db, actor: Actor, input: unknown) {
  const parsed = workItemIdSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { id } = parsed.data;

  const item = await loadWorkItemForActor(db, actor, id);
  assertCan(actor, "workItem.edit", {
    type: "workItem",
    projectId: item.projectId,
    workspaceId: item.workspaceId,
    reporterId: item.reporterId,
    assigneeId: item.assigneeId,
  });

  return db.transaction(async (tx) => {
    const openPlans = tx.select({ id: dayPlans.id }).from(dayPlans).where(isNull(dayPlans.eodSubmittedAt));
    const removed = await tx
      .delete(planEntries)
      .where(and(eq(planEntries.workItemId, id), inArray(planEntries.dayPlanId, openPlans)))
      .returning({ dayPlanId: planEntries.dayPlanId });
    await reopenEmptiedPlans(
      tx,
      removed.map((r) => r.dayPlanId),
      new Date(),
    );

    const [row] = await tx
      .update(workItems)
      .set({ deletedAt: new Date(), updatedAt: new Date() })
      .where(eq(workItems.id, id))
      .returning();
    return row;
  });
}
