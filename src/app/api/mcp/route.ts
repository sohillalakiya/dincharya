import { createMcpHandler } from "@modelcontextprotocol/server";
import { resolveTokenActor } from "@/server/api-token-auth";
import { db } from "@/server/db";
import { logError } from "@/server/log";
import type { Actor } from "@/server/session";
import { MCP_CALLS_PER_MINUTE, takeMcpCall } from "@/server/mcp/rate-limit";
import { createMcpServer } from "@/server/mcp/server";

/**
 * The MCP server for AI assistants (docs/features/mcp). Stateless: every request builds a fresh
 * server for the person behind its `Authorization: Bearer dct_…` token (`resolveTokenActor`), so it
 * runs on serverless functions with nothing kept between requests. Without a valid token: 401. Each
 * token may make `MCP_CALLS_PER_MINUTE` requests a clock minute; past that: 429 with `Retry-After` (M1).
 */
const handler = createMcpHandler(
  ({ authInfo }) => {
    const { actor, tokenKey, tokenLabel } = authInfo?.extra as { actor: Actor; tokenKey: string; tokenLabel: string };
    return createMcpServer({ db, actor, tokenKey, tokenLabel });
  },
  { onerror: (error) => logError("mcp", error) },
);

async function handle(request: Request): Promise<Response> {
  const now = new Date();
  const auth = await resolveTokenActor(db, request.headers.get("authorization"), now);
  if (!auth) {
    return Response.json(
      { code: "UNAUTHENTICATED", message: "A valid Dinacharya access token is required. Make one on your Profile page." },
      { status: 401, headers: { "WWW-Authenticate": 'Bearer realm="dinacharya"' } },
    );
  }
  const limit = await takeMcpCall(db, auth.tokenKey, now);
  if (!limit.ok) {
    return Response.json(
      {
        code: "RATE_LIMITED",
        message: `Too many requests: ${MCP_CALLS_PER_MINUTE} a minute per token. Try again in ${limit.retryAfter}s.`,
      },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }
  const extra = { actor: auth.actor, tokenKey: auth.tokenKey, tokenLabel: auth.tokenLabel };
  return handler.fetch(request, { authInfo: { token: "redacted", clientId: auth.tokenKey, scopes: [], extra } });
}

export const POST = handle;
export const GET = handle;
export const DELETE = handle;
