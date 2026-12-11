import { oauthProvider } from "@better-auth/oauth-provider";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin } from "better-auth/plugins";
import { hashToken } from "./api-token-hash";
import { db } from "./db";
import { account, oauthAccessToken, oauthClient, oauthConsent, oauthRefreshToken, session, user, verification } from "./db/schema";
import { env } from "./env";

/** The MCP endpoint, the one resource an OAuth access token is for (`ISSUES.md` M2). */
export const MCP_RESOURCE = `${env.BETTER_AUTH_URL}/api/mcp`;

/** Prefix of an OAuth access token; `/api/mcp` tells it apart from a personal `dct_` token by it. */
export const OAUTH_ACCESS_TOKEN_PREFIX = "dca_";

export const auth = betterAuth({
  secret: env.BETTER_AUTH_SECRET,
  baseURL: env.BETTER_AUTH_URL,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: { user, session, account, verification, oauthClient, oauthAccessToken, oauthRefreshToken, oauthConsent },
  }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    minPasswordLength: 10,
  },
  rateLimit: {
    enabled: true,
  },
  // The OAuth provider's client and consent management endpoints, unused here (apps register through
  // /oauth2/register; people disconnect on /profile, which also removes tokens and pending codes).
  // Off, so a signed-in person can't create confidential clients or drop a consent but keep tokens.
  disabledPaths: [
    "/oauth2/create-client",
    "/oauth2/update-client",
    "/oauth2/delete-client",
    "/oauth2/client/rotate-secret",
    "/oauth2/get-client",
    "/oauth2/get-clients",
    "/oauth2/update-consent",
    "/oauth2/delete-consent",
    "/oauth2/end-session",
  ],
  plugins: [
    admin(),
    // OAuth 2.1 for AI apps that can't take a pasted token, such as claude.ai custom connectors
    // (`ISSUES.md` M2). The app registers itself (dynamic client registration, public clients with
    // PKCE), the person signs in on /login and allows it on /oauth/consent, and the app gets opaque
    // `dca_` access tokens for /api/mcp (and `dcr_` refresh tokens with `offline_access`).
    oauthProvider({
      loginPage: "/login",
      consentPage: "/oauth/consent",
      scopes: ["mcp", "offline_access"],
      clientRegistrationDefaultScopes: ["mcp", "offline_access"],
      validAudiences: [MCP_RESOURCE, env.BETTER_AUTH_URL],
      allowDynamicClientRegistration: true,
      allowUnauthenticatedClientRegistration: true,
      grantTypes: ["authorization_code", "refresh_token"],
      // Opaque tokens only: no JWT plugin and no signing keys to keep, and a token can be revoked at once.
      disableJwtPlugin: true,
      // Stored as the SHA-256 hex of the token without its prefix, as personal tokens are.
      storeTokens: { hash: (token) => hashToken(token) },
      prefix: { opaqueAccessToken: OAUTH_ACCESS_TOKEN_PREFIX, refreshToken: "dcr_" },
      // The authorization server's metadata is also served at the root /.well-known paths (src/app/.well-known).
      silenceWarnings: { oauthAuthServerConfig: true },
    }),
  ],
  user: {
    additionalFields: {
      orgId: { type: "string", required: true, input: false },
      isSuperAdmin: { type: "boolean", required: false, defaultValue: false, input: false },
      mustChangePassword: { type: "boolean", required: false, defaultValue: false, input: false },
    },
  },
});
