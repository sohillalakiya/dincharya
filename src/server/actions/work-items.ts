"use server";

import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { updateWorkItemSchema } from "@/lib/validation/work-items";
import {
  cancelWorkItem,
  changeAssignee,
  changeAssigneeSchema,
  changeStatus,
  changeStatusSchema,
  createWorkItem,
  createWorkItemWithSourceSchema,
  deleteWorkItem,
  uncancelWorkItem,
  updateWorkItem,
  workItemIdSchema,
} from "../services/work-items";

export const createWorkItemAction = defineAction(createWorkItemWithSourceSchema, async (actor, input) => {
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
