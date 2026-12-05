import { expect, test } from "@playwright/test";

const EMAIL = process.env.SUPERADMIN_EMAIL!;
const PASSWORD = process.env.SUPERADMIN_PASSWORD!;

test("seeded Super Admin logs in and is forced to change password", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill(EMAIL);
  await page.getByLabel("Password").fill(PASSWORD);
  await page.getByRole("button", { name: "Log in" }).click();

  // The first spec to log in: on a cold `next dev` server (every CI run), the client lands on /today
  // and its first compile must finish before the server's redirect to /change-password arrives,
  // which can take longer than the 5s default. CI push runs failed here for several sprints.
  await expect(page).toHaveURL(/\/change-password$/, { timeout: 30_000 });

  // Opening /today directly bounces back to /change-password while it's still due.
  await page.goto("/today");
  await expect(page).toHaveURL(/\/change-password$/);

  await page.getByLabel("Current password").fill(PASSWORD);
  await page.getByLabel("New password", { exact: true }).fill("a-new-password-123");
  await page.getByLabel("Confirm new password").fill("a-new-password-123");
  await page.getByRole("button", { name: "Change password" }).click();

  // Success loads /today afresh (a full page load), after two password hashes: on CI's `next dev`
  // that can take longer than the 5s default, as the first login above can.
  await expect(page).toHaveURL(/\/today$/, { timeout: 30_000 });
  await expect(page.getByRole("heading", { name: "Today" })).toBeVisible();

  // Header navigation: the Super Admin reaches /admin from the header, and the app name goes home.
  const header = page.getByRole("banner");
  await header.getByRole("link", { name: "Admin" }).click();
  await expect(page).toHaveURL(/\/admin$/);
  await expect(page.getByRole("heading", { name: "Workspaces" })).toBeVisible();

  await header.getByRole("link", { name: "Dinacharya" }).click();
  await expect(page).toHaveURL(/\/today$/);
});

test("a wrong password shows the generic error message", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill(EMAIL);
  await page.getByLabel("Password").fill("not-the-right-password");
  await page.getByRole("button", { name: "Log in" }).click();

  await expect(page.getByText("Email or password is wrong")).toBeVisible();
  await expect(page).toHaveURL(/\/login$/);
});
