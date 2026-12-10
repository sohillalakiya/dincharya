import { randomUUID } from "node:crypto";
import type { CallToolResult, McpServer, ToolAnnotations } from "@modelcontextprotocol/server";
import type { z } from "zod";
import { logError, logInfo } from "@/server/log";
import { AppError } from "@/server/result";
import type { McpContext } from "./context";

/** A successful tool result: the data as indented JSON text, and as `structuredContent` when it is an object. */
export function toolOk(data: unknown): CallToolResult {
  const result: CallToolResult = { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  if (data !== null && typeof data === "object" && !Array.isArray(data)) {
    result.structuredContent = data as Record<string, unknown>;
  }
  return result;
}

/** A failed tool call the assistant can read and act on: the app's error code, its message and any field errors. */
export function toolError(code: string, message: string, fieldErrors?: Record<string, string[]>): CallToolResult {
  const lines = [`${code}: ${message}`];
  for (const [field, messages] of Object.entries(fieldErrors ?? {})) lines.push(`- ${field}: ${messages.join("; ")}`);
  return { isError: true, content: [{ type: "text", text: lines.join("\n") }] };
}

/**
 * The MCP twin of `defineAction`: runs one tool call with the server clock, maps an `AppError` to a
 * tool error with its code and message, and an unexpected error to a logged "INTERNAL" one. Every call
 * is logged with the tool, user, token, duration and outcome (no inputs, which may hold notes).
 */
export async function runTool(ctx: McpContext, tool: string, fn: () => Promise<unknown>): Promise<CallToolResult> {
  const started = Date.now();
  const base = { tool, userId: ctx.actor.userId, tokenId: ctx.tokenId };
  try {
    const result = toolOk(await fn());
    logInfo("mcp tool call", { ...base, ok: true, ms: Date.now() - started });
    return result;
  } catch (error) {
    if (error instanceof AppError) {
      logInfo("mcp tool call", { ...base, ok: false, code: error.code, ms: Date.now() - started });
      return toolError(error.code, error.message, error.fieldErrors);
    }
    const requestId = randomUUID();
    logError(requestId, error, { ...base, ms: Date.now() - started });
    return toolError("INTERNAL", `Something went wrong (ref ${requestId})`);
  }
}

type ToolConfig<S extends z.ZodObject> = {
  title: string;
  description: string;
  inputSchema: S;
  annotations?: ToolAnnotations;
};

/** Registers a tool whose handler gets the parsed input and `now`, and runs through `runTool`. */
export function defineTool<S extends z.ZodObject>(
  server: McpServer,
  ctx: McpContext,
  name: string,
  config: ToolConfig<S>,
  handler: (input: z.infer<S>, now: Date) => Promise<unknown>,
): void {
  // `registerTool`'s overloads resolve only for a concrete schema type, not a generic `S`, so it is
  // called through this plain signature. The SDK parses the input with `config.inputSchema` before
  // calling back, so `input` is `z.infer<S>`; each tool's handler stays typed by its own schema.
  const register = server.registerTool.bind(server) as unknown as (
    name: string,
    config: ToolConfig<S>,
    cb: (input: z.infer<S>) => Promise<CallToolResult>,
  ) => void;
  register(name, config, (input) => runTool(ctx, name, () => handler(input, new Date())));
}
