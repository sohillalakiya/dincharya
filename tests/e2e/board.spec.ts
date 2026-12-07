import { expect, test } from "@playwright/test";
import { localDate, previousWorkingDay } from "../../src/server/time";
import {
  ASHA_EMAIL,
  ASHA_PASSWORD,
  findAshaPartialNoteDate,
  LEO_EMAIL,
  LEO_PASSWORD,
  PARTIAL_EOD_NOTE,
  WEB_PROJECT_KEY,
  WEB_TEAM_SLUG,
} from "./fixtures";

const WEB3_TITLE = "Existing bug already over estimate";
const WEB5_TITLE = "Add CSV export to reports page";

// Same defaults `resolveSchedule` in services/workspaces.ts falls back to; `fixtures.ts`'s own copy
// of this (not exported) is identical — Web Team is created with no schedule overrides.
const WEB_TEAM_SCHEDULE = {
  timezone: "Asia/Kolkata",
  workingDays: [1, 2, 3, 4, 5],
  planDueTime: "10:30",
  eodDueTime: "19:00",
};

// This file sorts alphabetically right after `auth.spec.ts` and before `daily-plan.spec.ts` (confirmed
// with `pnpm exec playwright test --list`: auth, board, daily-plan, eod, schedule-settings, smoke,
// work-items, workspace-admin). Better Auth rate-limits /sign-in/email to 3 requests per 10s per IP
// (src/server/auth.ts's `rateLimit: { enabled: true }`); auth.spec.ts makes two sign-in requests (one
// success, one deliberate failure) right before this file, and this file itself logs in twice (Leo,
// Asha) — same precedent as every other file's own beforeAll pause.
test.beforeAll(async () => {
  await new Promise((resolve) => setTimeout(resolve, 10_500));
});

test("Leo filters the Day tab by date and member, then sorts the Summary tab by on-time %", async ({ page }) => {
  const today = localDate(WEB_TEAM_SCHEDULE, new Date());
  const day1 = previousWorkingDay(WEB_TEAM_SCHEDULE, today, new Set());
  // A history date (not day1/day2, which carry WEB-3/WEB-5's own untouched "planned" entries) whose
  // generated entry for Asha is deterministically "partial" with a note — see `findAshaPartialNoteDate`.
  const noteDate = findAshaPartialNoteDate(today);

  await test.step("Leo logs in", async () => {
    await page.goto("/login");
    await page.getByLabel("Email").fill(LEO_EMAIL);
    await page.getByLabel("Password").fill(LEO_PASSWORD);
    await page.getByRole("button", { name: "Log in" }).click();
    await expect(page).toHaveURL(/\/today$/);
  });

  await test.step("Leo opens the board from the project page", async () => {
    await page.goto(`/w/${WEB_TEAM_SLUG}/p/${WEB_PROJECT_KEY}`);
    await page.getByRole("link", { name: "Open board" }).click();
    await expect(page).toHaveURL(new RegExp(`/w/${WEB_TEAM_SLUG}/p/${WEB_PROJECT_KEY}/board$`));
  });

  // The card `MemberRow` (src/components/board/member-row.tsx) renders for each member shown.
  const memberBoxes = page.getByTestId("member-row");

  await test.step("Leo picks the previous working day and member Asha: only her row shows", async () => {
    await page.getByLabel("Date").fill(day1);
    // Wait for the date navigation to land before picking the member: `BoardFilters` builds each new
    // URL from the *current* `useSearchParams()`, so picking both before the first push resolves
    // could read stale params and lose the date.
    await expect(page).toHaveURL(new RegExp(`date=${day1}`));
    await page.getByLabel("Member").selectOption({ label: "Asha" });
    await expect(page).toHaveURL(new RegExp(`date=${day1}.*member=`));

    await expect(memberBoxes).toHaveCount(1);
    await expect(memberBoxes.getByText("Asha", { exact: true })).toBeVisible();
    await expect(memberBoxes.getByText(WEB3_TITLE)).toBeVisible();
    await expect(memberBoxes.getByText(WEB5_TITLE)).toBeVisible();
  });

  await test.step("Leo switches to a history date with a partial entry: Asha's EOD note is visible", async () => {
    // `BoardFilters` builds the new URL from the *current* search params, so `member=asha` (set above)
    // carries over when only `date` changes.
    await page.getByLabel("Date").fill(noteDate);
    await expect(page).toHaveURL(new RegExp(`date=${noteDate}.*member=`));

    await expect(memberBoxes).toHaveCount(1);
    await expect(memberBoxes.getByText(PARTIAL_EOD_NOTE)).toBeVisible();
  });

  await test.step("Leo opens the Summary tab", async () => {
    await page.getByRole("link", { name: "Summary" }).click();
    await expect(page).toHaveURL(/tab=summary/);
    await expect(page.locator("table")).toBeVisible();
  });

  await test.step("The Day tab's member filter carries over: only Asha's row, until Leo picks All members", async () => {
    // The tabs share `member` and `tagIds`, so Summary opens on the member picked on the Day tab.
    const member = page.getByLabel("Member");
    await expect(member).toHaveValue(/.+/);
    await expect(page.locator("table tbody tr")).toHaveCount(1);
    await expect(page.locator("table tbody tr").first()).toContainText("Asha");

    await member.selectOption({ label: "All members" });
    await expect(page).not.toHaveURL(/member=/);
    await expect(page.locator("table tbody tr")).not.toHaveCount(1);
  });

  await test.step("Leo sorts by on-time %: the column header shows the sort indicator and rows are in order", async () => {
    await page.getByRole("button", { name: "On time %" }).click();
    // The head's direction arrow is an icon (aria-hidden); the th's `aria-sort` carries the sort state.
    const onTimeHead = page.getByRole("columnheader", { name: "On time %" });
    await expect(onTimeHead).toHaveAttribute("aria-sort", "ascending");
    await expect(onTimeHead.locator('[data-sort-icon="asc"]')).toBeVisible();

    // `onTimePercent` is the 4th column (name, expected days, plans on time, on time %); `null`
    // (rendered "-") sorts first, same as `summary-table.tsx`'s own `compare()`.
    const cells = page.locator("table tbody tr td:nth-child(4)");
    const values = await cells.allTextContents();
    // Leo, Asha, Ravi and Nina all have a row (not an empty/vacuous check).
    expect(values.length).toBeGreaterThanOrEqual(4);
    const parsed = values.map((v) => (v === "-" ? -1 : Number(v.replace("%", ""))));
    const sorted = [...parsed].sort((a, b) => a - b);
    expect(parsed).toEqual(sorted);
  });
});

test("Asha sees only her own row on both tabs, with no member filter", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();

  await test.step("Asha logs in", async () => {
    await page.goto("/login");
    await page.getByLabel("Email").fill(ASHA_EMAIL);
    await page.getByLabel("Password").fill(ASHA_PASSWORD);
    await page.getByRole("button", { name: "Log in" }).click();
    await expect(page).toHaveURL(/\/today$/);
  });

  await test.step("Asha opens the board's Summary tab directly and sees one row, hers", async () => {
    await page.goto(`/w/${WEB_TEAM_SLUG}/p/${WEB_PROJECT_KEY}/board?tab=summary`);
    const rows = page.locator("table tbody tr");
    await expect(rows).toHaveCount(1);
    await expect(rows.getByText("Asha", { exact: true })).toBeVisible();
  });

  await test.step("Asha opens the Day tab: one sheet, hers, and no member filter", async () => {
    await page.goto(`/w/${WEB_TEAM_SLUG}/p/${WEB_PROJECT_KEY}/board`);
    const memberBoxes = page.getByTestId("member-row");
    await expect(memberBoxes).toHaveCount(1);
    await expect(memberBoxes.getByText("Asha", { exact: true })).toBeVisible();
    await expect(page.getByLabel("Member")).toHaveCount(0);
  });
});
