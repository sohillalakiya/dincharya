import { expect, test, type Page } from "@playwright/test";
import { WEB_PROJECT_KEY, WEB_TEAM_SLUG, WENDY_EMAIL, WENDY_PASSWORD } from "./fixtures";

const MIRA_EMAIL = "mira@e2e.test";
const MIRA_NEW_PASSWORD = "Mira-new-pass-123";

async function openSwitcher(page: Page) {
  await page.getByRole("banner").getByRole("button", { name: "Switch workspace" }).click();
}

async function openAccountMenu(page: Page) {
  await page.getByRole("banner").getByRole("button", { name: "Account" }).click();
}

// Better Auth rate-limits /sign-in/email to 3 requests per 10s per IP (src/server/auth.ts's
// `rateLimit: { enabled: true }`, Better Auth's own default special rule). auth.spec.ts runs right
// before this file and makes two sign-in requests against the same dev server/IP; without this pause
// this spec's own two logins (Wendy, Mira) can land in the same 10s window and the second gets
// "Too many attempts" instead of succeeding.
test.beforeAll(async () => {
  await new Promise((resolve) => setTimeout(resolve, 10_500));
});

test("WS admin creates a user, adds them to a project, and later removes them from the workspace", async ({
  browser,
}) => {
  const wendyContext = await browser.newContext();
  const wendyPage = await wendyContext.newPage();
  const miraContext = await browser.newContext();
  const miraPage = await miraContext.newPage();

  await test.step("Wendy logs in", async () => {
    await wendyPage.goto("/login");
    await wendyPage.getByLabel("Email").fill(WENDY_EMAIL);
    await wendyPage.getByLabel("Password").fill(WENDY_PASSWORD);
    await wendyPage.getByRole("button", { name: "Log in" }).click();
    await expect(wendyPage).toHaveURL(/\/today$/);

    // Only the Super Admin gets the header's Admin link; a workspace admin does not.
    const header = wendyPage.getByRole("banner");
    await expect(header.getByRole("link", { name: "Dinacharya" })).toHaveAttribute("href", "/today");
    await expect(header.getByRole("link", { name: "Admin" })).toHaveCount(0);
  });

  let miraTempPassword = "";

  await test.step("Wendy creates Mira with Generate and copies the shown password", async () => {
    await wendyPage.goto(`/w/${WEB_TEAM_SLUG}/settings/users`);

    const createUserSection = wendyPage.locator("section").filter({ hasText: "Create user" });
    await createUserSection.getByLabel("Name").fill("Mira");
    await createUserSection.getByLabel("Email").fill(MIRA_EMAIL);
    await createUserSection.getByRole("button", { name: "Generate" }).click();

    miraTempPassword = await createUserSection.getByLabel("Password").inputValue();
    expect(miraTempPassword.length).toBeGreaterThanOrEqual(10);

    await createUserSection.getByRole("button", { name: "Create user" }).click();

    const shown = createUserSection.getByLabel("Temporary password");
    await expect(shown).toBeVisible();
    await expect(shown).toHaveText(miraTempPassword);
  });

  await test.step("Wendy adds Mira to WEB as a member", async () => {
    await wendyPage.goto(`/w/${WEB_TEAM_SLUG}/settings/projects/${WEB_PROJECT_KEY}`);
    const userSelect = wendyPage.getByLabel("User");
    const miraUserId = await userSelect.locator("option", { hasText: MIRA_EMAIL }).getAttribute("value");
    await userSelect.selectOption(miraUserId!);
    await wendyPage.getByLabel("Role").selectOption("member");
    await wendyPage.getByRole("button", { name: "Add member" }).click();

    await expect(wendyPage.getByRole("cell", { name: "Mira", exact: true })).toBeVisible();
  });

  await test.step("Wendy logs out", async () => {
    await openAccountMenu(wendyPage);
    await wendyPage.getByRole("menuitem", { name: "Log out" }).click();
    await expect(wendyPage).toHaveURL(/\/login$/);
  });

  await test.step("Mira logs in, is forced to change her password, and lands on /today", async () => {
    await miraPage.goto("/login");
    await miraPage.getByLabel("Email").fill(MIRA_EMAIL);
    await miraPage.getByLabel("Password").fill(miraTempPassword);
    await miraPage.getByRole("button", { name: "Log in" }).click();

    // Same cold-compile allowance as auth.spec.ts: the client lands on /today first, and the server's
    // redirect to /change-password can take longer than the 5s default while `next dev` compiles.
    await expect(miraPage).toHaveURL(/\/change-password$/, { timeout: 30_000 });
    // Reaching /change-password here is a client-side (RSC) redirect off a stale page load; reload
    // once so the Server Action reference the form posts to is freshly fetched from the dev server.
    await miraPage.reload();

    await miraPage.getByLabel("Current password").fill(miraTempPassword);
    await miraPage.getByLabel("New password", { exact: true }).fill(MIRA_NEW_PASSWORD);
    await miraPage.getByLabel("Confirm new password").fill(MIRA_NEW_PASSWORD);
    await miraPage.getByRole("button", { name: "Change password" }).click();

    // A full page load of /today after two password hashes: same allowance as auth.spec.ts.
    await expect(miraPage).toHaveURL(/\/today$/, { timeout: 30_000 });
    // exact: true — the Today page's own h3 "Today's entries" (added by the daily-plan picker)
    // otherwise substring-matches this locator too (strict-mode violation).
    await expect(miraPage.getByRole("heading", { name: "Today", exact: true })).toBeVisible();
  });

  await test.step("Mira can see WEB in the switcher before she is removed", async () => {
    await openSwitcher(miraPage);
    // The switcher is a menu: its projects are menu items, which the Today page's own project
    // links (role link) can't be confused with.
    await expect(miraPage.getByRole("menuitem", { name: /WEB/ })).toBeVisible();
  });

  await test.step("Wendy logs back in", async () => {
    await wendyPage.goto("/login");
    await wendyPage.getByLabel("Email").fill(WENDY_EMAIL);
    await wendyPage.getByLabel("Password").fill(WENDY_PASSWORD);
    await wendyPage.getByRole("button", { name: "Log in" }).click();
    await expect(wendyPage).toHaveURL(/\/today$/);
  });

  await test.step("Wendy removes Mira from Web Team", async () => {
    await wendyPage.goto(`/w/${WEB_TEAM_SLUG}/settings/users`);
    const miraRow = wendyPage.locator("tr", { hasText: MIRA_EMAIL });
    // The row's actions sit in its row menu; the menu is portaled outside the row.
    await miraRow.getByRole("button", { name: "Actions for Mira" }).click();
    await wendyPage.getByRole("menuitem", { name: "Remove from workspace" }).click();
    // The confirmation is a dialog outside the row, whose confirm button repeats the action's name.
    await wendyPage.getByRole("alertdialog").getByRole("button", { name: "Remove from workspace" }).click();
    await expect(wendyPage.locator("tr", { hasText: MIRA_EMAIL })).toHaveCount(0);
  });

  await test.step("Mira reloads and the WEB link in the switcher is gone", async () => {
    await miraPage.reload();
    await openSwitcher(miraPage);
    await expect(miraPage.getByRole("menu")).toBeVisible();
    await expect(miraPage.getByRole("menuitem", { name: /WEB/ })).toHaveCount(0);
  });
});
