import { createHash, randomBytes } from "node:crypto";
import { expect, test } from "@playwright/test";
import { ASHA_EMAIL, ASHA_PASSWORD } from "./fixtures";

// ISSUES.md M2: an AI app (claude.ai's custom connector, here played by the test) signs a person in
// with OAuth: discovery, registration, /login, the consent page, and back to the app with a code.

const REDIRECT = "http://localhost:9999/callback";

test.beforeAll(async () => {
  // Better Auth rate-limits /sign-in/email (3 per 10s per IP); pause like every other spec.
  await new Promise((resolve) => setTimeout(resolve, 10_500));
});

test("an AI app finds the sign-in, Asha logs in and allows it, and the app gets a code; she disconnects it on /profile", async ({
  page,
  request,
  baseURL,
}) => {
  let clientId = "";
  await test.step("discovery needs no session, and the app registers itself", async () => {
    const resource = await request.get("/.well-known/oauth-protected-resource/api/mcp", { maxRedirects: 0 });
    expect(resource.status()).toBe(200);
    expect(await resource.json()).toMatchObject({ resource: `${baseURL}/api/mcp`, authorization_servers: [`${baseURL}/api/auth`] });

    const registered = await request.post("/api/auth/oauth2/register", {
      data: { client_name: "Claude", redirect_uris: [REDIRECT], token_endpoint_auth_method: "none", grant_types: ["authorization_code", "refresh_token"], response_types: ["code"] },
    });
    expect(registered.status()).toBe(200);
    clientId = (await registered.json()).client_id;
  });

  await test.step("the sign-in link sends Asha to /login, then to the consent page", async () => {
    const verifier = randomBytes(32).toString("base64url");
    const challenge = createHash("sha256").update(verifier).digest("base64url");
    const query = new URLSearchParams({
      response_type: "code",
      client_id: clientId,
      redirect_uri: REDIRECT,
      scope: "mcp offline_access",
      state: "e2e",
      code_challenge: challenge,
      code_challenge_method: "S256",
      resource: `${baseURL}/api/mcp`,
    });
    await page.goto(`/api/auth/oauth2/authorize?${query}`);
    // This file may be the first to log in on a cold dev server: allow its first compile.
    await expect(page).toHaveURL(/\/login\?/, { timeout: 30_000 });
    await page.getByLabel("Email").fill(ASHA_EMAIL);
    await page.getByLabel("Password").fill(ASHA_PASSWORD);
    await page.getByRole("button", { name: "Log in" }).click();

    await expect(page).toHaveURL(/\/oauth\/consent\?/, { timeout: 30_000 });
    await expect(page.getByRole("heading", { name: "Connect Claude?" })).toBeVisible();
    await expect(page.getByText("localhost:9999")).toBeVisible();
  });

  await test.step("Allow sends her back to the app with a code", async () => {
    // The app's callback, answered here: record where the browser was sent.
    let callback = "";
    await page.route("http://localhost:9999/**", (route) => {
      callback = route.request().url();
      return route.fulfill({ contentType: "text/html", body: "<p>back in the app</p>" });
    });
    await page.getByRole("button", { name: "Allow Claude" }).click();
    await expect.poll(() => callback, { timeout: 15_000 }).toContain("/callback");
    const back = new URL(callback);
    expect(back.searchParams.get("state")).toBe("e2e");
    expect(back.searchParams.get("code")).toBeTruthy();
  });

  await test.step("/profile lists Claude under Connected apps; Disconnect asks first, then removes it", async () => {
    await page.goto("/profile");
    const section = page.getByRole("region", { name: "Connected apps" });
    await expect(section.getByRole("listitem").filter({ hasText: "Claude" })).toBeVisible();
    await section.getByRole("button", { name: "Disconnect Claude" }).click();
    await page.getByRole("alertdialog").getByRole("button", { name: "Disconnect" }).click();
    await expect(page.getByText("App disconnected")).toBeVisible();
    await expect(section.getByText("No connected apps")).toBeVisible();
  });
});
