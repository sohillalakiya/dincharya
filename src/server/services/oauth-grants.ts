import { and, desc, eq, isNull, lt, max, notExists } from "drizzle-orm";
import { z } from "zod";
import type { createDb } from "@/server/db";
import { oauthAccessToken, oauthClient, oauthConsent, oauthRefreshToken } from "@/server/db/schema";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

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
  });
}

/**
 * Removes every OAuth grant a user holds: tokens and consents. Called with `revokeAllApiTokens` on an
 * admin password reset and on deactivation, since refreshing a token needs no live session. No
 * permission check: callers have made their own.
 */
export async function revokeAllOAuthGrants(db: Db, userId: string): Promise<void> {
  await db.transaction(async (tx) => {
    await tx.delete(oauthAccessToken).where(eq(oauthAccessToken.userId, userId));
    await tx.delete(oauthRefreshToken).where(eq(oauthRefreshToken.userId, userId));
    await tx.delete(oauthConsent).where(eq(oauthConsent.userId, userId));
  });
}

/**
 * Deletes apps that registered themselves (anyone may, M2) but were never allowed by anyone, a day
 * after registering; the tick calls it. Returns how many were removed.
 */
export async function pruneUnusedOAuthClients(db: Db, now: Date): Promise<number> {
  const rows = await db
    .delete(oauthClient)
    .where(
      and(
        isNull(oauthClient.userId),
        lt(oauthClient.createdAt, new Date(now.getTime() - 24 * 60 * 60 * 1000)),
        notExists(db.select({ id: oauthConsent.id }).from(oauthConsent).where(eq(oauthConsent.clientId, oauthClient.clientId))),
      ),
    )
    .returning({ id: oauthClient.id });
  return rows.length;
}
