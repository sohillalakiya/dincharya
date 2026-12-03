import { env } from "../src/server/env";

const LOCAL_HOSTNAMES = ["localhost", "127.0.0.1", "::1"];

async function main() {
  // Local only: a demo seed must never run against a real (Vercel/Neon) database. Checked, and
  // the process exited, before `db` (or anything that imports it) is ever touched.
  const { hostname } = new URL(env.DATABASE_URL);
  if (!LOCAL_HOSTNAMES.includes(hostname)) {
    console.error(`db:seed:demo refuses a non-local DATABASE_URL (hostname: ${hostname})`);
    process.exit(1);
  }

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
