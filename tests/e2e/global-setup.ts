import path from "node:path";
import { config } from "dotenv";

config({ path: path.join(__dirname, "..", "..", ".env.local") });

export default async function globalSetup() {
  // src/server/auth.ts (used by seed()) wires up the global db singleton from DATABASE_URL at
  // import time, so point it at the test database before importing anything that pulls it in.
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;

  const { resetDb, testDb } = await import("../helpers/db");
  const { seed } = await import("../../src/server/seed");
  await resetDb();
  await seed(testDb, {
    orgName: process.env.ORG_NAME,
    superAdminEmail: process.env.SUPERADMIN_EMAIL,
    superAdminPassword: process.env.SUPERADMIN_PASSWORD,
  });
}
