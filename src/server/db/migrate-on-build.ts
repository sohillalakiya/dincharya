/**
 * Whether a build should apply pending migrations, and which address to use. Used by
 * `scripts/migrate-on-build.ts`, which `pnpm build` runs before `next build`.
 *
 * - Vercel production builds migrate (`VERCEL_ENV=production`): merging to `main` migrates the
 *   pilot database, then deploys. Preview builds (pull requests) never do, even when their
 *   `DATABASE_URL` points at the pilot, so an unmerged change can't alter the live schema.
 * - Any other host opts in with `MIGRATE_ON_BUILD=1` (a company server, `operations.md`).
 * - Local builds and CI don't migrate.
 */
export function shouldMigrateOnBuild(env: Record<string, string | undefined>): boolean {
  return env.VERCEL_ENV === "production" || env.MIGRATE_ON_BUILD === "1";
}

/**
 * The direct (unpooled) form of a Neon connection string: Neon's pooled host is the direct host with
 * `-pooler` after the endpoint id (`ep-x-pooler.<region>.aws.neon.tech`). Migrations run on the direct
 * host, as Neon advises. Any other URL is returned unchanged.
 */
export function directDatabaseUrl(databaseUrl: string): string {
  let url: URL;
  try {
    url = new URL(databaseUrl);
  } catch {
    return databaseUrl;
  }
  if (!url.hostname.endsWith(".neon.tech")) return databaseUrl;
  const [endpoint, ...rest] = url.hostname.split(".");
  if (!endpoint.endsWith("-pooler")) return databaseUrl;
  url.hostname = [endpoint.slice(0, -"-pooler".length), ...rest].join(".");
  return url.toString();
}
