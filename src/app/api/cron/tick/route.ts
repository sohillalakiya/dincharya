import { isValidCronAuth } from "@/server/cron-auth";
import { env } from "@/server/env";
import { runDueChecks } from "@/server/scheduler/run-due-checks";

/**
 * The scheduler's trigger: `POST` with `Authorization: Bearer $CRON_SECRET` runs `runDueChecks` with
 * the real clock and returns its `TickSummary` as JSON (401 without the right secret). Only
 * `pnpm tick --at` can run the checks at another time.
 *
 * The plan asked for `dynamic = 'force-dynamic'`; with Cache Components on (`next.config.ts`), that
 * segment config is not allowed, and a `POST` handler is never prerendered anyway.
 */
export async function POST(request: Request): Promise<Response> {
  if (!isValidCronAuth(request.headers.get("authorization"), env.CRON_SECRET)) {
    return Response.json({ code: "UNAUTHENTICATED", message: "Unauthorized" }, { status: 401 });
  }
  const summary = await runDueChecks(new Date());
  return Response.json(summary, { headers: { "Cache-Control": "no-store" } });
}
