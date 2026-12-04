"use server";

import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { submitEodActionSchema } from "@/lib/validation/eod";
import { submitEod } from "../services/eod";

export const submitEodAction = defineAction(submitEodActionSchema, async (actor, input) => {
  const plan = await submitEod(db, actor, { ...input, now: new Date() });
  return ok(plan);
});
