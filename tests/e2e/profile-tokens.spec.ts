import { expect, test } from "@playwright/test";
import { ASHA_EMAIL, ASHA_PASSWORD } from "./fixtures";

test.use({ permissions: ["clipboard-read", "clipboard-write"] });

test.beforeAll(async () => {
  // Better Auth rate-limits /sign-in/email (3 per 10s per IP); pause like every other spec.
  await new Promise((resolve) => setTimeout(resolve, 10_500));
});

test("Asha creates an AI assistant token on /profile, sees it once, copies it and revokes it", async ({ page }) => {
  await test.step("Asha logs in and opens her profile", async () => {
    await page.goto("/login");
    await page.getByLabel("Email").fill(ASHA_EMAIL);
    await page.getByLabel("Password").fill(ASHA_PASSWORD);
    await page.getByRole("button", { name: "Log in" }).click();
    // Named profile-tokens so it doesn't sort first: the first spec to log in waits for a cold
    // `next dev` compile (see auth.spec.ts), so allow the same 30s here in case it ever does.
    await expect(page).toHaveURL(/\/today$/, { timeout: 30_000 });
    await page.goto("/profile");
    await expect(page.getByRole("heading", { name: "AI assistant access" })).toBeVisible();
  });

  let token = "";
  await test.step("creates a token and sees it once, with the setup to paste", async () => {
    await page.getByRole("button", { name: "New token" }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByLabel("Name").fill("E2E laptop");
    await dialog.getByLabel("Expires").selectOption("30");
    await dialog.getByRole("button", { name: "Create token" }).click();

    await expect(dialog.getByRole("heading", { name: "Your new token" })).toBeVisible();
    token = (await dialog.getByLabel("Token", { exact: true }).textContent()) ?? "";
    expect(token).toMatch(/^dct_[A-Za-z0-9_-]{43}$/);
    await expect(dialog.getByLabel("Claude Code", { exact: true })).toContainText(`/api/mcp --header "Authorization: Bearer ${token}"`);

    await dialog.getByRole("button", { name: "Copy Token" }).click();
    await expect(page.getByText("Token copied")).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(token);

    await page.screenshot({ path: "test-results/api-tokens-dialog.png" });
    await dialog.getByRole("button", { name: "Done" }).click();
    await expect(dialog).toHaveCount(0);
  });

  await test.step("the list shows the token's name and prefix, never the token", async () => {
    await expect(page.getByText("E2E laptop")).toBeVisible();
    await expect(page.getByText(`${token.slice(0, 8)}…`)).toBeVisible();
    await expect(page.getByText(token)).toHaveCount(0);
    await page.screenshot({ path: "test-results/api-tokens-list.png", fullPage: true });
  });

  await test.step("revokes it after confirming", async () => {
    await page.getByRole("button", { name: "Revoke E2E laptop" }).click();
    await page.getByRole("alertdialog").getByRole("button", { name: "Revoke" }).click();
    await expect(page.getByText("Token revoked")).toBeVisible();
    await expect(page.getByText("No tokens")).toBeVisible();
  });
});
