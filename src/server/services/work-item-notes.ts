import { and, eq, isNull } from "drizzle-orm";
import { z } from "zod";
import { workItemLink } from "@/lib/links";
import { excerpt } from "@/lib/notifications";
import { reEstimateSchema } from "@/lib/validation/work-items";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { projects, workItemNotes, workItems } from "@/server/db/schema";
import { actorName, notify } from "@/server/notify";
import { getDaysWorked } from "@/server/queries/work-items";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";
import { loadWorkItemForActor } from "./work-items";

type Db = ReturnType<typeof createDb>;

// R8: the kind enum itself excludes "overrun"/"re_estimate" — addNote can only ever create a
// comment or a progress note, so there's no runtime branch to reject the other two kinds.
export const addNoteSchema = z.object({
  workItemId: z.string(),
  kind: z.enum(["comment", "progress"]),
  body: z.string().trim().min(1, "Note is required").max(5000, "Note is too long"),
});
export type AddNoteInput = z.infer<typeof addNoteSchema>;

export const deleteNoteSchema = z.object({ noteId: z.string() });
export type DeleteNoteInput = z.infer<typeof deleteNoteSchema>;

/** Recipients for `work_item_noted`: the reporter and assignee, minus the author (`notify` itself dedups). */
function notedRecipients(item: { reporterId: string; assigneeId: string | null }, authorId: string): string[] {
  return [item.reporterId, item.assigneeId].filter((id): id is string => id !== null && id !== authorId);
}

/**
 * Adds a comment or progress note to a work item. Requires `workItem.create` on the item's project
 * (R2: add-note shares that row with creating the item itself). Sends `work_item_noted` to the
 * reporter and assignee, minus the author, in the same transaction as the insert.
 */
export async function addNote(db: Db, actor: Actor, input: unknown) {
  const parsed = addNoteSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { workItemId, kind, body } = parsed.data;

  const item = await loadWorkItemForActor(db, actor, workItemId);
  assertCan(actor, "workItem.create", { type: "project", projectId: item.projectId, workspaceId: item.workspaceId });

  return db.transaction(async (tx) => {
    const [note] = await tx
      .insert(workItemNotes)
      .values({ orgId: actor.orgId, workItemId, authorId: actor.userId, kind, body })
      .returning();

    await notify(tx, {
      orgId: actor.orgId,
      recipientIds: notedRecipients(item, actor.userId),
      type: "work_item_noted",
      payload: {
        workItemId,
        projectKey: item.projectKey,
        number: item.number,
        title: item.title,
        actorName: await actorName(tx, actor.userId),
        noteKind: kind,
        excerpt: excerpt(body),
      },
      link: workItemLink(item.wsSlug, item.projectKey, item.number),
    });

    return note;
  });
}

/**
 * Soft-deletes a note. `NOT_FOUND` if missing, already deleted, or outside the actor's org. A note
 * whose kind is not `comment`/`progress` is permanent history and gives `VALIDATION` — checked
 * before the author/lead/admin authz check (R8). Requires `workItemNote.delete` otherwise (the
 * author, a project lead, a WS admin, or the Super Admin).
 */
export async function deleteNote(db: Db, actor: Actor, input: unknown) {
  const parsed = deleteNoteSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { noteId } = parsed.data;

  const [note] = await db
    .select({
      id: workItemNotes.id,
      kind: workItemNotes.kind,
      authorId: workItemNotes.authorId,
      projectId: workItems.projectId,
      workspaceId: projects.workspaceId,
    })
    .from(workItemNotes)
    .innerJoin(workItems, eq(workItemNotes.workItemId, workItems.id))
    .innerJoin(projects, eq(workItems.projectId, projects.id))
    .where(and(eq(workItemNotes.id, noteId), eq(workItemNotes.orgId, actor.orgId), isNull(workItemNotes.deletedAt)));
  if (!note) throw new AppError("NOT_FOUND", "Not found");

  if (note.kind !== "comment" && note.kind !== "progress") {
    throw new AppError("VALIDATION", "This note is permanent history and cannot be deleted");
  }

  assertCan(actor, "workItemNote.delete", {
    type: "workItemNote",
    projectId: note.projectId,
    workspaceId: note.workspaceId,
    authorId: note.authorId,
  });

  const [row] = await db
    .update(workItemNotes)
    .set({ deletedAt: new Date(), updatedAt: new Date() })
    .where(eq(workItemNotes.id, noteId))
    .returning();
  return row;
}

/**
 * Re-estimates a work item. Requires `workItem.reEstimate` (reporter, assignee, leads, WS admins,
 * Super Admin). `VALIDATION` when `newEstimateDays` is strictly less than days worked (equal is
 * allowed). Saves a `re_estimate` note with the old and new values and updates `estimateDays`;
 * `originalEstimateDays` is left untouched. Sends `work_item_noted` the same way `addNote` does.
 */
export async function reEstimate(db: Db, actor: Actor, input: unknown) {
  const parsed = reEstimateSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { workItemId, newEstimateDays, reason } = parsed.data;

  const item = await loadWorkItemForActor(db, actor, workItemId);
  assertCan(actor, "workItem.reEstimate", {
    type: "workItem",
    projectId: item.projectId,
    workspaceId: item.workspaceId,
    reporterId: item.reporterId,
    assigneeId: item.assigneeId,
  });

  const daysWorkedMap = await getDaysWorked(db, [workItemId]);
  const daysWorked = daysWorkedMap.get(workItemId) ?? 0;
  if (newEstimateDays < daysWorked) {
    throw new AppError("VALIDATION", "Cannot be below days worked");
  }

  return db.transaction(async (tx) => {
    await tx.insert(workItemNotes).values({
      orgId: actor.orgId,
      workItemId,
      authorId: actor.userId,
      kind: "re_estimate",
      body: reason,
      oldEstimateDays: item.estimateDays,
      newEstimateDays,
    });

    const [row] = await tx
      .update(workItems)
      .set({ estimateDays: newEstimateDays, updatedAt: new Date() })
      .where(eq(workItems.id, workItemId))
      .returning();

    await notify(tx, {
      orgId: actor.orgId,
      recipientIds: notedRecipients(item, actor.userId),
      type: "work_item_noted",
      payload: {
        workItemId,
        projectKey: item.projectKey,
        number: item.number,
        title: item.title,
        actorName: await actorName(tx, actor.userId),
        noteKind: "re_estimate",
        excerpt: excerpt(reason),
      },
      link: workItemLink(item.wsSlug, item.projectKey, item.number),
    });

    return row;
  });
}
