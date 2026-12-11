"use server";

import { createApiTokenActionSchema, revokeApiTokenActionSchema } from "@/lib/validation/api-tokens";
import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { createApiToken, revokeApiToken } from "../services/api-tokens";
import { disconnectApp, disconnectAppSchema } from "../services/oauth-grants";

export const createApiTokenAction = defineAction(createApiTokenActionSchema, async (actor, input) => {
  return ok(await createApiToken(db, actor, { ...input, now: new Date() }));
});

export const revokeApiTokenAction = defineAction(revokeApiTokenActionSchema, async (actor, input) => {
  return ok(await revokeApiToken(db, actor, { ...input, now: new Date() }));
});

/** Disconnects one of the person's OAuth apps (M2): its tokens stop working and its consent goes. */
export const disconnectAppAction = defineAction(disconnectAppSchema, async (actor, input) => {
  await disconnectApp(db, actor, input);
  return ok(undefined);
});
