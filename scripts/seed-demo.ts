import { config } from "dotenv";
import { assertLocalDatabase } from "../src/lib/local-database";

config({ path: ".env.local" });

async function main() {
  // Dynamic import: `env` reads `process.env` at import time, so it must not be required until
  // after `config()` above has populated it from `.env.local`.
  const { env } = await import("../src/server/env");

  // Local only: a demo seed must never run against a real (Vercel/Neon) database. Checked before
  // `db` (or anything that imports it) is ever touched; the throw exits the process with code 1.
  assertLocalDatabase(env.DATABASE_URL);

  const { db } = await import("../src/server/db");
  const { seedDemo } = await import("../src/server/seed-demo");
  const result = await seedDemo(db);
  console.log(JSON.stringify(result));
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
