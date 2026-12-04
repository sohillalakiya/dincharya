"use server";

import { addLeaveSchema, removeLeaveActionSchema } from "@/lib/validation/leave";
import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { addLeave, removeLeave } from "../services/leave";

export const addLeaveAction = defineAction(addLeaveSchema, async (actor, input) => {
  const leave = await addLeave(db, actor, input);
  return ok(leave);
});

export const removeLeaveAction = defineAction(removeLeaveActionSchema, async (actor, input) => {
  await removeLeave(db, actor, { ...input, now: new Date() });
  return ok(null);
});
