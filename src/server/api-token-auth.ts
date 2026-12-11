import { and, eq, gt, isNull, lt, or } from "drizzle-orm";
import { hashToken, parseBearer } from "@/server/api-token-hash";
import type { createDb } from "@/server/db";
import { apiTokens } from "@/server/db/schema";
import { type Actor, loadActor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

/** `last_used_at` is written at most this often per token, so busy clients don't write on every call. */
const LAST_USED_EVERY_MS = 5 * 60 * 1000;

/**
 * The actor behind an `Authorization: Bearer <token>` header, for the MCP route. Null when the header
 * is missing or malformed, the token is unknown, revoked or expired, its owner is deactivated (banned:
 * `loadActor` gives null), or the owner still has to change a temporary password.
 */
export async function resolveTokenActor(
  db: Db,
  authorization: string | null,
  now: Date,
): Promise<{ actor: Actor; tokenId: string; tokenKey: string; tokenLabel: string } | null> {
  const token = parseBearer(authorization);
  if (!token) return null;

  const [row] = await db
    .select({ id: apiTokens.id, userId: apiTokens.userId, name: apiTokens.name, lastUsedAt: apiTokens.lastUsedAt })
    .from(apiTokens)
    .where(
      and(
        eq(apiTokens.tokenHash, hashToken(token)),
        isNull(apiTokens.revokedAt),
        or(isNull(apiTokens.expiresAt), gt(apiTokens.expiresAt, now)),
      ),
    );
  if (!row) return null;

  const actor = await loadActor(db, row.userId);
  if (!actor || actor.mustChangePassword) return null;

  if (!row.lastUsedAt || now.getTime() - row.lastUsedAt.getTime() >= LAST_USED_EVERY_MS) {
    const staleBefore = new Date(now.getTime() - LAST_USED_EVERY_MS);
    await db
      .update(apiTokens)
      .set({ lastUsedAt: now })
      .where(and(eq(apiTokens.id, row.id), or(isNull(apiTokens.lastUsedAt), lt(apiTokens.lastUsedAt, staleBefore))));
  }

  return { actor, tokenId: row.id, tokenKey: `api:${row.id}`, tokenLabel: row.name };
}
