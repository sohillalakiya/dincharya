import { Client, type FetchLike, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { DELETE, GET, POST } from "@/app/api/mcp/route";
import { db } from "@/server/db";
import { createApiToken } from "@/server/services/api-tokens";
import { actorFor } from "./actors";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "./factories";

// Helpers for the MCP route tests: the official MCP client, talking to the route handlers directly.

export const MCP_URL = "http://localhost/api/mcp";

/** Sends the client's HTTP requests straight to the route handlers, as Next.js would. */
export const viaRoute: FetchLike = async (input, init) => {
  const request = new Request(input, init);
  if (request.method === "POST") return POST(request);
  if (request.method === "GET") return GET(request);
  return DELETE(request);
};

export const clients: Client[] = [];

export async function connect(token: string): Promise<Client> {
  const client = new Client({ name: "dinacharya-test", version: "1.0.0" });
  const transport = new StreamableHTTPClientTransport(new URL(MCP_URL), {
    fetch: viaRoute,
    requestInit: { headers: { Authorization: `Bearer ${token}` } },
  });
  await client.connect(transport);
  clients.push(client);
  return client;
}

/**
 * A client on the 2026-07-28 revision (pinned) that may declare the elicitation capability and answer
 * the server's confirmation forms with `answer`, recording each form's message in `seen` (M4).
 */
export async function connectModern(
  token: string,
  opts: { answer?: (message: string) => { action: "accept" | "decline" | "cancel"; content?: Record<string, string | number | boolean | string[]> } } = {},
): Promise<{ client: Client; seen: string[] }> {
  const seen: string[] = [];
  const client = new Client(
    { name: "dinacharya-test-modern", version: "1.0.0" },
    { capabilities: opts.answer ? { elicitation: { form: {} } } : {}, versionNegotiation: { mode: { pin: "2026-07-28" } } },
  );
  if (opts.answer) {
    const answer = opts.answer;
    client.setRequestHandler("elicitation/create", async (request) => {
      const message = (request.params as { message: string }).message;
      seen.push(message);
      return answer(message);
    });
  }
  const transport = new StreamableHTTPClientTransport(new URL(MCP_URL), {
    fetch: viaRoute,
    requestInit: { headers: { Authorization: `Bearer ${token}` } },
  });
  await client.connect(transport);
  clients.push(client);
  return { client, seen };
}

export async function call(client: Client, name: string, args: Record<string, unknown> = {}) {
  const result = await client.callTool({ name, arguments: args });
  const text = (result.content as { type: string; text: string }[])[0]?.text ?? "";
  return { isError: result.isError === true, text, data: result.isError ? null : JSON.parse(text) };
}

export async function tokenFor(userId: string) {
  return (await createApiToken(db, await actorFor(db, userId), { name: "test", expiresInDays: 30, now: new Date() })).token;
}

/** Web Team / WEB with Asha (member), Leo (lead) and Ravi (member); WEB-1 is Asha's, WEB-2 is Ravi's own, so new items start at WEB-3. */
export async function setupWebTeam() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team", name: "Web Team" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB", name: "Website", nextItemNumber: 3 });
  const asha = await makeUser(db, { orgId: org.id, name: "Asha" });
  const leo = await makeUser(db, { orgId: org.id, name: "Leo" });
  const ravi = await makeUser(db, { orgId: org.id, name: "Ravi" });
  for (const [u, role] of [[asha, "member"], [leo, "lead"], [ravi, "member"]] as const) {
    await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: u.id, role: "member" });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: u.id, role });
  }
  const ashaItem = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: asha.id, assigneeId: asha.id, number: 1, title: "Fix the login page" });
  const raviItem = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: ravi.id, assigneeId: ravi.id, number: 2, title: "Ravi's private work" });
  return { org, ws, project, asha, leo, ravi, ashaItem, raviItem };
}

