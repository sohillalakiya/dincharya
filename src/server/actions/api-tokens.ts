"use server";

import { createApiTokenActionSchema, revokeApiTokenActionSchema } from "@/lib/validation/api-tokens";
import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { createApiToken, revokeApiToken } from "../services/api-tokens";

export const createApiTokenAction = defineAction(createApiTokenActionSchema, async (actor, input) => {
  return ok(await createApiToken(db, actor, { ...input, now: new Date() }));
});

export const revokeApiTokenAction = defineAction(revokeApiTokenActionSchema, async (actor, input) => {
  return ok(await revokeApiToken(db, actor, { ...input, now: new Date() }));
});
