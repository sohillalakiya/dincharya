import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import { directDatabaseUrl, shouldMigrateOnBuild } from "../src/server/db/migrate-on-build";

/**
 * `pnpm build` runs this before `next build`. On a Vercel production build (or with
 * `MIGRATE_ON_BUILD=1`) it applies pending migrations in `drizzle/` to `DATABASE_URL`, through
 * Neon's direct host. Anywhere else it does nothing. A failed migration fails the build, so the
 * version already live keeps running.
 */
async function main() {
  if (!shouldMigrateOnBuild(process.env)) {
    console.log("[migrate-on-build] skipped: not a production build");
    return;
  }
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("[migrate-on-build] DATABASE_URL is not set");

  const pool = new Pool({ connectionString: directDatabaseUrl(databaseUrl), max: 1 });
  try {
    await migrate(drizzle(pool), { migrationsFolder: "./drizzle" });
    console.log("[migrate-on-build] migrations applied");
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error("[migrate-on-build] failed:", error);
  process.exit(1);
});
