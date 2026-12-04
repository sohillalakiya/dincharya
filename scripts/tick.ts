import { config } from "dotenv";

config({ path: ".env.local" });

/** `pnpm tick [--at <ISO time>]`: runs the scheduled checks once and prints the JSON summary. */
function parseAt(argv: string[]): Date {
  const i = argv.indexOf("--at");
  if (i === -1) return new Date();
  const value = argv[i + 1];
  const at = value ? new Date(value) : new Date(Number.NaN);
  if (Number.isNaN(at.getTime())) {
    console.error(`--at needs an ISO time, for example --at "2026-12-03T01:15:00+05:30" (got: ${value ?? "nothing"})`);
    process.exit(1);
  }
  return at;
}

async function main() {
  const at = parseAt(process.argv.slice(2));
  // Dynamic import: `db` pulls in `src/server/env.ts` at import time, so it must not be required
  // until after `config()` above has populated `process.env` from `.env.local`.
  const { db } = await import("../src/server/db");
  const { runDueChecks } = await import("../src/server/scheduler/run-due-checks");
  const summary = await runDueChecks(at, db);
  console.log(JSON.stringify(summary, null, 2));
  await db.$client.end();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
