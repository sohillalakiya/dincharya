import { McpServer } from "@modelcontextprotocol/server";
import type { McpContext } from "./context";
import { registerReadTools } from "./tools/read";
import { registerWriteTools } from "./tools/write";

/** What the assistant is told about Dinacharya when it connects: the vocabulary and the daily cycle. */
export const MCP_INSTRUCTIONS = `Dinacharya (दिनचर्या, "daily routine") tracks daily work. You act as the signed-in person, with exactly their rights.

Vocabulary:
- Workspace (slug, e.g. "web-team") > project (key, e.g. "WEB") > work item (e.g. "WEB-12"; types task, bug, feature, improvement, research, support; an estimate in days).
- Each working day, per project, the person posts a morning plan (work items they will work on) before plan-due, then an EOD (end-of-day) update on each entry: done, partial or not_done. The EOD is final once submitted.
- A blocker is raised on a work item and alerts the project's leads at once.
- A day locks at the next working day's plan-due; a locked day can't be changed.

Start with whoami to learn the person's projects, then get_today for their day. Before submit_eod (final) or any change the person didn't spell out, confirm it with them. If your client can show forms, submit_eod also shows the person the rows to confirm; NOT_CONFIRMED means they declined and nothing was saved. Refer to work items as KEY-12, or workspace-slug/KEY-12 when a key is used in several of their workspaces. Dates are yyyy-MM-dd in the workspace's own calendar.`;

/** One MCP server for one request, for the person behind its token. Tools see only what that person sees in the app. */
export function createMcpServer(ctx: McpContext): McpServer {
  const server = new McpServer({ name: "dinacharya", version: "1.0.0" }, { instructions: MCP_INSTRUCTIONS });
  registerReadTools(server, ctx);
  registerWriteTools(server, ctx);
  return server;
}
