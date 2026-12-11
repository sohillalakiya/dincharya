import { and, desc, eq, inArray, isNull, lt, max, notExists, sql } from "drizzle-orm";
import { z } from "zod";
import type { createDb } from "@/server/db";
import { oauthAccessToken, oauthClient, oauthConsent, oauthRefreshToken, verification } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;
type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];

/**
 * Deletes a user's unexchanged authorization codes (all apps, or one). The plugin keeps them in
 * `verification` for 10 minutes as JSON, and exchanging one checks only that the session lives, so a
 * code issued before Disconnect would otherwise still buy new tokens.
 */
async function deletePendingCodes(tx: Tx, userId: string, clientId?: string) {
  const json = sql`case when ${verification.value} like '{"type":"authorization_code"%' then ${verification.value}::jsonb end`;
  await tx
    .delete(verification)
    .where(
      and(
        sql`${json} ->> 'userId' = ${userId}`,
        clientId ? sql`${json} -> 'query' ->> 'client_id' = ${clientId}` : undefined,
      ),
    );
}

// The AI apps a person connected through OAuth (`ISSUES.md` M2), as `/profile` lists them.

export type ConnectedApp = {
  clientId: string;
  name: string;
  connectedAt: Date | null;
  /** When the app last got an access token: roughly when it last worked for the person. */
  lastActiveAt: Date | null;
};

/** The apps the actor allowed, newest first, with when each last got a token. */
export async function listConnectedApps(db: Db, actor: Actor): Promise<ConnectedApp[]> {
  const rows = await db
    .select({
      clientId: oauthConsent.clientId,
      name: oauthClient.name,
      connectedAt: oauthConsent.createdAt,
      lastActiveAt: max(oauthAccessToken.createdAt),
    })
    .from(oauthConsent)
    .innerJoin(oauthClient, eq(oauthConsent.clientId, oauthClient.clientId))
    .leftJoin(oauthAccessToken, and(eq(oauthAccessToken.clientId, oauthConsent.clientId), eq(oauthAccessToken.userId, actor.userId)))
    .where(eq(oauthConsent.userId, actor.userId))
    .groupBy(oauthConsent.id, oauthConsent.clientId, oauthClient.name, oauthConsent.createdAt)
    .orderBy(desc(oauthConsent.createdAt));
  return rows.map((r) => ({ ...r, name: r.name ?? "Connected app" }));
}

export const disconnectAppSchema = z.object({ clientId: z.string().min(1) });

/**
 * Disconnects one of the actor's apps: its access and refresh tokens for them stop working at once,
 * and its consent goes, so connecting again asks again. `NOT_FOUND` for an app they never allowed.
 */
export async function disconnectApp(db: Db, actor: Actor, input: unknown): Promise<void> {
  const parsed = disconnectAppSchema.safeParse(input);
  if (!parsed.success) throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  const { clientId } = parsed.data;
  await db.transaction(async (tx) => {
    const removed = await tx
      .delete(oauthConsent)
      .where(and(eq(oauthConsent.clientId, clientId), eq(oauthConsent.userId, actor.userId)))
      .returning({ id: oauthConsent.id });
    if (removed.length === 0) throw new AppError("NOT_FOUND", "Not found");
    await tx.delete(oauthAccessToken).where(and(eq(oauthAccessToken.clientId, clientId), eq(oauthAccessToken.userId, actor.userId)));
    await tx.delete(oauthRefreshToken).where(and(eq(oauthRefreshToken.clientId, clientId), eq(oauthRefreshToken.userId, actor.userId)));
    await deletePendingCodes(tx, actor.userId, clientId);
    await tx.update(oauthClient).set({ disconnectedAt: new Date() }).where(eq(oauthClient.clientId, clientId));
  });
}

/**
 * Removes every OAuth grant a user holds: tokens and consents. Called with `revokeAllApiTokens` on an
 * admin password reset and on deactivation, since refreshing a token needs no live session. No
 * permission check: callers have made their own.
 */
export async function revokeAllOAuthGrants(db: Db, userId: string): Promise<void> {
  await db.transaction(async (tx) => {
    const consents = await tx.delete(oauthConsent).where(eq(oauthConsent.userId, userId)).returning({ clientId: oauthConsent.clientId });
    await tx.delete(oauthAccessToken).where(eq(oauthAccessToken.userId, userId));
    await tx.delete(oauthRefreshToken).where(eq(oauthRefreshToken.userId, userId));
    await deletePendingCodes(tx, userId);
    if (consents.length > 0) {
      await tx.update(oauthClient).set({ disconnectedAt: new Date() }).where(inArray(oauthClient.clientId, consents.map((c) => c.clientId)));
    }
  });
}

/**
 * Deletes apps that registered (anyone may, M2) but nobody allowed, a day after registering; the
 * tick calls it. An app someone disconnected is kept (`disconnected_at`), so it can reconnect with the
 * client id it holds. Returns how many were removed.
 */
export async function pruneUnusedOAuthClients(db: Db, now: Date): Promise<number> {
  const rows = await db
    .delete(oauthClient)
    .where(
      and(
        isNull(oauthClient.disconnectedAt),
        lt(oauthClient.createdAt, new Date(now.getTime() - 24 * 60 * 60 * 1000)),
        notExists(db.select({ id: oauthConsent.id }).from(oauthConsent).where(eq(oauthConsent.clientId, oauthClient.clientId))),
      ),
    )
    .returning({ id: oauthClient.id });
  return rows.length;
}
