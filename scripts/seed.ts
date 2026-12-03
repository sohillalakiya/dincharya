import { config } from "dotenv";

config({ path: ".env.local" });

async function main() {
  // Dynamic import: `db`/`seed` pull in `src/server/env.ts` at import time, so they must not be
  // required until after `config()` above has populated `process.env` from `.env.local`.
  const { db } = await import("../src/server/db");
  const { seed } = await import("../src/server/seed");

  const result = await seed(db, {
    orgName: process.env.ORG_NAME,
    superAdminEmail: process.env.SUPERADMIN_EMAIL,
    superAdminPassword: process.env.SUPERADMIN_PASSWORD,
  });
  console.log(JSON.stringify(result));
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
