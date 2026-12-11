import { lt, sql } from "drizzle-orm";
import type { createDb } from "@/server/db";
import { mcpRateLimits } from "@/server/db/schema";

type Db = ReturnType<typeof createDb>;

/** Requests one token may make to `/api/mcp` in a clock minute (`ISSUES.md` M1). */
export const MCP_CALLS_PER_MINUTE = 60;

const MINUTE_MS = 60_000;

/**
 * Counts one request for `tokenKey` in the current clock minute and says whether it is within the
 * limit. Over it, `retryAfter` is the whole seconds until the next minute starts (at least 1). The
 * count is one upsert, so concurrent requests on different serverless instances share it.
 */
export async function takeMcpCall(db: Db, tokenKey: string, now: Date): Promise<{ ok: true } | { ok: false; retryAfter: number }> {
  const windowStart = new Date(Math.floor(now.getTime() / MINUTE_MS) * MINUTE_MS);
  const [row] = await db
    .insert(mcpRateLimits)
    .values({ tokenKey, windowStart, count: 1 })
    .onConflictDoUpdate({
      target: [mcpRateLimits.tokenKey, mcpRateLimits.windowStart],
      set: { count: sql`${mcpRateLimits.count} + 1` },
    })
    .returning({ count: mcpRateLimits.count });
  if ((row?.count ?? 1) <= MCP_CALLS_PER_MINUTE) return { ok: true };
  const retryAfter = Math.max(1, Math.ceil((windowStart.getTime() + MINUTE_MS - now.getTime()) / 1000));
  return { ok: false, retryAfter };
}

/** Deletes counting windows older than an hour; the tick calls it. Returns how many were removed. */
export async function pruneMcpRateLimits(db: Db, now: Date): Promise<number> {
  const rows = await db
    .delete(mcpRateLimits)
    .where(lt(mcpRateLimits.windowStart, new Date(now.getTime() - 60 * MINUTE_MS)))
    .returning({ key: mcpRateLimits.tokenKey });
  return rows.length;
}
