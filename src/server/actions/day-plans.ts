"use server";

import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import {
  addEntryActionSchema,
  createAndPlanWorkItemActionSchema,
  markNoWorkActionSchema,
  removeEntryActionSchema,
  reorderEntriesActionSchema,
  searchPlannableItemsSchema,
  setEntryDoneActionSchema,
  setTodayNoteActionSchema,
  submitPlanActionSchema,
  undoNoWorkActionSchema,
} from "@/lib/validation/day-plans";
import { searchPlannableItems } from "../queries/plannable";
import {
  addEntry,
  createAndPlanWorkItem,
  markNoWork,
  removeEntry,
  reorderEntries,
  setEntryDone,
  setTodayNote,
  submitPlan,
  undoNoWork,
} from "../services/day-plans";

export const addEntryAction = defineAction(addEntryActionSchema, async (actor, input) => {
  const entry = await addEntry(db, actor, { ...input, now: new Date() });
  return ok(entry);
});

export const createAndPlanWorkItemAction = defineAction(createAndPlanWorkItemActionSchema, async (actor, input) => {
  const result = await createAndPlanWorkItem(db, actor, { ...input, now: new Date() });
  return ok(result);
});

export const removeEntryAction = defineAction(removeEntryActionSchema, async (actor, input) => {
  const entry = await removeEntry(db, actor, { ...input, now: new Date() });
  return ok(entry);
});

export const reorderEntriesAction = defineAction(reorderEntriesActionSchema, async (actor, input) => {
  await reorderEntries(db, actor, { ...input, now: new Date() });
  return ok({ success: true });
});

export const setTodayNoteAction = defineAction(setTodayNoteActionSchema, async (actor, input) => {
  const entry = await setTodayNote(db, actor, { ...input, now: new Date() });
  return ok(entry);
});

export const setEntryDoneAction = defineAction(setEntryDoneActionSchema, async (actor, input) => {
  const entry = await setEntryDone(db, actor, { ...input, now: new Date() });
  return ok(entry);
});

export const submitPlanAction = defineAction(submitPlanActionSchema, async (actor, input) => {
  const plan = await submitPlan(db, actor, { ...input, now: new Date() });
  return ok(plan);
});

export const markNoWorkAction = defineAction(markNoWorkActionSchema, async (actor, input) => {
  const plan = await markNoWork(db, actor, { ...input, now: new Date() });
  return ok(plan);
});

export const undoNoWorkAction = defineAction(undoNoWorkActionSchema, async (actor, input) => {
  const plan = await undoNoWork(db, actor, { ...input, now: new Date() });
  return ok(plan);
});

/** Thin Server Action wrapper around the `searchPlannableItems` query (see that schema's doc comment for why a read gets one). */
export const searchPlannableItemsAction = defineAction(searchPlannableItemsSchema, async (actor, input) => {
  const items = await searchPlannableItems(db, actor, input);
  return ok(items);
});
