import { expect, test } from "@playwright/test";

/**
 * Read-only smoke test for the live app: `BASE_URL=https://<app> pnpm test:smoke`. It never logs in
 * and writes nothing, so it is safe to run against the pilot. `playwright.config.ts` (the local E2E
 * run) skips this file; `playwright.prod.config.ts` runs only this file.
 */

test("/login loads", async ({ page }) => {
  const response = await page.goto("/login");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { name: "Log in" })).toBeVisible();
  // `poweredByHeader: false` in next.config.ts.
  expect(response?.headers()["x-powered-by"]).toBeUndefined();
});

test("a wrong login shows the generic message", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("smoke-test@example.invalid");
  await page.getByLabel("Password").fill("not-a-real-password");
  await page.getByRole("button", { name: "Log in" }).click();

  await expect(page.getByText("Email or password is wrong")).toBeVisible();
  await expect(page).toHaveURL(/\/login$/);
});

// The login form shows the same generic message for every failure, so the test above cannot tell a
// wrong password from a misconfigured `BETTER_AUTH_URL`. Better Auth answers a request from an origin
// other than `BETTER_AUTH_URL` with 403 INVALID_ORIGIN; from the right origin, a wrong login is a 401.
test("the app's own origin is trusted by Better Auth (BETTER_AUTH_URL matches BASE_URL)", async ({ request, baseURL }) => {
  const response = await request.post("/api/auth/sign-in/email", {
    headers: { Origin: new URL(baseURL!).origin },
    data: { email: "smoke-test@example.invalid", password: "not-a-real-password" },
  });
  expect(response.status(), await response.text()).toBe(401);
});

test("POST /api/cron/tick without the secret returns 401", async ({ request }) => {
  const response = await request.post("/api/cron/tick");
  expect(response.status()).toBe(401);
});

test("/api/notifications without a session returns 401", async ({ request }) => {
  const response = await request.get("/api/notifications");
  expect(response.status()).toBe(401);
});
