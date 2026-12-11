import { and, eq, gt, isNull, or } from "drizzle-orm";
import { hashToken, parseBearer } from "@/server/api-token-hash";
import { OAUTH_ACCESS_TOKEN_PREFIX } from "@/server/auth";
import type { createDb } from "@/server/db";
import { oauthAccessToken, oauthClient } from "@/server/db/schema";
import { type Actor, loadActor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

/**
 * The actor behind an `Authorization: Bearer dca_…` OAuth access token, for the MCP route
 * (`ISSUES.md` M2). Null when the header isn't a `dca_` token, the token is unknown or expired, its
 * app is disabled, its owner is deactivated (`loadActor` gives null) or still has to change a
 * temporary password. The token is looked up by the SHA-256 of its part after the prefix, as
 * `oauthProvider`'s `storeTokens` stores it. `tokenKey` is `oauth:<clientId>`: access tokens last an
 * hour, so the rate limit and the write log count per app, not per token.
 */
export async function resolveOAuthActor(
  db: Db,
  authorization: string | null,
  now: Date,
): Promise<{ actor: Actor; tokenKey: string; tokenLabel: string } | null> {
  const token = parseBearer(authorization);
  if (!token?.startsWith(OAUTH_ACCESS_TOKEN_PREFIX)) return null;

  const [row] = await db
    .select({ userId: oauthAccessToken.userId, clientId: oauthClient.clientId, name: oauthClient.name })
    .from(oauthAccessToken)
    .innerJoin(oauthClient, eq(oauthAccessToken.clientId, oauthClient.clientId))
    .where(
      and(
        eq(oauthAccessToken.token, hashToken(token.slice(OAUTH_ACCESS_TOKEN_PREFIX.length))),
        gt(oauthAccessToken.expiresAt, now),
        or(isNull(oauthClient.disabled), eq(oauthClient.disabled, false)),
      ),
    );
  if (!row?.userId) return null;

  const actor = await loadActor(db, row.userId);
  if (!actor || actor.mustChangePassword) return null;
  return { actor, tokenKey: `oauth:${row.clientId}`, tokenLabel: row.name ?? "Connected app" };
}
