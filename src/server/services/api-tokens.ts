import { and, count, desc, eq, gt, isNull, or } from "drizzle-orm";
import type { ZodType } from "zod";
import { createApiTokenSchema, revokeApiTokenSchema } from "@/lib/validation/api-tokens";
import { displayPrefix, generateToken, hashToken } from "@/server/api-token-hash";
import type { createDb } from "@/server/db";
import { apiTokens } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

/** Active tokens one person may hold at a time. */
export const MAX_ACTIVE_TOKENS = 10;

const DAY_MS = 24 * 60 * 60 * 1000;

function parse<T>(schema: ZodType<T>, input: unknown): T {
  const parsed = schema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  return parsed.data;
}

/** Not revoked and not expired at `now`. */
function activeAt(now: Date) {
  return and(isNull(apiTokens.revokedAt), or(isNull(apiTokens.expiresAt), gt(apiTokens.expiresAt, now)));
}

export type ApiTokenRow = {
  id: string;
  name: string;
  tokenPrefix: string;
  createdAt: Date;
  lastUsedAt: Date | null;
  expiresAt: Date | null;
};

/**
 * Makes a personal access token for the actor. Only its hash is stored: the returned `token` is the
 * one chance to see it. `CONFLICT` once the actor already holds `MAX_ACTIVE_TOKENS` active tokens.
 */
export async function createApiToken(db: Db, actor: Actor, input: unknown): Promise<{ id: string; token: string }> {
  const { name, expiresInDays, now } = parse(createApiTokenSchema, input);

  const [{ value: active }] = await db
    .select({ value: count() })
    .from(apiTokens)
    .where(and(eq(apiTokens.userId, actor.userId), activeAt(now)));
  if (active >= MAX_ACTIVE_TOKENS) {
    throw new AppError("CONFLICT", `You already have ${MAX_ACTIVE_TOKENS} active tokens. Revoke one first.`);
  }

  const token = generateToken();
  const [row] = await db
    .insert(apiTokens)
    .values({
      orgId: actor.orgId,
      userId: actor.userId,
      name,
      tokenHash: hashToken(token),
      tokenPrefix: displayPrefix(token),
      expiresAt: expiresInDays === null ? null : new Date(now.getTime() + expiresInDays * DAY_MS),
    })
    .returning({ id: apiTokens.id });
  return { id: row.id, token };
}

/** The actor's own active tokens, newest first. Revoked and expired ones are left out. */
export async function listMyApiTokens(db: Db, actor: Actor, now: Date): Promise<ApiTokenRow[]> {
  return db
    .select({
      id: apiTokens.id,
      name: apiTokens.name,
      tokenPrefix: apiTokens.tokenPrefix,
      createdAt: apiTokens.createdAt,
      lastUsedAt: apiTokens.lastUsedAt,
      expiresAt: apiTokens.expiresAt,
    })
    .from(apiTokens)
    .where(and(eq(apiTokens.userId, actor.userId), activeAt(now)))
    .orderBy(desc(apiTokens.createdAt));
}

/** Revokes one of the actor's own tokens. Someone else's token, or an unknown or already revoked one, is `NOT_FOUND`. */
export async function revokeApiToken(db: Db, actor: Actor, input: unknown): Promise<{ id: string }> {
  const { id, now } = parse(revokeApiTokenSchema, input);
  const [row] = await db
    .update(apiTokens)
    .set({ revokedAt: now, updatedAt: now })
    .where(and(eq(apiTokens.id, id), eq(apiTokens.userId, actor.userId), isNull(apiTokens.revokedAt)))
    .returning({ id: apiTokens.id });
  if (!row) throw new AppError("NOT_FOUND", "Not found");
  return row;
}

/** Revokes every token a user holds. No permission check: callers (a password reset) have made their own. */
export async function revokeAllApiTokens(db: Db, userId: string, now: Date): Promise<void> {
  await db
    .update(apiTokens)
    .set({ revokedAt: now, updatedAt: now })
    .where(and(eq(apiTokens.userId, userId), isNull(apiTokens.revokedAt)));
}
