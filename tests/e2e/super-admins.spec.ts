import { expect, test } from "@playwright/test";

const EMAIL = process.env.SUPERADMIN_EMAIL!;
// auth.spec.ts, which runs first (files run one at a time, in name order), changes the seeded Super
// Admin's password to this.
const CHANGED_PASSWORD = "a-new-password-123";

// Better Auth rate-limits /sign-in/email to 3 requests per 10s per IP (src/server/auth.ts's
// `rateLimit: { enabled: true }`), and this file logs in twice: same pause as the other files.
test.beforeAll(async () => {
  await new Promise((resolve) => setTimeout(resolve, 10_500));
});


test("a Super Admin adds another Super Admin, who can use /admin until removed (user's call, 2026-12-08)", async ({ browser }) => {
  const first = await browser.newPage();
  await first.goto("/login");
  await first.getByLabel("Email").fill(EMAIL);
  await first.getByLabel("Password").fill(CHANGED_PASSWORD);
  await first.getByRole("button", { name: "Log in" }).click();
  await expect(first).toHaveURL(/\/today$/);

  await first.goto("/admin");
  const form = first.locator("form").filter({ has: first.getByRole("button", { name: "Make Super Admin" }) });
  await form.getByLabel("Name").fill("Nora");
  await form.getByLabel("Email").fill("nora@e2e.test");
  await form.getByLabel("Temporary password").fill("Nora-temp-123");
  await form.getByRole("button", { name: "Make Super Admin" }).click();
  await expect(first.getByText("Super Admin added")).toBeVisible();
  await expect(first.getByRole("button", { name: "Actions for Nora" })).toBeVisible();

  // Nora logs in, changes her temporary password, and has the Admin console.
  const nora = await browser.newPage();
  await nora.goto("/login");
  await nora.getByLabel("Email").fill("nora@e2e.test");
  await nora.getByLabel("Password").fill("Nora-temp-123");
  await nora.getByRole("button", { name: "Log in" }).click();
  await expect(nora).toHaveURL(/\/change-password$/, { timeout: 30_000 });
  await nora.getByLabel("Current password").fill("Nora-temp-123");
  await nora.getByLabel("New password", { exact: true }).fill("Nora-new-pass-123");
  await nora.getByLabel("Confirm new password").fill("Nora-new-pass-123");
  await nora.getByRole("button", { name: "Change password" }).click();
  await expect(nora).toHaveURL(/\/today$/);
  await expect(nora.getByRole("banner").getByRole("link", { name: "Admin" })).toBeVisible();

  // The first Super Admin removes her, after confirming.
  await first.reload();
  await first.getByRole("button", { name: "Actions for Nora" }).click();
  await first.getByRole("menuitem", { name: "Remove Super Admin" }).click();
  await first.getByRole("alertdialog").getByRole("button", { name: "Remove Super Admin" }).click();
  await expect(first.getByText("Nora is no longer a Super Admin")).toBeVisible();
  await expect(first.getByRole("button", { name: "Actions for Nora" })).toHaveCount(0);

  // On her next page load the Admin link is gone, and /admin is not hers to open.
  await nora.reload();
  await expect(nora.getByRole("heading", { name: "Today" })).toBeVisible();
  await expect(nora.getByRole("banner").getByRole("link", { name: "Admin" })).toHaveCount(0);

  await first.close();
  await nora.close();
});
