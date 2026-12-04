"use server";

import { markAllReadSchema, markReadSchema } from "@/lib/validation/notifications";
import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { markAllRead, markRead } from "../services/notifications";

export const markReadAction = defineAction(markReadSchema, async (actor, input) => {
  await markRead(db, actor, input);
  return ok(null);
});

export const markAllReadAction = defineAction(markAllReadSchema, async (actor) => {
  await markAllRead(db, actor);
  return ok(null);
});
