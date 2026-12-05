import { expect, test } from "@playwright/test";
import { ASHA_EMAIL, ASHA_PASSWORD, RAVI_EMAIL, RAVI_PASSWORD } from "./fixtures";

const WEB3_TITLE = "Existing bug already over estimate";
const WEB5_TITLE = "Add CSV export to reports page";
const NEW_ITEM_TITLE = "Fix footer links";

// Better Auth rate-limits /sign-in/email to 3 requests per 10s per IP (src/server/auth.ts's
// `rateLimit: { enabled: true }`). Playwright runs all spec files against one shared dev
// server/database with `workers: 1`, serialized in alphabetical file order: auth.spec.ts,
// board.spec.ts, daily-plan.spec.ts, eod.spec.ts, schedule-settings.spec.ts, smoke.spec.ts,
// work-items.spec.ts, workspace-admin.spec.ts (confirmed with `pnpm exec playwright test --list`)
// — so this file runs right after board.spec.ts (Task 7.6), not after work-items.spec.ts.
// board.spec.ts itself logs in twice (Leo, Asha) right before this file's own two logins (Asha,
// Ravi); regardless of exactly how many sign-in requests the previous file made, this 10.5s pause
// clears any rate-limit window older than 10s — same precedent as work-items.spec.ts's and
// workspace-admin.spec.ts's own beforeAll.
test.beforeAll(async () => {
  await new Promise((resolve) => setTimeout(resolve, 10_500));
});

test("Asha completes her morning plan; Ravi sees two workspace groups", async ({ browser }) => {
  const ashaContext = await browser.newContext();
  const ashaPage = await ashaContext.newPage();

  await test.step("Asha logs in", async () => {
    await ashaPage.goto("/login");
    await ashaPage.getByLabel("Email").fill(ASHA_EMAIL);
    await ashaPage.getByLabel("Password").fill(ASHA_PASSWORD);
    await ashaPage.getByRole("button", { name: "Log in" }).click();
    await expect(ashaPage).toHaveURL(/\/today$/);
  });

  const projectLi = ashaPage.locator("li").filter({ has: ashaPage.getByRole("link", { name: "Website (WEB)" }) });
  const entriesSection = projectLi.locator("section").filter({ has: ashaPage.getByRole("heading", { name: "Today's entries" }) });

  await test.step("Asha sees suggestions WEB-3 and WEB-5, keeps WEB-3, drops WEB-5", async () => {
    // Scoped to the Suggestions section: on a non-working day, or on a working day before plan-due,
    // the "Yesterday's EOD" section is also on the page and lists WEB-3 and WEB-5 again.
    const suggestionsSection = projectLi.locator("section").filter({ has: ashaPage.getByRole("heading", { name: "Suggestions" }) });
    const web3Suggestion = suggestionsSection.locator("li").filter({ hasText: WEB3_TITLE });
    const web5Suggestion = suggestionsSection.locator("li").filter({ hasText: WEB5_TITLE });
    await expect(web3Suggestion).toBeVisible();
    await expect(web5Suggestion).toBeVisible();

    await web3Suggestion.getByRole("button", { name: "Keep" }).click();
    await expect(entriesSection.locator("li").filter({ hasText: WEB3_TITLE })).toBeVisible();

    await web5Suggestion.getByRole("button", { name: "Drop" }).click();
    await expect(web5Suggestion).toHaveCount(0);
  });

  await test.step("Asha picks WEB-7 from search", async () => {
    await projectLi.getByPlaceholder("Search by number, title or tag").fill("WEB-7");
    await projectLi.getByRole("button", { name: "Search" }).click();

    const resultRow = projectLi.locator("li").filter({ hasText: "Add unit tests for payment flow" });
    await expect(resultRow).toBeVisible();
    await resultRow.getByRole("button", { name: "Add" }).click();
    await expect(entriesSection.locator("li").filter({ hasText: "Add unit tests for payment flow" })).toBeVisible();
  });

  await test.step("Asha creates 'Fix footer links' through + New work item", async () => {
    await projectLi.getByRole("button", { name: "+ New work item" }).click();

    // A modal dialog, rendered outside the project's card (in a portal), so it isn't scoped to projectLi.
    const createForm = ashaPage.getByRole("dialog", { name: "New work item" });
    await createForm.getByLabel("Title").fill(NEW_ITEM_TITLE);
    await createForm.getByLabel("Description").fill("The footer links point at the old marketing site.");
    await createForm.getByLabel("Estimate (days)").fill("1");
    await createForm.getByRole("button", { name: "Create" }).click();

    await expect(createForm).toHaveCount(0);
    await expect(entriesSection.locator("li").filter({ hasText: NEW_ITEM_TITLE })).toBeVisible();
  });

  await test.step("Asha adds a note to the new entry", async () => {
    const newEntry = entriesSection.locator("li").filter({ hasText: NEW_ITEM_TITLE });
    const noteInput = newEntry.getByLabel("Today's note");
    await noteInput.fill("Start with the privacy policy link");
    await noteInput.blur();
    await expect(noteInput).toHaveValue("Start with the privacy policy link");
  });

  await test.step("Asha submits the plan", async () => {
    await projectLi.getByRole("button", { name: "Submit plan" }).click();
    // The project card's status badge; the button itself goes away once the plan is submitted.
    await expect(projectLi.getByText("Plan submitted", { exact: true })).toBeVisible();
    await expect(projectLi.getByRole("button", { name: "Submit plan" })).toHaveCount(0);
  });

  await test.step("The section shows 3 entries", async () => {
    await expect(entriesSection.locator("ul > li")).toHaveCount(3);
    await expect(entriesSection.locator("li").filter({ hasText: WEB3_TITLE })).toBeVisible();
    await expect(entriesSection.locator("li").filter({ hasText: "Add unit tests for payment flow" })).toBeVisible();
    await expect(entriesSection.locator("li").filter({ hasText: NEW_ITEM_TITLE })).toBeVisible();
  });

  await test.step("Ravi logs in and sees two groups, Web Team and Ops", async () => {
    const raviContext = await browser.newContext();
    const raviPage = await raviContext.newPage();

    await raviPage.goto("/login");
    await raviPage.getByLabel("Email").fill(RAVI_EMAIL);
    await raviPage.getByLabel("Password").fill(RAVI_PASSWORD);
    await raviPage.getByRole("button", { name: "Log in" }).click();
    await expect(raviPage).toHaveURL(/\/today$/);

    // exact: project names are headings too, and "Operations (OPS)" contains "ops".
    await expect(raviPage.getByRole("heading", { name: "Web Team", exact: true })).toBeVisible();
    await expect(raviPage.getByRole("heading", { name: "Ops", exact: true })).toBeVisible();
  });
});
