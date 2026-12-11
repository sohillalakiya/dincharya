import { oauthProviderAuthServerMetadata } from "@better-auth/oauth-provider";
import { auth, MCP_RESOURCE } from "@/server/auth";
import { env } from "@/server/env";

// OAuth discovery for AI apps that sign in with OAuth (`ISSUES.md` M2). A client that gets a 401 from
// /api/mcp follows its `resource_metadata` to the protected resource metadata (RFC 9728), which names
// the authorization server, Better Auth at /api/auth; its metadata (RFC 8414) lists the endpoints.
// Both are served at the path-suffixed well-known URLs the specs give and at the bare root ones, for
// clients that only look there. Discovery is public and read by other sites, hence `*` CORS.

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "*",
};

/** `GET` for the protected resource metadata of /api/mcp. */
export function protectedResourceMetadata(): Response {
  return Response.json(
    {
      resource: MCP_RESOURCE,
      authorization_servers: [`${env.BETTER_AUTH_URL}/api/auth`],
      scopes_supported: ["mcp", "offline_access"],
      bearer_methods_supported: ["header"],
      resource_name: "Dinacharya",
    },
    { headers: { ...CORS, "Cache-Control": "public, max-age=3600" } },
  );
}

const authServerMetadata = oauthProviderAuthServerMetadata(auth, { headers: CORS });

/** `GET` for the authorization server metadata (RFC 8414). */
export function authorizationServerMetadata(request: Request): Promise<Response> {
  return authServerMetadata(request);
}

/** `OPTIONS` (CORS preflight) for both. */
export function metadataPreflight(): Response {
  return new Response(null, { status: 204, headers: CORS });
}
