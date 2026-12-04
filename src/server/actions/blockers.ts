"use server";

import { raiseBlockerActionSchema, resolveBlockerActionSchema } from "@/lib/validation/blockers";
import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { raiseBlocker, resolveBlocker } from "../services/blockers";

export const raiseBlockerAction = defineAction(raiseBlockerActionSchema, async (actor, input) => {
  const blocker = await raiseBlocker(db, actor, { ...input, now: new Date() });
  return ok(blocker);
});

export const resolveBlockerAction = defineAction(resolveBlockerActionSchema, async (actor, input) => {
  const blocker = await resolveBlocker(db, actor, { ...input, now: new Date() });
  return ok(blocker);
});
