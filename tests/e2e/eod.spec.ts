import path from "node:path";
import { and, eq } from "drizzle-orm";
import { config } from "dotenv";
import { expect, test } from "@playwright/test";

// Same explicit dotenv load global-setup.ts does, so `TEST_DATABASE_URL`/`ASHA_EMAIL`-style env vars
// are available in this file regardless of whether a Playwright worker process inherits the main
// process's env — this spec needs `testDb` directly (fixture setup, and the "checked through the
// database" notifications assertion Task 6.5's brief calls for).
config({ path: path.join(__dirname, "..", "..", ".env.local") });

// Imported after the dotenv config above: `tests/helpers/db.ts` reads `process.env.TEST_DATABASE_URL`
// at module load time.
import { testDb } from "../helpers/db";
import { dayPlans, notifications, planEntries, projects, user, workItems, workspaces } from "../../src/server/db/schema";
import { createWorkItem } from "../../src/server/services/work-items";
import { loadActor } from "../../src/server/session";
import { localDate, previousWorkingDay } from "../../src/server/time";
import { ASHA_EMAIL, ASHA_PASSWORD, LEO_EMAIL, WEB_PROJECT_KEY, WEB_TEAM_SLUG } from "./fixtures";

const WEB3_TITLE = "Existing bug already over estimate";
const PARTIAL_ITEM_TITLE = "Add unit tests for payment flow";
const OVERRUN_ITEM_TITLE = "Payment retry logic flakes under load";
const FOOTER_ITEM_TITLE = "Fix footer links";
const PARTIAL_NOTE = "Covered the happy path; edge cases still pending.";
const OVERRUN_NOTE = "Retry path rewritten; load test still to run.";
const OVERRUN_REASON = "Needed a deeper rewrite of the retry/backoff logic than estimated.";
const BLOCKER_DESCRIPTION = "Waiting on the payments team to confirm the retry contract.";

// Same defaults `resolveSchedule` in services/workspaces.ts falls back to; `fixtures.ts`'s own copy
// of this (not exported) is identical — Web Team is created with no schedule overrides.
const WEB_TEAM_SCHEDULE = {
  timezone: "Asia/Kolkata",
  workingDays: [1, 2, 3, 4, 5],
  planDueTime: "10:30",
  eodDueTime: "19:00",
};

/**
 * This file sorts alphabetically right after `daily-plan.spec.ts` and before `schedule-settings.spec.ts`
 * (confirmed with `pnpm exec playwright test --list`: auth, board, daily-plan, eod, schedule-settings,
 * smoke, work-items, workspace-admin), so by the time it runs, Asha's account already has a *submitted* (not yet EOD'd)
 * plan for today with WEB-3 kept, "Add unit tests for payment flow" added, and "Fix footer links"
 * created (`daily-plan.spec.ts`'s own leftover state, per Task 6.5's controller notes).
 *
 * Option (a) vs (b) from Task 6.5's controller notes: this test builds on that leftover state for the
 * login/plan/Partial-note parts (cheapest, option (a)) but does NOT reuse WEB-3 for the
 * overrun/new-estimate part. WEB-3 is already over estimate (`setupWorkItemsFixture`'s own two
 * submitted-day-plan history), but resolving an overrun by raising the estimate
 * (`newEstimateDays` > days worked) mathematically clears `isOverEstimate` for that item — reusing
 * WEB-3 here would retroactively break `work-items.spec.ts`'s later "Leo ... sees WEB-3 is over
 * estimate" assertion, since that file runs after this one in the same shared test database. This
 * was found by actually running the full e2e suite, per this task's own instruction to do so (the
 * "shared-server ordering risk" it calls out). So: WEB-3 is removed from today's plan before the EOD
 * (it's otherwise untouched — no overrun note, no estimate change, no status change), and a second,
 * dedicated work item with the same two-day over-estimate history is created below, used only by
 * this spec, for the overrun/new-estimate demonstration instead.
 */
test.beforeAll(async () => {
  // Better Auth rate-limits /sign-in/email to 3 requests per 10s per IP (src/server/auth.ts's
  // `rateLimit: { enabled: true }`). This file runs immediately after daily-plan.spec.ts, which itself
  // logs in twice (Asha, Ravi); this spec logs in once more (Asha) — same precedent as every other
  // file's own beforeAll pause.
  await new Promise((resolve) => setTimeout(resolve, 10_500));

  const [asha] = await testDb.select({ id: user.id, orgId: user.orgId }).from(user).where(eq(user.email, ASHA_EMAIL));
  if (!asha) throw new Error("Asha not found — setupWorkItemsFixture must run first");
  const ashaActor = await loadActor(testDb, asha.id);
  if (!ashaActor) throw new Error("Could not load Asha's actor");

  const [webWs] = await testDb
    .select({ id: workspaces.id })
    .from(workspaces)
    .where(and(eq(workspaces.orgId, asha.orgId), eq(workspaces.slug, WEB_TEAM_SLUG)));
  if (!webWs) throw new Error("Web Team workspace not found");
  const [webProject] = await testDb
    .select({ id: projects.id })
    .from(projects)
    .where(and(eq(projects.workspaceId, webWs.id), eq(projects.key, WEB_PROJECT_KEY)));
  if (!webProject) throw new Error("WEB project not found");

  const overrunItem = await createWorkItem(testDb, ashaActor, {
    projectId: webProject.id,
    source: "list",
    type: "bug",
    title: OVERRUN_ITEM_TITLE,
    description: "Intermittent duplicate charges when the payment gateway retries under load.",
    priority: "high",
    estimateDays: 1,
    assigneeId: asha.id,
  });

  // Same two-submitted-day-plan-history shape `setupWorkItemsFixture` gives WEB-3 (so this item is
  // over estimate before this spec even opens the EOD form), but added to the *existing* day1/day2
  // day_plans rows (shared with WEB-3/WEB-5) rather than new ones — (userId, projectId, date) is
  // unique, and those rows already exist from `setupWorkItemsFixture`/`setupDailyPlanFixture`.
  const holidays = new Set<string>();
  const today = localDate(WEB_TEAM_SCHEDULE, new Date());
  const day1 = previousWorkingDay(WEB_TEAM_SCHEDULE, today, holidays);
  const day2 = previousWorkingDay(WEB_TEAM_SCHEDULE, day1, holidays);

  const historyPlans = await testDb
    .select({ id: dayPlans.id, date: dayPlans.date })
    .from(dayPlans)
    .where(and(eq(dayPlans.userId, asha.id), eq(dayPlans.projectId, webProject.id)));

  for (const [i, date] of [day1, day2].entries()) {
    const plan = historyPlans.find((p) => p.date === date);
    if (!plan) throw new Error(`Asha's day plan for ${date} not found — setupWorkItemsFixture must run first`);
    await testDb.insert(planEntries).values({
      orgId: asha.orgId,
      dayPlanId: plan.id,
      workItemId: overrunItem.id,
      // Past whatever positions WEB-3/WEB-5 already occupy on these rows; never rendered in the UI.
      position: 10 + i,
      status: "planned",
    });
  }

  await testDb.update(workItems).set({ status: "in_progress", updatedAt: new Date() }).where(eq(workItems.id, overrunItem.id));
});

test("Asha submits her EOD with an overrun, then raises a blocker that alerts Leo", async ({ page }) => {
  await test.step("Asha logs in", async () => {
    await page.goto("/login");
    await page.getByLabel("Email").fill(ASHA_EMAIL);
    await page.getByLabel("Password").fill(ASHA_PASSWORD);
    await page.getByRole("button", { name: "Log in" }).click();
    await expect(page).toHaveURL(/\/today$/);
  });

  const projectLi = page.locator("li").filter({ has: page.getByRole("link", { name: "Website (WEB)" }) });
  const entriesSection = projectLi.locator("section").filter({ has: page.getByRole("heading", { name: "Today's entries" }) });
  const eodSection = projectLi.locator("section").filter({ has: page.getByRole("heading", { name: "End of day" }) });

  await test.step("Remove WEB-3 from today's plan (see the file-level comment above for why)", async () => {
    const web3Entry = entriesSection.locator("li").filter({ hasText: WEB3_TITLE });
    await expect(web3Entry).toBeVisible();
    await web3Entry.getByRole("button", { name: "Remove" }).click();
    await expect(entriesSection.locator("li").filter({ hasText: WEB3_TITLE })).toHaveCount(0);
  });

  await test.step("Asha adds the over-estimate item to today's plan", async () => {
    await projectLi.getByPlaceholder("Search by number, title or tag").fill("Payment retry");
    // Results appear as you type; there is no Search button.

    // Scoped to the picker: on a non-working day, or on a working day before plan-due, the
    // "Yesterday's EOD" section is also on the page and lists this item (it is on day1's plan).
    const pickerSection = projectLi.locator("section").filter({ has: page.getByRole("heading", { name: "Pick work item" }) });
    const resultRow = pickerSection.locator("li").filter({ hasText: OVERRUN_ITEM_TITLE });
    await expect(resultRow).toBeVisible();
    await resultRow.getByRole("button", { name: "Add" }).click();
    await expect(entriesSection.locator("li").filter({ hasText: OVERRUN_ITEM_TITLE })).toBeVisible();

    // `EodForm` derives its rows from `entries` on every render, so the new row is there without a
    // reload; reloading anyway covers the common real-world path of picking the item up in one page
    // load and doing the EOD in a later one.
    await page.reload();
  });

  const partialRow = eodSection.locator("li").filter({ hasText: PARTIAL_ITEM_TITLE });
  const footerRow = eodSection.locator("li").filter({ hasText: FOOTER_ITEM_TITLE });
  const overrunRow = eodSection.locator("li").filter({ hasText: OVERRUN_ITEM_TITLE });

  // Each EOD row is collapsed behind its header, one open at a time (user's call, 2026-12-08). Opens the
  // row unless it is already open (a click on an open header would close it).
  async function openRow(row: typeof partialRow) {
    const header = row.getByRole("button").first();
    if ((await header.getAttribute("aria-expanded")) !== "true") await header.click();
    await expect(header).toHaveAttribute("aria-expanded", "true");
  }

  // No row was ticked "Goal done" during the day, so none starts with a status (Done also closes the
  // work item, user's call, 2026-12-09), and the form refuses to submit until each has one.
  await test.step("With no status picked, submitting asks for one", async () => {
    await expect(partialRow.getByText("Status needed")).toBeVisible();
    await eodSection.getByRole("button", { name: "Submit EOD" }).click();
    await expect(partialRow.getByText("Needs fixing")).toBeVisible();
    await openRow(partialRow);
    await expect(partialRow.getByRole("alert").filter({ hasText: "Pick a status" })).toBeVisible();
  });

  await test.step("Partial with no note gives 'A note is required'", async () => {
    await openRow(partialRow);
    await partialRow.locator("select").selectOption("partial");
    await openRow(footerRow);
    await footerRow.locator("select").selectOption("done");
    await expect(footerRow.getByText("Done closes the work item.")).toBeVisible();
    await openRow(overrunRow);
    await overrunRow.locator("select").selectOption("partial");
    await eodSection.getByRole("button", { name: "Submit EOD" }).click();
    // A row with an error says so in its header even while closed; a failed submit opens the first such row.
    await expect(partialRow.getByText("Needs fixing")).toBeVisible();
    await expect(eodSection.locator("li").filter({ has: page.getByRole("button", { expanded: true }) })).toHaveCount(1);
    await openRow(partialRow);
    await expect(partialRow.getByRole("alert").filter({ hasText: "A note is required" })).toBeVisible();
  });

  await test.step("Add the note; the over-estimate item gets an overrun reason and new estimate 4", async () => {
    await partialRow.getByLabel(/^Note/).fill(PARTIAL_NOTE);
    await openRow(overrunRow);
    await overrunRow.getByLabel(/^Note/).fill(OVERRUN_NOTE);
    await overrunRow.getByLabel("Overrun reason").fill(OVERRUN_REASON);
    await overrunRow.getByLabel("New estimate (days)").fill("4");
    await eodSection.getByRole("button", { name: "Submit EOD" }).click();
  });

  await test.step("EOD submitted: the project closes for the day and leaves only a summary (user's call, 2026-12-08)", async () => {
    await expect(projectLi.getByText("Day closed")).toBeVisible();
    await expect(eodSection).toHaveCount(0);
    await expect(entriesSection).toHaveCount(0);
    await expect(projectLi.getByText("EOD submitted")).toBeVisible();
  });

  await test.step("Done closed its work item; the Partial ones stay open", async () => {
    const rows = await testDb.select({ title: workItems.title, status: workItems.status }).from(workItems);
    const statusOf = (title: string) => rows.find((r) => r.title === title)?.status;
    expect(statusOf(FOOTER_ITEM_TITLE)).toBe("done");
    expect(statusOf(PARTIAL_ITEM_TITLE)).not.toBe("done");
    expect(statusOf(OVERRUN_ITEM_TITLE)).not.toBe("done");
  });

  await test.step("The summary links to Asha's record on the board, which holds the EOD", async () => {
    await projectLi.getByRole("link", { name: "View your record on the board" }).click();
    await expect(page).toHaveURL(new RegExp(`/w/${WEB_TEAM_SLUG}/p/${WEB_PROJECT_KEY}/board\\?date=.+&member=`));
    await expect(page.getByText(PARTIAL_NOTE)).toBeVisible();
  });

  await test.step("The calendar leaf opens earlier days, read-only (user's call, 2026-12-08)", async () => {
    await page.goto("/today");
    await page.getByRole("link", { name: "Previous day" }).click();
    await expect(page).toHaveURL(/\/today\?date=\d{4}-\d{2}-\d{2}$/);
    await expect(page.getByRole("heading", { name: "Your day" })).toBeVisible();

    // Asha's previous working day: its EOD was sent (fixture), and the over-estimate item was on it.
    const today = localDate(WEB_TEAM_SCHEDULE, new Date());
    const day1 = previousWorkingDay(WEB_TEAM_SCHEDULE, today, new Set());
    await page.goto(`/today?date=${day1}`);
    await expect(page.getByRole("heading", { name: "Your day" })).toBeVisible();
    await expect(page.getByRole("link", { name: OVERRUN_ITEM_TITLE, exact: true })).toBeVisible();
    await expect(page.getByText(/^Sent \d/).first()).toBeVisible();
    await expect(page.getByRole("button", { name: "Submit plan" })).toHaveCount(0);

    // A future date is not a day to look at: it goes back to Today.
    await page.goto("/today?date=2999-01-01");
    await expect(page).toHaveURL(/\/today$/);

    await page.goto(`/today?date=${day1}`);
    await page.getByRole("link", { name: "Back to today" }).click();
    await expect(page).toHaveURL(/\/today$/);
    await expect(page.getByRole("heading", { name: "Today" })).toBeVisible();
  });

  await test.step("The over-estimate item's page shows the overrun note", async () => {
    // 50 a page, so the item is on the first one whatever else the fixtures put in WEB.
    await page.goto(`/w/${WEB_TEAM_SLUG}/p/${WEB_PROJECT_KEY}/work-items?size=50`);
    await page.getByRole("link", { name: OVERRUN_ITEM_TITLE, exact: true }).click();
    await expect(page.getByRole("heading", { name: new RegExp(OVERRUN_ITEM_TITLE) })).toBeVisible();
    await expect(page.getByText(OVERRUN_REASON)).toBeVisible();
    await expect(page.getByText("1 → 4 days")).toBeVisible();
  });

  await test.step("Asha raises a blocker on it", async () => {
    await page.getByRole("button", { name: "Raise blocker" }).click();
    const dialog = page.getByRole("dialog", { name: "Raise blocker" });
    await dialog.getByLabel("Description").fill(BLOCKER_DESCRIPTION);
    await dialog.getByRole("button", { name: "Raise", exact: true }).click();
    await expect(dialog).toHaveCount(0);
    await expect(page.getByText(BLOCKER_DESCRIPTION)).toBeVisible();
  });

  await test.step("Leo's notifications table has a blocker_raised row (checked through the database — the bell comes in sprint 9)", async () => {
    const [leo] = await testDb.select({ id: user.id }).from(user).where(eq(user.email, LEO_EMAIL));
    expect(leo).toBeTruthy();

    const rows = await testDb
      .select()
      .from(notifications)
      .where(and(eq(notifications.recipientId, leo!.id), eq(notifications.type, "blocker_raised")));
    expect(rows.length).toBeGreaterThan(0);
  });
});
