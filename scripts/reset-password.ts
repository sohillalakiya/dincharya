import { config } from "dotenv";

config({ path: ".env.local" });

/**
 * `USER_EMAIL=... NEW_PASSWORD=... pnpm user:reset-password`: sets a temporary password for any user
 * (the Super Admin included) on the database in `DATABASE_URL`, revokes their sessions and makes
 * them change it at the next login. For when no Super Admin can log in. See docs/operations.md.
 */
async function main() {
  const email = process.env.USER_EMAIL;
  const newPassword = process.env.NEW_PASSWORD;
  if (!email || !newPassword) {
    console.error("Set USER_EMAIL and NEW_PASSWORD, for example USER_EMAIL=a@b.c NEW_PASSWORD=... pnpm user:reset-password");
    process.exit(1);
  }

  // Dynamic import: `db` pulls in `src/server/env.ts` at import time, so it must not be required
  // until after `config()` above has populated `process.env` from `.env.local`.
  const { db } = await import("../src/server/db");
  const { resetPasswordByEmail } = await import("../src/server/services/users");
  const result = await resetPasswordByEmail(db, { email, newPassword });
  console.log(JSON.stringify(result));
  await db.$client.end();
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
