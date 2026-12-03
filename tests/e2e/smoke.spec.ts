import { expect, test } from "@playwright/test";

test("home page responds and shows Dinacharya", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByText("Dinacharya")).toBeVisible();
});
