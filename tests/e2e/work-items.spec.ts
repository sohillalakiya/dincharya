import { expect, test } from "@playwright/test";
import { ASHA_EMAIL, ASHA_PASSWORD, LEO_EMAIL, LEO_PASSWORD, WEB_PROJECT_KEY, WEB_TEAM_SLUG } from "./fixtures";

const NEW_ITEM_TITLE = "Nav menu collapses on small screens";

// Better Auth rate-limits /sign-in/email to 3 requests per 10s per IP (src/server/auth.ts's
// `rateLimit: { enabled: true }`). This file runs after auth.spec.ts in file order (two sign-in
// requests there) and itself logs in twice (Asha, Leo); without this pause the second login here can
// land in the same 10s window as auth.spec.ts's and get "Too many attempts" instead of succeeding.
test.beforeAll(async () => {
  await new Promise((resolve) => setTimeout(resolve, 10_500));
});

test("Asha creates and re-estimates a work item; Leo sees it's over estimate", async ({ browser }) => {
  const ashaContext = await browser.newContext();
  const ashaPage = await ashaContext.newPage();
  const leoContext = await browser.newContext();
  const leoPage = await leoContext.newPage();

  const workItemsUrl = `/w/${WEB_TEAM_SLUG}/p/${WEB_PROJECT_KEY}/work-items`;
  // 50 a page: the list is ordered by number, so a new item sorts last and could sit past a 10-row first page.
  const workItemsListUrl = `${workItemsUrl}?size=50`;

  await test.step("Asha logs in", async () => {
    await ashaPage.goto("/login");
    await ashaPage.getByLabel("Email").fill(ASHA_EMAIL);
    await ashaPage.getByLabel("Password").fill(ASHA_PASSWORD);
    await ashaPage.getByRole("button", { name: "Log in" }).click();
    await expect(ashaPage).toHaveURL(/\/today$/);
  });

  await test.step("Asha creates a Bug with tags frontend and Urgent", async () => {
    await ashaPage.goto(workItemsListUrl);
    await ashaPage.getByRole("button", { name: "New work item" }).click();

    const createForm = ashaPage.locator("form").filter({ hasText: "New work item" });
    await createForm.getByLabel("Type").selectOption("bug");
    await createForm.getByLabel("Title").fill(NEW_ITEM_TITLE);
    await createForm.getByLabel("Description").fill("On narrow viewports the nav menu overlaps the page content.");
    await createForm.getByLabel("Estimate (days)").fill("2");

    const tagInput = createForm.getByPlaceholder("Add a tag");
    await tagInput.fill("frontend");
    await tagInput.press("Enter");
    await tagInput.fill("Urgent");
    await tagInput.press("Enter");

    await createForm.getByRole("button", { name: "Create" }).click();

    await expect(ashaPage.getByRole("link", { name: NEW_ITEM_TITLE, exact: true })).toBeVisible();
  });

  await test.step("Asha filters the list by frontend and still sees it", async () => {
    await ashaPage.getByLabel("frontend").click();
    await expect(ashaPage.getByLabel("frontend")).toBeChecked();
    await expect(ashaPage.getByRole("link", { name: NEW_ITEM_TITLE, exact: true })).toBeVisible();
  });

  await test.step("Asha creates a throwaway item and deletes it from the list's row menu", async () => {
    const throwaway = "Throwaway item to delete";
    await ashaPage.goto(workItemsListUrl);
    await ashaPage.getByRole("button", { name: "New work item" }).click();
    const createForm = ashaPage.locator("form").filter({ hasText: "New work item" });
    await createForm.getByLabel("Title").fill(throwaway);
    await createForm.getByLabel("Description").fill("Created only to be deleted.");
    await createForm.getByLabel("Estimate (days)").fill("1");
    await createForm.getByPlaceholder("Add a tag").fill("cleanup");
    await createForm.getByPlaceholder("Add a tag").press("Enter");
    await createForm.getByRole("button", { name: "Create" }).click();
    const row = ashaPage.getByRole("listitem").filter({ has: ashaPage.getByRole("link", { name: throwaway, exact: true }) });
    await expect(row).toBeVisible();

    await row.getByRole("button", { name: /^Actions for / }).click();
    await ashaPage.getByRole("menuitem", { name: "Delete" }).click();
    await ashaPage.getByRole("alertdialog").getByRole("button", { name: "Delete work item" }).click();

    await expect(ashaPage.getByText("Work item deleted")).toBeVisible();
    await expect(ashaPage.getByRole("link", { name: throwaway, exact: true })).toHaveCount(0);
    await ashaPage.getByRole("link", { name: NEW_ITEM_TITLE, exact: true }).waitFor();
  });

  await test.step("Asha opens the item and re-estimates it with a reason", async () => {
    await ashaPage.getByRole("link", { name: NEW_ITEM_TITLE, exact: true }).click();
    await expect(ashaPage.getByRole("heading", { name: new RegExp(NEW_ITEM_TITLE) })).toBeVisible();

    await ashaPage.getByRole("button", { name: "Re-estimate" }).click();
    await ashaPage.getByLabel("New estimate (days)").fill("3");
    await ashaPage.getByLabel("Reason").fill("Found extra breakpoints that need handling");
    await ashaPage.getByRole("button", { name: "Save" }).click();

    await expect(ashaPage.getByText("Found extra breakpoints that need handling")).toBeVisible();
    await expect(ashaPage.getByText("2 → 3 days")).toBeVisible();
  });

  await test.step("Leo logs in and opens WEB-3", async () => {
    await leoPage.goto("/login");
    await leoPage.getByLabel("Email").fill(LEO_EMAIL);
    await leoPage.getByLabel("Password").fill(LEO_PASSWORD);
    await leoPage.getByRole("button", { name: "Log in" }).click();
    await expect(leoPage).toHaveURL(/\/today$/);

    await leoPage.goto(`${workItemsUrl}/3`);
    const estimateSection = leoPage
      .locator("section")
      .filter({ has: leoPage.getByRole("heading", { name: "Estimate", exact: true }) });
    await expect(estimateSection.locator("span", { hasText: "Over estimate" })).toBeVisible();
  });

  await test.step("Leo, the lead, edits Asha's item and its tags from the list's row menu", async () => {
    await leoPage.goto(workItemsListUrl);
    const row = () => leoPage.getByRole("list", { name: "Work items" }).getByRole("listitem").filter({ hasText: "WEB-3" });

    await row().getByRole("button", { name: "Actions for WEB-3" }).click();
    await leoPage.getByRole("menuitem", { name: "Edit", exact: true }).click();
    const editDialog = leoPage.getByRole("dialog", { name: "Edit work item" });
    await editDialog.getByLabel("Priority").selectOption("low");
    // Tags are part of the Edit form too, saved with the rest on Save.
    await editDialog.getByLabel("Tags").fill("triaged");
    await editDialog.getByLabel("Tags").press("Enter");
    await editDialog.getByRole("button", { name: "Save" }).click();
    await expect(editDialog).toBeHidden();
    await expect(row().getByText("Low", { exact: true })).toBeVisible();
    await expect(row().getByText("triaged")).toBeVisible();

    await row().getByRole("button", { name: "Actions for WEB-3" }).click();
    await leoPage.getByRole("menuitem", { name: "Edit tags" }).click();
    const tagsDialog = leoPage.getByRole("dialog", { name: "Tags for WEB-3" });
    await tagsDialog.getByLabel("Tags").fill("needs-review");
    await tagsDialog.getByLabel("Tags").press("Enter");
    await expect(leoPage.getByText("Tags updated").first()).toBeVisible();
    await tagsDialog.getByRole("button", { name: "Done" }).click();
    await expect(row().getByText("needs-review")).toBeVisible();
  });
});
