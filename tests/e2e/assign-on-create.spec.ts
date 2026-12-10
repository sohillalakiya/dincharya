import path from "node:path";
import { eq, inArray } from "drizzle-orm";
import { config } from "dotenv";
import { expect, test } from "@playwright/test";

// Same explicit dotenv load as eod.spec.ts, so `TEST_DATABASE_URL` is set before `testDb` loads.
config({ path: path.join(__dirname, "..", "..", ".env.local") });

import { testDb } from "../helpers/db";
import { notifications, workItems, workItemTags } from "../../src/server/db/schema";
import { ASHA_EMAIL, ASHA_PASSWORD, RAVI_EMAIL, RAVI_PASSWORD } from "./fixtures";

const TITLE = "Review the pricing copy";

// This file runs first (alphabetical order, one worker). It logs in twice, so wait out Better
// Auth's sign-in rate limit (3 per 10s) before the next file logs in. It also removes the item it
// made, so the later specs see the fixture data they expect.
test.afterAll(async () => {
  const made = await testDb.select({ id: workItems.id }).from(workItems).where(eq(workItems.title, TITLE));
  const ids = made.map((r) => r.id);
  if (ids.length > 0) {
    const all = await testDb.select({ id: notifications.id, payload: notifications.payload }).from(notifications);
    const sent = all.filter((n) => ids.includes((n.payload as { workItemId?: string }).workItemId ?? "")).map((n) => n.id);
    if (sent.length > 0) await testDb.delete(notifications).where(inArray(notifications.id, sent));
    await testDb.delete(workItemTags).where(inArray(workItemTags.workItemId, ids));
    await testDb.delete(workItems).where(inArray(workItems.id, ids));
  }
  await new Promise((resolve) => setTimeout(resolve, 10_500));
});

async function logIn(page: import("@playwright/test").Page, email: string, password: string) {
  await page.goto("/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Log in" }).click();
  // This file runs first, so the dev server may still be compiling /today: wait like auth.spec.ts does.
  await expect(page).toHaveURL(/\/today$/, { timeout: 30_000 });
}

test("Asha creates an item for Ravi from Today; Ravi is offered it and answers Not now (F1, user's call 2026-12-10)", async ({ browser }) => {
  const ashaPage = await (await browser.newContext()).newPage();
  const raviPage = await (await browser.newContext()).newPage();

  await test.step("Asha picks Ravi as the assignee and uses Create & assign", async () => {
    await logIn(ashaPage, ASHA_EMAIL, ASHA_PASSWORD);
    const projectLi = ashaPage.locator("li").filter({ has: ashaPage.getByRole("link", { name: "Website (WEB)" }) });
    await projectLi.getByRole("button", { name: "+ New work item" }).click();

    const form = ashaPage.getByRole("dialog", { name: "New work item" });
    await expect(form.getByLabel("Assignee")).toHaveValue(/.+/);
    await form.getByLabel("Assignee").selectOption({ label: "Ravi" });
    // Both "Create only" and "Create & add to plan" give way to one button.
    await expect(form.getByRole("button", { name: "Create & add to plan" })).toHaveCount(0);
    await form.getByLabel("Title").fill(TITLE);
    await form.getByLabel("Description").fill("Check the new plan names before launch.");
    await form.getByLabel("Estimate (days)").fill("1");
    await form.getByPlaceholder("Add a tag").fill("frontend");
    await form.getByPlaceholder("Add a tag").press("Enter");
    await form.getByRole("button", { name: "Create & assign" }).click();
    await expect(form).toHaveCount(0);

    const handedOut = projectLi.getByRole("list", { name: "Assigned by you" });
    await expect(handedOut.locator("li").filter({ hasText: TITLE })).toContainText("Ravi");
  });

  await test.step("Ravi sees it under Assigned to you, from Asha, and answers Not now", async () => {
    await logIn(raviPage, RAVI_EMAIL, RAVI_PASSWORD);
    const projectLi = raviPage.locator("li").filter({ has: raviPage.getByRole("link", { name: "Website (WEB)" }) });
    const offers = projectLi.locator("section").filter({ has: raviPage.getByRole("heading", { name: "Assigned to you" }) });
    const row = offers.locator("li").filter({ hasText: TITLE });
    await expect(row).toContainText("From Asha");
    await expect(row.getByRole("button", { name: /^Add to plan/ })).toBeVisible();

    await row.getByRole("button", { name: /^Not now/ }).click();
    await expect(projectLi.getByRole("list", { name: "Your open items" }).locator("li").filter({ hasText: TITLE })).toBeVisible();
    await expect(offers.locator("li").filter({ hasText: TITLE })).toHaveCount(0);
  });
});
