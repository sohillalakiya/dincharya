import { connection } from "next/server";
import { isValidCronAuth } from "@/server/cron-auth";
import { env } from "@/server/env";
import { runDueChecks } from "@/server/scheduler/run-due-checks";

/**
 * The scheduler's trigger: `POST` (GitHub Actions) or `GET` (Vercel Cron, which sends `GET` with
 * the same `Authorization: Bearer $CRON_SECRET`; `ISSUES.md` B8) runs `runDueChecks` with the real
 * clock and returns its `TickSummary` as JSON (401 without the right secret, 500 when a workspace
 * failed). Only `pnpm tick --at` can run the checks at another time.
 *
 * The plan asked for `dynamic = 'force-dynamic'`; with Cache Components on (`next.config.ts`), that
 * segment config is not allowed. A `POST` handler is never prerendered; `GET` calls `connection()`
 * so it never is either.
 */
export async function POST(request: Request): Promise<Response> {
  if (!isValidCronAuth(request.headers.get("authorization"), env.CRON_SECRET)) {
    return Response.json({ code: "UNAUTHENTICATED", message: "Unauthorized" }, { status: 401 });
  }
  const summary = await runDueChecks(new Date());
  // A workspace that failed answers 500, so `curl -f` turns the GitHub run red (B4); the body still
  // carries every workspace's result, the others having run.
  const failed = summary.workspaces.some((w) => w.error);
  return Response.json(summary, { status: failed ? 500 : 200, headers: { "Cache-Control": "no-store" } });
}

/** Vercel Cron's trigger: the same as `POST`, never prerendered or cached. */
export async function GET(request: Request): Promise<Response> {
  await connection();
  return POST(request);
}
