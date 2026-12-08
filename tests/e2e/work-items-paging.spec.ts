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

test("the Work items tab shows 10 a page by default, 25 or 50 on request, and narrows by created date (user's call, 2026-12-08)", async ({
  page,
}) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill(EMAIL);
  await page.getByLabel("Password").fill(CHANGED_PASSWORD);
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page).toHaveURL(/\/today$/);

  await page.goto(`/w/${PAGING_TEAM_SLUG}/p/${PAGING_PROJECT_KEY}/work-items`);
  const pager = page.getByRole("navigation", { name: "Work item pages" });
  await expect(pager).toContainText("Showing 1–10 of 30");
  await expect(pager).toContainText("Page 1 of 3");
  await expect(page.getByText("Paging item 10", { exact: true })).toBeVisible();
  await expect(page.getByText("Paging item 11", { exact: true })).toHaveCount(0);

  await pager.getByRole("link", { name: "Next" }).click();
  await expect(page).toHaveURL(/page=2/);
  await expect(pager).toContainText("Showing 11–20 of 30");
  await expect(page.getByText("Paging item 11", { exact: true })).toBeVisible();

  // A bigger page starts again at page 1.
  await pager.getByLabel("Rows per page").selectOption("25");
  await expect(page).toHaveURL(/size=25/);
  await expect(page).not.toHaveURL(/page=/);
  await expect(pager).toContainText("Showing 1–25 of 30");
  await expect(page.getByText("Paging item 25", { exact: true })).toBeVisible();
  await expect(page.getByText("Paging item 26", { exact: true })).toHaveCount(0);

  await pager.getByRole("link", { name: "Next" }).click();
  await expect(page).toHaveURL(/page=2/);
  await expect(pager).toContainText("Showing 26–30 of 30");

  // A date filter starts again at page 1, keeps the page size, and keeps only the items created that day.
  await page.getByLabel("Created from").fill("2026-11-20");
  await expect(page).not.toHaveURL(/page=/);
  await expect(page).toHaveURL(/createdFrom=2026-11-20/);
  await expect(page).toHaveURL(/size=25/);
  await expect(page.getByText("Paging item 28", { exact: true })).toBeVisible();
  await expect(page.getByText("Paging item 1", { exact: true })).toHaveCount(0);
  // The pager stays, with its size picker, even when everything fits on one page.
  await expect(pager).toContainText("Page 1 of 1");

  await page.getByLabel("Created to").fill("2026-11-10");
  // From after To is read as the range the other way round: 10 to 20 November, all 30 items.
  await expect(page).toHaveURL(/createdTo=2026-11-10/);
  await expect(pager).toContainText("of 30");
});
