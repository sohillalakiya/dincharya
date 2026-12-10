"use server";

import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { reEstimateSchema, updateWorkItemSchema } from "@/lib/validation/work-items";
import {
  answerAssignment,
  answerAssignmentSchema,
  cancelWorkItem,
  changeAssignee,
  changeAssigneeSchema,
  changeStatus,
  changeStatusSchema,
  createWorkItem,
  createWorkItemActionSchema,
  deleteWorkItem,
  uncancelWorkItem,
  updateWorkItem,
  workItemIdSchema,
} from "../services/work-items";
import { addNote, addNoteSchema, deleteNote, deleteNoteSchema, reEstimate } from "../services/work-item-notes";

export const createWorkItemAction = defineAction(createWorkItemActionSchema, async (actor, input) => {
  const item = await createWorkItem(db, actor, input);
  return ok(item);
});

export const changeStatusAction = defineAction(changeStatusSchema, async (actor, input) => {
  const item = await changeStatus(db, actor, input);
  return ok(item);
});

export const changeAssigneeAction = defineAction(changeAssigneeSchema, async (actor, input) => {
  const item = await changeAssignee(db, actor, input);
  return ok(item);
});

/** "Not now" on Today's "Assigned to you" (F1): hides the offer for good. */
export const answerAssignmentAction = defineAction(answerAssignmentSchema.omit({ now: true }), async (actor, input) => {
  await answerAssignment(db, actor, { ...input, now: new Date() });
  return ok(undefined);
});

export const cancelWorkItemAction = defineAction(workItemIdSchema, async (actor, input) => {
  const item = await cancelWorkItem(db, actor, input);
  return ok(item);
});

export const uncancelWorkItemAction = defineAction(workItemIdSchema, async (actor, input) => {
  const item = await uncancelWorkItem(db, actor, input);
  return ok(item);
});

export const updateWorkItemAction = defineAction(updateWorkItemSchema, async (actor, input) => {
  const item = await updateWorkItem(db, actor, input);
  return ok(item);
});

export const deleteWorkItemAction = defineAction(workItemIdSchema, async (actor, input) => {
  const item = await deleteWorkItem(db, actor, input);
  return ok(item);
});

export const addNoteAction = defineAction(addNoteSchema, async (actor, input) => {
  const note = await addNote(db, actor, input);
  return ok(note);
});

export const deleteNoteAction = defineAction(deleteNoteSchema, async (actor, input) => {
  const note = await deleteNote(db, actor, input);
  return ok(note);
});

export const reEstimateAction = defineAction(reEstimateSchema, async (actor, input) => {
  const item = await reEstimate(db, actor, input);
  return ok(item);
});
