"use server";

import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { createWorkItem, createWorkItemWithSourceSchema } from "../services/work-items";

export const createWorkItemAction = defineAction(createWorkItemWithSourceSchema, async (actor, input) => {
  const item = await createWorkItem(db, actor, input);
  return ok(item);
});
