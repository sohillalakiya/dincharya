import { expect, test } from "@playwright/test";
import { localDate } from "../../src/server/time";
import {
  DIGEST_PROJECT_KEY,
  DIGEST_TEAM_SCHEDULE,
  DIGEST_TEAM_SLUG,
  LATA_EMAIL,
  LATA_PASSWORD,
  ROHAN_EMAIL,
  ROHAN_PASSWORD,
} from "./fixtures";

// Sorts after daily-plan.spec.ts. Better Auth rate-limits /sign-in/email to 3 requests per 10s per
// IP; this spec logs in twice (Lata, Rohan), so pause first, the same as the other specs do.
test.beforeAll(async () => {
  await new Promise((resolve) => setTimeout(resolve, 10_500));
});

async function logIn(page: import("@playwright/test").Page, email: string, password: string) {
  await page.goto("/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page).toHaveURL(/\/today$/);
}

test("the tick sends the digest, and the lead sees it in the bell", async ({ page, request }) => {
  const today = localDate(DIGEST_TEAM_SCHEDULE, new Date());

  await test.step("the tick route refuses a request without the secret", async () => {
    const res = await request.post("/api/cron/tick");
    expect(res.status()).toBe(401);
    const wrong = await request.post("/api/cron/tick", { headers: { Authorization: "Bearer wrong" } });
    expect(wrong.status()).toBe(401);
  });

  await test.step("the tick runs with the secret and reports Digest Team's checks", async () => {
    const res = await request.post("/api/cron/tick", { headers: { Authorization: `Bearer ${process.env.CRON_SECRET}` } });
    expect(res.status()).toBe(200);
    const body = (await res.json()) as {
      ranAt: string;
      workspaces: Array<{ slug: string; checks: Array<{ projectKey: string; date: string; kind: string; sent: number }>; error?: string }>;
    };
    expect(typeof body.ranAt).toBe("string");
    const digestTeam = body.workspaces.find((w) => w.slug === DIGEST_TEAM_SLUG);
    expect(digestTeam?.error).toBeUndefined();
    expect(digestTeam?.checks).toEqual(
      expect.arrayContaining([
        // Lata's plan_missing plus Rohan's plan_reminder.
        { projectKey: DIGEST_PROJECT_KEY, date: today, kind: "plan_missing", sent: 2 },
        { projectKey: DIGEST_PROJECT_KEY, date: today, kind: "eod_digest", sent: 1 },
      ]),
    );
  });

  await test.step("the notifications endpoint needs a session", async () => {
    const res = await request.get("/api/notifications");
    expect(res.status()).toBe(401);
  });

  await test.step("Lata logs in and the bell shows 2 unread", async () => {
    await logIn(page, LATA_EMAIL, LATA_PASSWORD);
    await expect(page.getByTestId("bell-count")).toHaveText("2");
  });

  await test.step("the list has plan_missing and eod_digest; the digest shows Rohan under No plan and Arun under Missing EOD", async () => {
    await page.getByRole("button", { name: /Notifications/ }).click();
    const panel = page.getByRole("dialog", { name: "Notifications" });
    await expect(panel.locator('[data-testid="notification-item"][data-type="plan_missing"]')).toHaveCount(1);
    const digest = panel.locator('[data-testid="notification-item"][data-type="eod_digest"]');
    await expect(digest).toHaveCount(1);
    await expect(digest).toContainText(`${DIGEST_PROJECT_KEY}: end-of-day digest for ${today}`);

    await digest.getByRole("button", { name: "Show digest" }).click();
    const noPlan = digest.getByRole("region", { name: "No plan" });
    const missingEod = digest.getByRole("region", { name: "Missing EOD" });
    await expect(noPlan).toContainText("Rohan");
    await expect(noPlan).not.toContainText("Arun");
    await expect(missingEod).toContainText("Arun");
    await expect(missingEod).not.toContainText("Rohan");
    // A member name links to the board for that date, filtered to the member.
    await expect(noPlan.getByRole("link", { name: "Rohan" })).toHaveAttribute(
      "href",
      new RegExp(`^/w/${DIGEST_TEAM_SLUG}/p/${DIGEST_PROJECT_KEY}/board\\?date=${today}&member=`),
    );
  });

  await test.step("Mark all read clears the count, and it stays cleared after a reload", async () => {
    await page.getByRole("button", { name: "Mark all read" }).click();
    await expect(page.getByTestId("bell-count")).toHaveCount(0);
    await page.reload();
    await expect(page.getByRole("button", { name: "Notifications", exact: true })).toBeVisible();
    await expect(page.getByTestId("bell-count")).toHaveCount(0);
  });
});

test("a member with no plan gets a plan_reminder that opens /today", async ({ page }) => {
  await logIn(page, ROHAN_EMAIL, ROHAN_PASSWORD);
  await expect(page.getByTestId("bell-count")).toHaveText("1");

  await page.goto(`/w/${DIGEST_TEAM_SLUG}/p/${DIGEST_PROJECT_KEY}`);
  await page.getByRole("button", { name: /Notifications/ }).click();
  const reminder = page.locator('[data-testid="notification-item"][data-type="plan_reminder"]');
  await expect(reminder).toContainText(`${DIGEST_PROJECT_KEY}: submit your plan for`);
  await reminder.getByRole("button", { name: /submit your plan/ }).click();

  await expect(page).toHaveURL(/\/today$/);
  await expect(page.getByTestId("bell-count")).toHaveCount(0);
});
