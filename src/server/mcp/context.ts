import type { createDb } from "@/server/db";
import type { Actor } from "@/server/session";

export type Db = ReturnType<typeof createDb>;

/**
 * Who is calling and with which token: one per MCP request, built by `/api/mcp` from the Bearer token.
 * `tokenKey` is `api:<api_tokens.id>` for a personal token; `tokenLabel` is the token's name, kept in
 * the write log so a later rename or revoke still reads.
 */
export type McpContext = {
  db: Db;
  actor: Actor;
  tokenKey: string;
  tokenLabel: string;
};
