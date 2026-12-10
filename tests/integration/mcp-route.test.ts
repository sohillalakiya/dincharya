import { Client, type FetchLike, StreamableHTTPClientTransport } from "@modelcontextprotocol/client";
import { afterAll, afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { DELETE, GET, POST } from "@/app/api/mcp/route";
import { db } from "@/server/db";
import { createApiToken, revokeApiToken } from "@/server/services/api-tokens";
import { addEntry } from "@/server/services/day-plans";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

const MCP_URL = "http://localhost/api/mcp";

/** Sends the client's HTTP requests straight to the route handlers, as Next.js would. */
const viaRoute: FetchLike = async (input, init) => {
  const request = new Request(input, init);
  if (request.method === "POST") return POST(request);
  if (request.method === "GET") return GET(request);
  return DELETE(request);
};

const clients: Client[] = [];

async function connect(token: string): Promise<Client> {
  const client = new Client({ name: "dinacharya-test", version: "1.0.0" });
  const transport = new StreamableHTTPClientTransport(new URL(MCP_URL), {
    fetch: viaRoute,
    requestInit: { headers: { Authorization: `Bearer ${token}` } },
  });
  await client.connect(transport);
  clients.push(client);
  return client;
}

async function call(client: Client, name: string, args: Record<string, unknown> = {}) {
  const result = await client.callTool({ name, arguments: args });
  const text = (result.content as { type: string; text: string }[])[0]?.text ?? "";
  return { isError: result.isError === true, text, data: result.isError ? null : JSON.parse(text) };
}

async function tokenFor(userId: string) {
  return (await createApiToken(db, await actorFor(db, userId), { name: "test", expiresInDays: 30, now: new Date() })).token;
}

/** Web Team / WEB with Asha (member), Leo (lead) and Ravi (member); WEB-1 is Asha's, WEB-2 is Ravi's own. */
async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team", name: "Web Team" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB", name: "Website" });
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

beforeEach(async () => {
  await resetDb();
  vi.spyOn(console, "log").mockImplementation(() => {});
});

afterEach(async () => {
  await Promise.all(clients.splice(0).map((c) => c.close()));
});

afterAll(async () => {
  vi.restoreAllMocks();
  await db.$client.end();
});

describe("/api/mcp authentication", () => {
  test.each([undefined, "Bearer dct_not-a-real-token"])("%s gives 401 with a Bearer challenge", async (authorization) => {
    const res = await POST(
      new Request(MCP_URL, {
        method: "POST",
        headers: { "content-type": "application/json", ...(authorization ? { authorization } : {}) },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
      }),
    );
    expect(res.status).toBe(401);
    expect(res.headers.get("www-authenticate")).toContain("Bearer");
  });

  test("a revoked token stops working at once", async () => {
    const { asha } = await setup();
    const actor = await actorFor(db, asha.id);
    const { id, token } = await createApiToken(db, actor, { name: "t", expiresInDays: 30, now: new Date() });
    await connect(token);
    await revokeApiToken(db, actor, { id, now: new Date() });
    await expect(connect(token)).rejects.toThrow();
  });

  test("a 2025-era client (initialize handshake) is served too", async () => {
    const { asha } = await setup();
    const res = await POST(
      new Request(MCP_URL, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          accept: "application/json, text/event-stream",
          authorization: `Bearer ${await tokenFor(asha.id)}`,
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "initialize",
          params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "legacy", version: "1" } },
        }),
      }),
    );
    expect(res.status).toBe(200);
    expect(await res.text()).toContain("dinacharya");
  });
});

describe("/api/mcp read tools", () => {
  test("lists the read tools, all marked read-only, and sends the instructions", async () => {
    const { asha } = await setup();
    const client = await connect(await tokenFor(asha.id));
    const { tools } = await client.listTools();
    expect(tools.map((t) => t.name).sort()).toEqual(
      ["get_board_day", "get_today", "get_work_item", "list_work_items", "search_plannable_items", "whoami"].sort(),
    );
    expect(tools.every((t) => t.annotations?.readOnlyHint === true)).toBe(true);
    expect(client.getInstructions()).toContain("Dinacharya");
  });

  test("whoami gives the person, their workspaces and projects with roles", async () => {
    const { leo } = await setup();
    const { data } = await call(await connect(await tokenFor(leo.id)), "whoami");
    expect(data).toMatchObject({
      name: "Leo",
      isSuperAdmin: false,
      workspaces: [{ workspace: "web-team", role: "member", projects: [{ project: "web-team/WEB", key: "WEB", role: "lead" }] }],
    });
  });

  test("get_today shows today's draft plan with its entry as WEB-1", async () => {
    const { project, asha, ashaItem } = await setup();
    await addEntry(db, await actorFor(db, asha.id), { projectId: project.id, workItemId: ashaItem.id, now: new Date() });

    const { data } = await call(await connect(await tokenFor(asha.id)), "get_today");
    const web = data.workspaces[0].projects[0];
    expect(web).toMatchObject({ project: "web-team/WEB", plan: "draft", entries: [{ item: "WEB-1", title: "Fix the login page", status: "planned" }] });
  });

  test("get_work_item: a member reads their own item, but someone else's is NOT_FOUND", async () => {
    const { asha } = await setup();
    const client = await connect(await tokenFor(asha.id));

    const own = await call(client, "get_work_item", { item: "WEB-1" });
    expect(own.data).toMatchObject({ item: "WEB-1", title: "Fix the login page", assignee: "Asha" });

    const others = await call(client, "get_work_item", { item: "web-team/WEB-2" });
    expect(others.isError).toBe(true);
    expect(others.text).toContain("NOT_FOUND");
  });

  test("a malformed item reference or an unknown project is reported, not thrown", async () => {
    const { asha } = await setup();
    const client = await connect(await tokenFor(asha.id));
    expect((await call(client, "get_work_item", { item: "login page" })).text).toContain("VALIDATION");
    expect((await call(client, "list_work_items", { project: "OPS" })).text).toContain("NOT_FOUND");
  });

  test("list_work_items: a member sees only their own items; the lead sees all", async () => {
    const { asha, leo } = await setup();
    const asMember = await call(await connect(await tokenFor(asha.id)), "list_work_items", { project: "WEB" });
    expect(asMember.data.items.map((i: { item: string }) => i.item)).toEqual(["WEB-1"]);

    const asLead = await call(await connect(await tokenFor(leo.id)), "list_work_items", { project: "web" });
    expect(asLead.data.items.map((i: { item: string }) => i.item).sort()).toEqual(["WEB-1", "WEB-2"]);

    const mine = await call(await connect(await tokenFor(leo.id)), "list_work_items", { project: "WEB", assignee: "me" });
    expect(mine.data.items).toEqual([]);
  });

  test("search_plannable_items finds the member's item by a title word", async () => {
    const { asha } = await setup();
    const { data } = await call(await connect(await tokenFor(asha.id)), "search_plannable_items", { project: "WEB", query: "login" });
    expect(data.items.map((i: { item: string }) => i.item)).toEqual(["WEB-1"]);
  });

  test("get_board_day: a member gets only their own row; the lead gets everyone", async () => {
    const { asha, leo } = await setup();
    const asMember = await call(await connect(await tokenFor(asha.id)), "get_board_day", { project: "WEB" });
    expect(asMember.data.members.map((m: { name: string }) => m.name)).toEqual(["Asha"]);

    const asLead = await call(await connect(await tokenFor(leo.id)), "get_board_day", { project: "WEB" });
    expect(asLead.data.members.map((m: { name: string }) => m.name).sort()).toEqual(["Asha", "Leo", "Ravi"]);

    const filtered = await call(await connect(await tokenFor(leo.id)), "get_board_day", { project: "WEB", member: "rav" });
    expect(filtered.data.members.map((m: { name: string }) => m.name)).toEqual(["Ravi"]);
  });

  test("a project key used in two of the person's workspaces needs the workspace slug", async () => {
    const { org, asha } = await setup();
    const ops = await makeWorkspace(db, { orgId: org.id, slug: "ops-team", name: "Ops Team" });
    const opsWeb = await makeProject(db, { orgId: org.id, workspaceId: ops.id, key: "WEB", name: "Ops website" });
    await makeMember(db, { orgId: org.id, workspaceId: ops.id, userId: asha.id, role: "member" });
    await makeMember(db, { orgId: org.id, projectId: opsWeb.id, userId: asha.id, role: "member" });

    const client = await connect(await tokenFor(asha.id));
    const ambiguous = await call(client, "list_work_items", { project: "WEB" });
    expect(ambiguous.isError).toBe(true);
    expect(ambiguous.text).toContain("ops-team/WEB");
    expect(ambiguous.text).toContain("web-team/WEB");

    const chosen = await call(client, "list_work_items", { project: "ops-team/WEB" });
    expect(chosen.data).toMatchObject({ project: "ops-team/WEB", items: [] });
  });
});
