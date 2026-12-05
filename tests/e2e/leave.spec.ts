import { expect, test } from "@playwright/test";
import { formatDay } from "../../src/lib/format";
import { isWorkingDay, localDate, nextWorkingDay } from "../../src/server/time";
import { ASHA_EMAIL, ASHA_PASSWORD, LEO_EMAIL, LEO_PASSWORD, WEB_PROJECT_KEY, WEB_TEAM_SLUG } from "./fixtures";

// Same defaults `resolveSchedule` in services/workspaces.ts falls back to; `fixtures.ts`'s own copy
// of this (not exported) is identical — Web Team is created with no schedule overrides.
const WEB_TEAM_SCHEDULE = {
  timezone: "Asia/Kolkata",
  workingDays: [1, 2, 3, 4, 5],
  planDueTime: "10:30",
  eodDueTime: "19:00",
};

/** The next Monday strictly after `date` (a `yyyy-MM-dd` string, UTC-based like every `date` column). */
function nextMonday(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  let t = Date.UTC(year, month - 1, day);
  do {
    t += 86_400_000;
  } while (new Date(t).getUTCDay() !== 1);
  return new Date(t).toISOString().slice(0, 10);
}

/** `date` (a `yyyy-MM-dd` string) shifted back by `days` calendar days, UTC-based like `nextMonday`. */
function daysBefore(date: string, days: number): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day) - days * 86_400_000).toISOString().slice(0, 10);
}

// This file sorts alphabetically right after `eod.spec.ts` and before `schedule-settings.spec.ts`
// (confirmed with `pnpm exec playwright test --list`: auth, board, daily-plan, eod, leave,
// schedule-settings, smoke, work-items, workspace-admin).
test.beforeAll(async () => {
  // Better Auth rate-limits /sign-in/email to 3 requests per 10s per IP (src/server/auth.ts's
  // `rateLimit: { enabled: true }`). eod.spec.ts (right before this file) logs in once (Asha); this
  // spec logs in twice (Asha, Leo) — same precedent as every other file's own beforeAll pause.
  await new Promise((resolve) => setTimeout(resolve, 10_500));
});

test("Asha adds full-day leave for next Monday and sees it on /leave", async ({ page }) => {
  const today = localDate(WEB_TEAM_SCHEDULE, new Date());
  const monday = nextMonday(today);

  await test.step("Asha logs in", async () => {
    await page.goto("/login");
    await page.getByLabel("Email").fill(ASHA_EMAIL);
    await page.getByLabel("Password").fill(ASHA_PASSWORD);
    await page.getByRole("button", { name: "Log in" }).click();
    await expect(page).toHaveURL(/\/today$/);
  });

  await test.step("Asha opens My leave from the user menu", async () => {
    await page.getByRole("banner").getByRole("button", { name: "Account" }).click();
    await page.getByRole("menuitem", { name: "My leave" }).click();
    await expect(page).toHaveURL(/\/leave$/);
  });

  await test.step("Asha adds full-day leave for next Monday", async () => {
    await page.getByLabel("Date").fill(monday);
    await page.getByRole("button", { name: "Add leave" }).click();
    // /leave shows each date formatted ("Mon, 7 Dec 2026"), not as the stored yyyy-MM-dd.
    const row = page.getByRole("listitem").filter({ hasText: formatDay(monday) });
    await expect(row).toBeVisible();
    await expect(row.getByText("Full day")).toBeVisible();
    await expect(row.getByRole("button", { name: "Remove" })).toBeVisible();
  });

  await test.step("Asha adds a past leave day; it has no Remove button, unlike Monday's", async () => {
    const pastDate = daysBefore(today, 3);
    await page.getByLabel("Date").fill(pastDate);
    await page.getByRole("button", { name: "Add leave" }).click();
    const pastRow = page.getByRole("listitem").filter({ hasText: formatDay(pastDate) });
    await expect(pastRow).toBeVisible();
    await expect(pastRow.getByRole("button", { name: "Remove" })).toHaveCount(0);

    const mondayRow = page.getByRole("listitem").filter({ hasText: formatDay(monday) });
    await expect(mondayRow.getByRole("button", { name: "Remove" })).toBeVisible();
  });
});

test("Leo records leave for Ravi from the board for today and sees him on leave, then removes it", async ({ page }) => {
  await test.step("Leo logs in", async () => {
    await page.goto("/login");
    await page.getByLabel("Email").fill(LEO_EMAIL);
    await page.getByLabel("Password").fill(LEO_PASSWORD);
    await page.getByRole("button", { name: "Log in" }).click();
    await expect(page).toHaveURL(/\/today$/);
  });

  const today = localDate(WEB_TEAM_SCHEDULE, new Date());
  // Recording leave only shows "On leave" on a working day (a non-working day's badge always reads
  // "Not a working day", leave or no leave — see states.ts's precedence). Pin to a real working day
  // so this test doesn't flake whenever it happens to run on a weekend.
  const workingDay = isWorkingDay(WEB_TEAM_SCHEDULE, today, new Set()) ? today : nextWorkingDay(WEB_TEAM_SCHEDULE, today, new Set());
  const pastDate = daysBefore(workingDay, 3);

  await test.step("Leo opens the board for a working day", async () => {
    await page.goto(`/w/${WEB_TEAM_SLUG}/p/${WEB_PROJECT_KEY}/board?date=${workingDay}`);
    await expect(page.getByRole("link", { name: "Summary" })).toBeVisible();
  });

  // The root `<div>` `MemberRow` (src/components/board/member-row.tsx) renders for each member shown.
  const raviBox = page.locator("div.rounded-lg.border.border-border.p-4").filter({ hasText: "Ravi" });

  const dayFilterDate = page.getByLabel("Date");

  await test.step("Leo filters the board to a past date; the leave form defaults to that date, not today", async () => {
    // `.fill()` alone is a no-op here: going from one already-valid date straight to another doesn't
    // make this native multi-segment widget fire a `change` event, so the filter (and the board data
    // it drives) never updates. Clearing to empty first forces a real, detectable change.
    await dayFilterDate.fill("");
    await dayFilterDate.fill(pastDate);
    await expect(dayFilterDate).toHaveValue(pastDate);
    // The field shows the typed date at once; wait for the board itself to load that date.
    await expect(page).toHaveURL(new RegExp(`date=${pastDate}`));
    await raviBox.getByRole("button", { name: "Record leave" }).click();
    await expect(raviBox.locator("input[type=date]")).toHaveValue(pastDate);
    await raviBox.getByRole("button", { name: "Cancel" }).click();
    await dayFilterDate.fill("");
    await dayFilterDate.fill(workingDay);
    await expect(dayFilterDate).toHaveValue(workingDay);
    await expect(page).toHaveURL(new RegExp(`date=${workingDay}`));
  });

  await test.step("Leo records full-day leave for Ravi", async () => {
    await raviBox.getByRole("button", { name: "Record leave" }).click();
    await raviBox.getByRole("button", { name: "Save" }).click();
    await expect(raviBox.getByText("On leave")).toBeVisible();
    await expect(raviBox.getByRole("button", { name: "Remove leave" })).toBeVisible();
  });

  await test.step("Leo removes Ravi's leave: his state goes back", async () => {
    await raviBox.getByRole("button", { name: "Remove leave" }).click();
    // Removing asks first; the dialog is portaled outside Ravi's row.
    await page.getByRole("alertdialog").getByRole("button", { name: "Remove leave" }).click();
    await expect(raviBox.getByText("On leave")).toHaveCount(0);
    await expect(raviBox.getByRole("button", { name: "Record leave" })).toBeVisible();
  });
});
