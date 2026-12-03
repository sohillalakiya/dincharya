"use server";

import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import {
  addEntryActionSchema,
  removeEntryActionSchema,
  reorderEntriesSchema,
  setEntryDoneSchema,
  setTodayNoteSchema,
} from "@/lib/validation/day-plans";
import { addEntry, removeEntry, reorderEntries, setEntryDone, setTodayNote } from "../services/day-plans";

export const addEntryAction = defineAction(addEntryActionSchema, async (actor, input) => {
  const entry = await addEntry(db, actor, { ...input, now: new Date() });
  return ok(entry);
});

export const removeEntryAction = defineAction(removeEntryActionSchema, async (actor, input) => {
  const entry = await removeEntry(db, actor, { ...input, now: new Date() });
  return ok(entry);
});

export const reorderEntriesAction = defineAction(reorderEntriesSchema, async (actor, input) => {
  await reorderEntries(db, actor, input);
  return ok({ success: true });
});

export const setTodayNoteAction = defineAction(setTodayNoteSchema, async (actor, input) => {
  const entry = await setTodayNote(db, actor, input);
  return ok(entry);
});

export const setEntryDoneAction = defineAction(setEntryDoneSchema, async (actor, input) => {
  const entry = await setEntryDone(db, actor, input);
  return ok(entry);
});
