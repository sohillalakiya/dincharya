import { config } from "dotenv";

config({ path: ".env.local" });

/**
 * `pnpm tick:loop`: runs the scheduled checks now, then at minute 15 of every odd hour IST (the
 * schedule in docs/architecture/scheduler.md), until stopped. For local development and for a
 * self-hosted server without an external cron. A failed run is logged and the loop carries on.
 */
async function main() {
  const { db } = await import("../src/server/db");
  const { runDueChecks } = await import("../src/server/scheduler/run-due-checks");
  const { nextTickAt } = await import("../src/server/scheduler/next-tick");

  async function runOnce() {
    try {
      const summary = await runDueChecks(new Date(), db);
      console.log(JSON.stringify(summary));
    } catch (error) {
      console.error(error);
    }
  }

  await runOnce();
  for (;;) {
    const next = nextTickAt(new Date());
    console.log(`next tick at ${next.toISOString()}`);
    await new Promise((resolve) => setTimeout(resolve, next.getTime() - Date.now()));
    await runOnce();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
