import { expect, test } from "@playwright/test";
import { PAGING_PROJECT_KEY, PAGING_TEAM_SLUG } from "./fixtures";

const EMAIL = process.env.SUPERADMIN_EMAIL!;
// auth.spec.ts, which runs first (files run one at a time, in name order), changes the seeded Super
// Admin's password to this.
const CHANGED_PASSWORD = "a-new-password-123";

// Better Auth rate-limits /sign-in/email to 3 requests per 10s per IP (src/server/auth.ts's
// `rateLimit: { enabled: true }`): same pause as the other files.
test.beforeAll(async () => {
  await new Promise((resolve) => setTimeout(resolve, 10_500));
});

test("the Work items tab shows 25 a page and narrows by created date (user's call, 2026-12-08)", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill(EMAIL);
  await page.getByLabel("Password").fill(CHANGED_PASSWORD);
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page).toHaveURL(/\/today$/);

  await page.goto(`/w/${PAGING_TEAM_SLUG}/p/${PAGING_PROJECT_KEY}/work-items`);
  const pager = page.getByRole("navigation", { name: "Work item pages" });
  await expect(pager).toContainText("Showing 1–25 of 30");
  await expect(page.getByText("Paging item 25", { exact: true })).toBeVisible();
  await expect(page.getByText("Paging item 26", { exact: true })).toHaveCount(0);

  await pager.getByRole("link", { name: "Next" }).click();
  await expect(page).toHaveURL(/page=2/);
  await expect(pager).toContainText("Showing 26–30 of 30");
  await expect(page.getByText("Paging item 26", { exact: true })).toBeVisible();

  // A date filter starts again at page 1, and keeps only the items created that day.
  await page.getByLabel("Created from").fill("2026-11-20");
  await expect(page).not.toHaveURL(/page=/);
  await expect(page).toHaveURL(/createdFrom=2026-11-20/);
  await expect(page.getByText("Paging item 28", { exact: true })).toBeVisible();
  await expect(page.getByText("Paging item 1", { exact: true })).toHaveCount(0);
  await expect(pager).toHaveCount(0);

  await page.getByLabel("Created to").fill("2026-11-10");
  // From after To is read as the range the other way round: 10 to 20 November, all 30 items.
  await expect(page).toHaveURL(/createdTo=2026-11-10/);
  await expect(pager).toContainText("of 30");
});
