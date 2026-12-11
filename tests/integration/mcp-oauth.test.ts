import { createHash, randomBytes, randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { afterAll, afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { GET as protectedResource } from "@/app/.well-known/oauth-protected-resource/api/mcp/route";
import { GET as authServer } from "@/app/.well-known/oauth-authorization-server/api/auth/route";
import { POST } from "@/app/api/mcp/route";
import { hashToken } from "@/server/api-token-hash";
import { auth, MCP_RESOURCE } from "@/server/auth";
import { db } from "@/server/db";
import { oauthAccessToken, oauthClient, oauthConsent, user } from "@/server/db/schema";
import { resolveOAuthActor } from "@/server/oauth-token-auth";
import { disconnectApp, listConnectedApps, pruneUnusedOAuthClients } from "@/server/services/oauth-grants";
import { deactivateUser, resetPassword } from "@/server/services/users";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkspace } from "../helpers/factories";
import { call, clients, connect, MCP_URL } from "../helpers/mcp";

// ISSUES.md M2: AI apps such as claude.ai custom connectors sign in with OAuth 2.1 (Better Auth's
// oauth-provider plugin) and call /api/mcp with a `dca_` access token, beside personal `dct_` tokens.

beforeEach(async () => {
  await resetDb();
  vi.spyOn(console, "log").mockImplementation(() => {});
});

afterEach(async () => {
  await Promise.all(clients.splice(0).map((c) => c.close()));
});

afterAll(async () => {
  vi.restoreAllMocks();
  await db.$client.end();
});

const BASE = "http://localhost:3000";
const REDIRECT = "http://localhost:9999/callback";

function authRequest(path: string, init: RequestInit & { cookie?: string } = {}) {
  const headers = new Headers(init.headers);
  if (init.cookie) headers.set("cookie", init.cookie);
  // Each request from its own address: Better Auth allows 5 registrations a minute per IP, and these
  // tests register many apps.
  headers.set("x-forwarded-for", `10.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`);
  return auth.handler(new Request(`${BASE}/api/auth${path}`, { ...init, headers }));
}

/** Web Team / WEB with Asha, a real account (with a password) so she can sign in. */
async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const email = `${randomUUID()}@example.com`;
  const password = "a-real-password";
  const created = await auth.api.createUser({ body: { email, password, name: "Asha", data: { orgId: org.id } } });
  await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: created.user.id, role: "member" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: created.user.id, role: "member" });
  return { org, ws, project, asha: { id: created.user.id, email, password } };
}

/** The sign-in an app such as claude.ai goes through, up to the code it gets back. */
async function authorizeApp(asha: { email: string; password: string }, opts: { scope?: string } = {}) {
  const registered = await authRequest("/oauth2/register", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      client_name: "Claude",
      redirect_uris: [REDIRECT],
      token_endpoint_auth_method: "none",
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
    }),
  });
  expect(registered.status).toBe(200);
  const { client_id: clientId } = (await registered.json()) as { client_id: string };

  const signIn = await auth.api.signInEmail({ body: { email: asha.email, password: asha.password }, returnHeaders: true });
  const cookie = signIn.headers
    .getSetCookie()
    .map((c) => c.split(";")[0])
    .join("; ");

  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  const authorize = await authRequest(
    `/oauth2/authorize?${new URLSearchParams({
      response_type: "code",
      client_id: clientId,
      redirect_uri: REDIRECT,
      scope: opts.scope ?? "mcp offline_access",
      state: "s1",
      code_challenge: challenge,
      code_challenge_method: "S256",
      resource: MCP_RESOURCE,
    })}`,
    { cookie },
  );
  // First time: off to the consent page, with the request signed in its query.
  const consentUrl = new URL(authorize.headers.get("location") ?? "", BASE);
  expect(consentUrl.pathname).toBe("/oauth/consent");
  expect(consentUrl.searchParams.get("client_id")).toBe(clientId);

  const consent = await authRequest("/oauth2/consent", {
    method: "POST",
    cookie,
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ accept: true, oauth_query: consentUrl.search.slice(1) }),
  });
  const { url } = (await consent.json()) as { url: string };
  const back = new URL(url);
  expect(`${back.origin}${back.pathname}`).toBe(REDIRECT);
  expect(back.searchParams.get("state")).toBe("s1");
  return { clientId, code: back.searchParams.get("code") ?? "", verifier };
}

/** Exchanges a code for tokens, as the app's server does. */
function exchange(clientId: string, code: string, verifier: string) {
  return authRequest("/oauth2/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: REDIRECT,
      client_id: clientId,
      code_verifier: verifier,
      resource: MCP_RESOURCE,
    }),
  });
}

/** The whole sign-in; returns the app's tokens. */
async function connectApp(asha: { email: string; password: string }, opts: { scope?: string } = {}) {
  const { clientId, code, verifier } = await authorizeApp(asha, opts);
  const token = await exchange(clientId, code, verifier);
  expect(token.status).toBe(200);
  const tokens = (await token.json()) as { access_token: string; refresh_token?: string };
  return { clientId, tokens };
}

describe("OAuth sign-in for AI apps (M2)", () => {
  test("an app registers, Asha signs in and allows it, and its access token works on /api/mcp", async () => {
    const { asha } = await setup();
    const { clientId, tokens } = await connectApp(asha);
    expect(tokens.access_token).toMatch(/^dca_/);
    expect(tokens.refresh_token).toMatch(/^dcr_/);

    const client = await connect(tokens.access_token);
    expect((await call(client, "whoami")).data).toMatchObject({ name: "Asha" });

    // Stored hashed, without the prefix, like a personal token.
    const [stored] = await db.select({ token: oauthAccessToken.token }).from(oauthAccessToken);
    expect(stored.token).toBe(hashToken(tokens.access_token.slice(4)));

    const actor = await actorFor(db, asha.id);
    expect(await listConnectedApps(db, actor)).toMatchObject([{ clientId, name: "Claude" }]);
    await disconnectApp(db, actor, { clientId });
    expect(await resolveOAuthActor(db, `Bearer ${tokens.access_token}`, new Date())).toBeNull();
    expect(await listConnectedApps(db, actor)).toEqual([]);
  });

  test("an admin password reset and a deactivation each disconnect every app", async () => {
    const { org, asha } = await setup();
    const admin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
    const adminActor = await actorFor(db, admin.id);

    const first = await connectApp(asha);
    await resetPassword(db, adminActor, { userId: asha.id, newPassword: "another-password-1" });
    expect(await resolveOAuthActor(db, `Bearer ${first.tokens.access_token}`, new Date())).toBeNull();
    expect(await db.select().from(oauthConsent)).toEqual([]);

    await db.update(user).set({ mustChangePassword: false }).where(eq(user.id, asha.id));
    const second = await connectApp({ ...asha, password: "another-password-1" });
    await deactivateUser(db, adminActor, { userId: asha.id });
    expect(await db.select().from(oauthAccessToken).where(eq(oauthAccessToken.clientId, second.clientId))).toEqual([]);
  });

  test("an expired token, a disabled app, or an owner due a password change gets no access", async () => {
    const { asha } = await setup();
    const { clientId, tokens } = await connectApp(asha);
    const header = `Bearer ${tokens.access_token}`;
    expect(await resolveOAuthActor(db, header, new Date())).not.toBeNull();

    expect(await resolveOAuthActor(db, header, new Date(Date.now() + 2 * 3_600_000))).toBeNull();
    await db.update(user).set({ mustChangePassword: true }).where(eq(user.id, asha.id));
    expect(await resolveOAuthActor(db, header, new Date())).toBeNull();
    await db.update(user).set({ mustChangePassword: false }).where(eq(user.id, asha.id));
    await db.update(oauthClient).set({ disabled: true }).where(eq(oauthClient.clientId, clientId));
    expect(await resolveOAuthActor(db, header, new Date())).toBeNull();
    // A personal-token shaped string is never looked up here.
    expect(await resolveOAuthActor(db, "Bearer dct_whatever", new Date())).toBeNull();
  });

  test("a 401 from /api/mcp points at the protected resource metadata, which names the authorization server", async () => {
    const res = await POST(
      new Request(MCP_URL, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }) }),
    );
    expect(res.status).toBe(401);
    expect(res.headers.get("www-authenticate")).toContain(`resource_metadata="${BASE}/.well-known/oauth-protected-resource/api/mcp"`);

    const resource = await protectedResource();
    expect(resource.headers.get("access-control-allow-origin")).toBe("*");
    expect(await resource.json()).toMatchObject({ resource: MCP_RESOURCE, authorization_servers: [`${BASE}/api/auth`] });

    const server = await (await authServer(new Request(`${BASE}/.well-known/oauth-authorization-server/api/auth`))).json();
    expect(server).toMatchObject({
      issuer: `${BASE}/api/auth`,
      authorization_endpoint: `${BASE}/api/auth/oauth2/authorize`,
      token_endpoint: `${BASE}/api/auth/oauth2/token`,
      registration_endpoint: `${BASE}/api/auth/oauth2/register`,
    });
    expect(server.code_challenge_methods_supported).toContain("S256");
  });

  test("Disconnect also kills a code the app held back, and a token is useless without the person's consent", async () => {
    const { asha } = await setup();
    const { clientId } = await connectApp(asha);
    // A second code, not exchanged yet, then Disconnect.
    const held = await authorizeApp(asha);
    expect(held.clientId).not.toBe(clientId); // each authorizeApp registers anew
    const actor = await actorFor(db, asha.id);
    await disconnectApp(db, actor, { clientId: held.clientId });
    const late = await exchange(held.clientId, held.code, held.verifier);
    expect(late.ok).toBe(false);
    expect(await db.select().from(oauthAccessToken).where(eq(oauthAccessToken.clientId, held.clientId))).toEqual([]);

    // Belt and braces: a token minted without a consent behind it (as a held code would give) is refused.
    const { tokens } = await connectApp(asha);
    const [{ clientId: id2 }] = await db.select({ clientId: oauthAccessToken.clientId }).from(oauthAccessToken).where(eq(oauthAccessToken.token, hashToken(tokens.access_token.slice(4))));
    await db.delete(oauthConsent).where(eq(oauthConsent.clientId, id2));
    expect(await resolveOAuthActor(db, `Bearer ${tokens.access_token}`, new Date())).toBeNull();
  });

  test("a token without the mcp scope is refused, and the rate limit is per app and person", async () => {
    const { asha } = await setup();
    const narrow = await connectApp(asha, { scope: "offline_access" });
    expect(await resolveOAuthActor(db, `Bearer ${narrow.tokens.access_token}`, new Date())).toBeNull();

    const { clientId, tokens } = await connectApp(asha);
    const resolved = await resolveOAuthActor(db, `Bearer ${tokens.access_token}`, new Date());
    expect(resolved?.tokenKey).toBe(`oauth:${clientId}:${asha.id}`);
  });

  test("the plugin's unused client and consent endpoints are switched off", async () => {
    for (const path of ["/oauth2/create-client", "/oauth2/delete-consent", "/oauth2/update-consent", "/oauth2/get-clients"]) {
      const res = await authRequest(path, { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
      expect(res.status, path).toBe(404);
    }
  });

  test("the tick's prune removes self-registered apps nobody allowed after a day, and keeps allowed ones", async () => {
    const { asha } = await setup();
    const { clientId } = await connectApp(asha);
    await db.insert(oauthClient).values({ id: randomUUID(), clientId: "unused", redirectUris: [REDIRECT], createdAt: new Date(Date.now() - 2 * 86_400_000) });
    await db.update(oauthClient).set({ createdAt: new Date(Date.now() - 2 * 86_400_000) }).where(eq(oauthClient.clientId, clientId));

    // A disconnected app is kept, so it can reconnect with the client id it holds.
    const gone = await connectApp(asha);
    await disconnectApp(db, await actorFor(db, asha.id), { clientId: gone.clientId });
    await db.update(oauthClient).set({ createdAt: new Date(Date.now() - 2 * 86_400_000) }).where(eq(oauthClient.clientId, gone.clientId));

    expect(await pruneUnusedOAuthClients(db, new Date())).toBe(1);
    expect((await db.select({ clientId: oauthClient.clientId }).from(oauthClient)).map((r) => r.clientId).sort()).toEqual([clientId, gone.clientId].sort());
  });
});
