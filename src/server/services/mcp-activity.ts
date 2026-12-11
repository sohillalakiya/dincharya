import { desc, eq, lt } from "drizzle-orm";
import type { createDb } from "@/server/db";
import { mcpWriteLog } from "@/server/db/schema";
import type { Actor } from "@/server/session";

type Db = ReturnType<typeof createDb>;

/** How many recent assistant writes `/profile` lists. */
export const RECENT_ACTIVITY_LIMIT = 20;

/** How long the write log keeps a row (`ISSUES.md` M3). */
export const WRITE_LOG_DAYS = 90;

export type McpActivityRow = {
  id: string;
  tool: string;
  target: string | null;
  tokenLabel: string;
  ok: boolean;
  code: string | null;
  createdAt: Date;
};

/** The actor's own most recent write calls through an AI assistant, newest first. */
export async function listMyMcpActivity(db: Db, actor: Actor): Promise<McpActivityRow[]> {
  return db
    .select({
      id: mcpWriteLog.id,
      tool: mcpWriteLog.tool,
      target: mcpWriteLog.target,
      tokenLabel: mcpWriteLog.tokenLabel,
      ok: mcpWriteLog.ok,
      code: mcpWriteLog.code,
      createdAt: mcpWriteLog.createdAt,
    })
    .from(mcpWriteLog)
    .where(eq(mcpWriteLog.userId, actor.userId))
    .orderBy(desc(mcpWriteLog.createdAt))
    .limit(RECENT_ACTIVITY_LIMIT);
}

/** Deletes write log rows older than `WRITE_LOG_DAYS`; the tick calls it. Returns how many were removed. */
export async function pruneMcpWriteLog(db: Db, now: Date): Promise<number> {
  const rows = await db
    .delete(mcpWriteLog)
    .where(lt(mcpWriteLog.createdAt, new Date(now.getTime() - WRITE_LOG_DAYS * 24 * 60 * 60 * 1000)))
    .returning({ id: mcpWriteLog.id });
  return rows.length;
}
