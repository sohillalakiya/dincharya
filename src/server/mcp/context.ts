import type { createDb } from "@/server/db";
import type { Actor } from "@/server/session";

export type Db = ReturnType<typeof createDb>;

/** Who is calling and with which token: one per MCP request, built by `/api/mcp` from the Bearer token. */
export type McpContext = {
  db: Db;
  actor: Actor;
  tokenId: string;
};
