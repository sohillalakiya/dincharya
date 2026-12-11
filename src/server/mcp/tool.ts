import { randomUUID } from "node:crypto";
import {
  CLIENT_CAPABILITIES_META_KEY,
  type CallToolResult,
  type ClientCapabilities,
  type InputRequiredResult,
  isInputRequiredResult,
  type McpServer,
  type ServerContext,
  type ToolAnnotations,
} from "@modelcontextprotocol/server";
import type { z } from "zod";
import { mcpWriteLog } from "@/server/db/schema";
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
 * Thrown by a tool when the person turned down (or dismissed) the server's confirmation: returned to
 * the assistant as `NOT_CONFIRMED`, with nothing saved (`ISSUES.md` M4).
 */
export class NotConfirmed extends Error {}

/**
 * Whether this request's client can show the person a confirmation form. Only 2026-07-28-era requests
 * carry the client's capabilities (in the `_meta` envelope); a 2025-era request on this stateless
 * server never does, so it reads as false and the tool keeps today's behaviour. An empty `elicitation`
 * capability means form mode.
 */
export function canConfirm(sdk: ServerContext): boolean {
  const envelope = sdk.mcpReq.envelope as Record<string, ClientCapabilities | undefined> | undefined;
  const elicitation = envelope?.[CLIENT_CAPABILITIES_META_KEY]?.elicitation;
  if (!elicitation) return false;
  return elicitation.form !== undefined || Object.keys(elicitation).length === 0;
}

/** What a write call acted on, for the write log: the item it created, else the item or project it was given. */
function auditTarget(input: unknown, result: unknown): string | null {
  const pick = (o: unknown, key: string) =>
    o && typeof o === "object" && typeof (o as Record<string, unknown>)[key] === "string" ? ((o as Record<string, string>)[key] ?? null) : null;
  // Leave tools act on a date (and maybe a person), not an item or project.
  return pick(result, "created") ?? pick(input, "item") ?? pick(input, "project") ?? pick(input, "date");
}

/**
 * Records one write call in `mcp_write_log` (`ISSUES.md` M3). A failure here is logged and never
 * fails the tool: the change itself has already happened or been refused.
 */
async function recordWrite(ctx: McpContext, tool: string, input: unknown, result: unknown, code: string | null): Promise<void> {
  try {
    await ctx.db.insert(mcpWriteLog).values({
      orgId: ctx.actor.orgId,
      userId: ctx.actor.userId,
      tokenKey: ctx.tokenKey,
      tokenLabel: ctx.tokenLabel,
      tool,
      target: auditTarget(input, result),
      ok: code === null,
      code,
    });
  } catch (error) {
    logError("mcp write log", error, { tool, userId: ctx.actor.userId });
  }
}

/**
 * The MCP twin of `defineAction`: runs one tool call with the server clock, maps an `AppError` to a
 * tool error with its code and message, and an unexpected error to a logged "INTERNAL" one. Every call
 * is logged with the tool, user, token, duration and outcome (no inputs, which may hold notes). With
 * `audit`, a write tool's call is also recorded in `mcp_write_log`, whether it worked or not.
 */
export async function runTool(
  ctx: McpContext,
  tool: string,
  fn: () => Promise<unknown>,
  audit?: { input: unknown },
): Promise<CallToolResult | InputRequiredResult> {
  const started = Date.now();
  const base = { tool, userId: ctx.actor.userId, tokenKey: ctx.tokenKey };
  try {
    const data = await fn();
    // Asking the person first (M4): nothing has happened yet, so nothing goes to the write log.
    if (isInputRequiredResult(data)) {
      logInfo("mcp tool call", { ...base, ok: true, inputRequired: true, ms: Date.now() - started });
      return data;
    }
    logInfo("mcp tool call", { ...base, ok: true, ms: Date.now() - started });
    if (audit) await recordWrite(ctx, tool, audit.input, data, null);
    return toolOk(data);
  } catch (error) {
    if (error instanceof NotConfirmed) {
      logInfo("mcp tool call", { ...base, ok: false, code: "NOT_CONFIRMED", ms: Date.now() - started });
      if (audit) await recordWrite(ctx, tool, audit.input, null, "NOT_CONFIRMED");
      return toolError("NOT_CONFIRMED", error.message);
    }
    if (error instanceof AppError) {
      logInfo("mcp tool call", { ...base, ok: false, code: error.code, ms: Date.now() - started });
      if (audit) await recordWrite(ctx, tool, audit.input, null, error.code);
      return toolError(error.code, error.message, error.fieldErrors);
    }
    const requestId = randomUUID();
    logError(requestId, error, { ...base, ms: Date.now() - started });
    if (audit) await recordWrite(ctx, tool, audit.input, null, "INTERNAL");
    return toolError("INTERNAL", `Something went wrong (ref ${requestId})`);
  }
}

type ToolConfig<S extends z.ZodObject> = {
  title: string;
  description: string;
  inputSchema: S;
  annotations?: ToolAnnotations;
};

/**
 * Registers a tool whose handler gets the parsed input, `now` and the SDK's request context (for a
 * confirmation: `canConfirm`, `sdk.mcpReq.inputResponses`), and runs through `runTool`. A handler may
 * return `inputRequired(...)` to ask the person first. A tool not annotated `readOnlyHint: true` is a
 * write tool, and its calls go to the write log.
 */
export function defineTool<S extends z.ZodObject>(
  server: McpServer,
  ctx: McpContext,
  name: string,
  config: ToolConfig<S>,
  handler: (input: z.infer<S>, now: Date, sdk: ServerContext) => Promise<unknown>,
): void {
  // `registerTool`'s overloads resolve only for a concrete schema type, not a generic `S`, so it is
  // called through this plain signature. The SDK parses the input with `config.inputSchema` before
  // calling back, so `input` is `z.infer<S>`; each tool's handler stays typed by its own schema.
  const register = server.registerTool.bind(server) as unknown as (
    name: string,
    config: ToolConfig<S>,
    cb: (input: z.infer<S>, sdk: ServerContext) => Promise<CallToolResult | InputRequiredResult>,
  ) => void;
  const audited = config.annotations?.readOnlyHint !== true;
  register(name, config, (input, sdk) => runTool(ctx, name, () => handler(input, new Date(), sdk), audited ? { input } : undefined));
}
