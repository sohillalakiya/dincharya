import path from "node:path";
import { config } from "dotenv";

config({ path: path.join(__dirname, "..", "..", ".env.local") });

export default async function globalSetup() {
  // src/server/auth.ts (used by seed()) wires up the global db singleton from DATABASE_URL at
  // import time, so point it at the test database before importing anything that pulls it in.
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;

  const { resetDb, testDb } = await import("../helpers/db");
  const { seed } = await import("../../src/server/seed");
  const { setupWorkspaceAdminFixture, setupWorkItemsFixture, setupDailyPlanFixture, setupBoardFixture, setupDigestFixture, setupPagingFixture } =
    await import("./fixtures");

  await resetDb();
  await seed(testDb, {
    orgName: process.env.ORG_NAME,
    superAdminEmail: process.env.SUPERADMIN_EMAIL,
    superAdminPassword: process.env.SUPERADMIN_PASSWORD,
  });

  // auth.spec.ts changes the env Super Admin's own password; this fixture never touches that flow,
  // it only uses the Super Admin's actor to set up Task 3.5's workspace/user/project fixture.
  await setupWorkspaceAdminFixture(testDb, process.env.SUPERADMIN_EMAIL!);
  // Task 4.9's work-items.spec.ts fixture: Asha/Leo and WEB-3 (already over estimate).
  await setupWorkItemsFixture(testDb, process.env.SUPERADMIN_EMAIL!);
  // Task 5.6's daily-plan.spec.ts fixture: WEB-5/WEB-7, Asha's EOD-submitted day1 plan, and Ravi + Ops/OPS.
  await setupDailyPlanFixture(testDb, process.env.SUPERADMIN_EMAIL!);
  // Task 7.6's board.spec.ts fixture: Nina (backdated join), 30 days of board/summary history for
  // Leo/Asha/Ravi, a holiday and Ravi's leave days — must run last since it depends on Ravi already
  // being a WEB member (added by setupDailyPlanFixture above).
  await setupBoardFixture(testDb, process.env.SUPERADMIN_EMAIL!);
  // Task 9.5's digest.spec.ts fixture: its own workspace (Digest Team/DIG, every day a working day,
  // due times just past midnight) and users (Lata, Arun, Rohan), so the tick it triggers has a
  // known digest to show without touching the other specs' data.
  await setupDigestFixture(testDb, process.env.SUPERADMIN_EMAIL!);
  // work-items-paging.spec.ts: its own workspace (Paging Team/PG) with 30 items over two dates.
  await setupPagingFixture(testDb, process.env.SUPERADMIN_EMAIL!);
}
