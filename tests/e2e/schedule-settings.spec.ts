import { expect, test } from "@playwright/test";
import { WEB_TEAM_SLUG, WENDY_EMAIL, WENDY_PASSWORD } from "./fixtures";

test("saving schedule settings persists an edit made before hydration attaches", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill(WENDY_EMAIL);
  await page.getByLabel("Password").fill(WENDY_PASSWORD);
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page).toHaveURL(/\/today$/);

  // waitUntil: "commit" resolves as soon as the HTML arrives, before Next.js's client JS has
  // downloaded/parsed/hydrated. A real user who starts typing the instant the page paints hits
  // this same window: the native input accepts the edit, but React's onChange isn't wired up yet,
  // so its controlled state never learns about it.
  await page.goto(`/w/${WEB_TEAM_SLUG}/settings/schedule`, { waitUntil: "commit" });

  const planDueTime = page.locator('input[type="time"]').first();
  await planDueTime.evaluate((el: HTMLInputElement, val) => {
    const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")!.set!;
    nativeSetter.call(el, val);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }, "11:11");

  await page.getByRole("button", { name: "Save" }).click();

  // Save must capture the DOM's actual value at submit time, not a possibly-stale mirror of it.
  await expect(planDueTime).toHaveValue("11:11");
});
