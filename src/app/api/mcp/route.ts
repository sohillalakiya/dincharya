import { createMcpHandler } from "@modelcontextprotocol/server";
import { resolveTokenActor } from "@/server/api-token-auth";
import { db } from "@/server/db";
import { logError } from "@/server/log";
import type { Actor } from "@/server/session";
import { createMcpServer } from "@/server/mcp/server";

/**
 * The MCP server for AI assistants (docs/features/mcp). Stateless: every request builds a fresh
 * server for the person behind its `Authorization: Bearer dct_…` token (`resolveTokenActor`), so it
 * runs on serverless functions with nothing kept between requests. Without a valid token: 401.
 */
const handler = createMcpHandler(
  ({ authInfo }) => {
    const { actor, tokenId } = authInfo?.extra as { actor: Actor; tokenId: string };
    return createMcpServer({ db, actor, tokenId });
  },
  { onerror: (error) => logError("mcp", error) },
);

async function handle(request: Request): Promise<Response> {
  const auth = await resolveTokenActor(db, request.headers.get("authorization"), new Date());
  if (!auth) {
    return Response.json(
      { code: "UNAUTHENTICATED", message: "A valid Dinacharya access token is required. Make one on your Profile page." },
      { status: 401, headers: { "WWW-Authenticate": 'Bearer realm="dinacharya"' } },
    );
  }
  return handler.fetch(request, {
    authInfo: { token: "redacted", clientId: auth.tokenId, scopes: [], extra: { actor: auth.actor, tokenId: auth.tokenId } },
  });
}

export const POST = handle;
export const GET = handle;
export const DELETE = handle;
