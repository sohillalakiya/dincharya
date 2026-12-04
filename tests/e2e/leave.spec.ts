import { expect, test } from "@playwright/test";
import { localDate } from "../../src/server/time";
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
    await page.locator("summary", { hasText: "Account" }).click();
    await page.getByRole("link", { name: "My leave" }).click();
    await expect(page).toHaveURL(/\/leave$/);
  });

  await test.step("Asha adds full-day leave for next Monday", async () => {
    await page.getByLabel("Date").fill(monday);
    await page.getByRole("button", { name: "Add leave" }).click();
    const row = page.getByRole("listitem").filter({ hasText: monday });
    await expect(row).toBeVisible();
    await expect(row.getByText("Full day")).toBeVisible();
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

  await test.step("Leo opens the board for today", async () => {
    await page.goto(`/w/${WEB_TEAM_SLUG}/p/${WEB_PROJECT_KEY}/board`);
    await expect(page.getByRole("link", { name: "Summary" })).toBeVisible();
  });

  // The root `<div>` `MemberRow` (src/components/board/member-row.tsx) renders for each member shown.
  const raviBox = page.locator("div.rounded-lg.border.border-border.p-4").filter({ hasText: "Ravi" });

  await test.step("Leo records full-day leave for Ravi", async () => {
    await raviBox.getByRole("button", { name: "Record leave" }).click();
    await raviBox.getByRole("button", { name: "Save" }).click();
    await expect(raviBox.getByText("On leave")).toBeVisible();
    await expect(raviBox.getByRole("button", { name: "Remove leave" })).toBeVisible();
  });

  await test.step("Leo removes Ravi's leave: his state goes back", async () => {
    await raviBox.getByRole("button", { name: "Remove leave" }).click();
    await expect(raviBox.getByText("On leave")).toHaveCount(0);
    await expect(raviBox.getByRole("button", { name: "Record leave" })).toBeVisible();
  });
});
