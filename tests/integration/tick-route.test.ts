import { afterAll, beforeEach, describe, expect, test, vi } from "vitest";
import { GET, POST } from "@/app/api/cron/tick/route";
import { db } from "@/server/db";
import { resetDb } from "../helpers/db";
import { makeOrg, makeWorkspace } from "../helpers/factories";

// `connection()` needs a Next request scope; outside one (here) it is a no-op.
vi.mock("next/server", async (importOriginal) => ({ ...(await importOriginal<typeof import("next/server")>()), connection: async () => {} }));

function tickRequest(authorization?: string) {
  return new Request("http://localhost/api/cron/tick", {
    method: "POST",
    headers: authorization ? { authorization } : {},
  });
}

beforeEach(async () => {
  await resetDb();
  vi.spyOn(console, "log").mockImplementation(() => {});
});

afterAll(async () => {
  vi.restoreAllMocks();
  await db.$client.end();
});

describe("POST /api/cron/tick", () => {
  test("without the header it returns 401", async () => {
    const res = await POST(tickRequest());
    expect(res.status).toBe(401);
  });

  test("with a wrong bearer secret it returns 401", async () => {
    const res = await POST(tickRequest("Bearer not-the-secret"));
    expect(res.status).toBe(401);
  });

  test("with the right bearer secret it returns 200 and the JSON summary", async () => {
    const org = await makeOrg(db);
    await makeWorkspace(db, { orgId: org.id, slug: "web-team" });

    const before = Date.now();
    const res = await POST(tickRequest(`Bearer ${process.env.CRON_SECRET}`));

    expect(res.status).toBe(200);
    const body = (await res.json()) as { ranAt: string; workspaces: Array<{ slug: string }> };
    expect(new Date(body.ranAt).getTime()).toBeGreaterThanOrEqual(before - 1000);
    expect(body.workspaces.map((w) => w.slug)).toEqual(["web-team"]);
  });

  test("a workspace that fails makes the tick answer 500, with every workspace's result (B4)", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const org = await makeOrg(db);
    await makeWorkspace(db, { orgId: org.id, slug: "web-team" });
    await makeWorkspace(db, { orgId: org.id, slug: "broken", timezone: "Not/AZone" });

    const res = await POST(tickRequest(`Bearer ${process.env.CRON_SECRET}`));

    expect(res.status).toBe(500);
    const body = (await res.json()) as { workspaces: Array<{ slug: string; error?: string }> };
    expect(body.workspaces.find((w) => w.slug === "web-team")?.error).toBeUndefined();
    expect(body.workspaces.find((w) => w.slug === "broken")?.error).toBeTruthy();
  });
});

describe("GET /api/cron/tick (Vercel Cron, ISSUES.md B8)", () => {
  const get = (authorization?: string) =>
    GET(new Request("http://localhost/api/cron/tick", { headers: authorization ? { authorization } : {} }));

  test("checks the same secret as POST", async () => {
    expect((await get()).status).toBe(401);
    expect((await get("Bearer not-the-secret")).status).toBe(401);
  });

  test("with the right secret it runs the checks", async () => {
    const org = await makeOrg(db);
    await makeWorkspace(db, { orgId: org.id, slug: "web-team" });
    const res = await get(`Bearer ${process.env.CRON_SECRET}`);
    expect(res.status).toBe(200);
    expect(((await res.json()) as { workspaces: Array<{ slug: string }> }).workspaces.map((w) => w.slug)).toEqual(["web-team"]);
  });
});
