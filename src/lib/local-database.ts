const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "[::1]"]);

/**
 * Throws unless `url` points at a database on this machine. `pnpm db:seed:demo` calls it before it
 * touches the database, so demo data can never be written to the pilot (Neon) database.
 */
export function assertLocalDatabase(url: string): void {
  let hostname: string;
  try {
    hostname = new URL(url).hostname;
  } catch {
    throw new Error("Demo seed runs only on a local database (DATABASE_URL is not a valid URL)");
  }
  if (!LOCAL_HOSTNAMES.has(hostname)) {
    throw new Error(`Demo seed runs only on a local database (hostname: ${hostname})`);
  }
}
