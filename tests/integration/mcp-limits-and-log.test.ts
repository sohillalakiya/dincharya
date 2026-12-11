import { eq } from "drizzle-orm";
import { afterAll, afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { POST } from "@/app/api/mcp/route";
import { submitPlanActionSchema } from "@/lib/validation/day-plans";
import { submitEodActionSchema } from "@/lib/validation/eod";
import { resolveTokenActor } from "@/server/api-token-auth";
import { getBoardDay } from "@/server/board/day";
import { db } from "@/server/db";
import { dayPlans, mcpRateLimits, mcpWriteLog } from "@/server/db/schema";
import { MCP_CALLS_PER_MINUTE, pruneMcpRateLimits, takeMcpCall } from "@/server/mcp/rate-limit";
import { addEntry, submitPlan } from "@/server/services/day-plans";
import { listMyMcpActivity, pruneMcpWriteLog } from "@/server/services/mcp-activity";
import { localDate } from "@/server/time";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { call, clients, connect, MCP_URL, setupWebTeam as setup, tokenFor } from "../helpers/mcp";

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

const MINUTE = Date.UTC(2026, 11, 11, 9, 30, 0);

describe("rate limit (ISSUES.md M1)", () => {
  test(`${MCP_CALLS_PER_MINUTE} calls a minute pass; the next one waits for the next minute`, async () => {
    for (let i = 0; i < MCP_CALLS_PER_MINUTE; i++) {
      expect(await takeMcpCall(db, "api:a", new Date(MINUTE + 1000))).toEqual({ ok: true });
    }
    expect(await takeMcpCall(db, "api:a", new Date(MINUTE + 45_500))).toEqual({ ok: false, retryAfter: 15 });
    // Another token has its own count, and the next minute starts afresh.
    expect(await takeMcpCall(db, "api:b", new Date(MINUTE + 46_000))).toEqual({ ok: true });
    expect(await takeMcpCall(db, "api:a", new Date(MINUTE + 60_000))).toEqual({ ok: true });
  });

  test("over the limit, the route answers 429 with Retry-After and never runs the call", async () => {
    const { asha } = await setup();
    const token = await tokenFor(asha.id);
    const auth = await resolveTokenActor(db, `Bearer ${token}`, new Date());
    // Fill this minute and the next, so the request can't slip into a fresh window.
    const now = Date.now();
    for (const t of [now, now + 60_000]) {
      const windowStart = new Date(Math.floor(t / 60_000) * 60_000);
      await db.insert(mcpRateLimits).values({ tokenKey: auth!.tokenKey, windowStart, count: MCP_CALLS_PER_MINUTE });
    }

    const res = await POST(
      new Request(MCP_URL, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: `Bearer ${token}` },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
      }),
    );
    expect(res.status).toBe(429);
    expect(Number(res.headers.get("retry-after"))).toBeGreaterThanOrEqual(1);
    expect(await res.json()).toMatchObject({ code: "RATE_LIMITED" });
  });

  test("the tick's prune removes windows older than an hour", async () => {
    await db.insert(mcpRateLimits).values([
      { tokenKey: "api:a", windowStart: new Date(MINUTE - 2 * 3_600_000), count: 3 },
      { tokenKey: "api:a", windowStart: new Date(MINUTE - 60_000), count: 3 },
    ]);
    expect(await pruneMcpRateLimits(db, new Date(MINUTE))).toBe(1);
    expect(await db.select().from(mcpRateLimits)).toHaveLength(1);
  });
});

describe("write log (ISSUES.md M3)", () => {
  test("a write call is recorded with its target and token; a refused one with its code; reads are not", async () => {
    const { asha } = await setup();
    const client = await connect(await tokenFor(asha.id));

    await call(client, "whoami");
    expect((await call(client, "add_plan_entry", { item: "WEB-1" })).isError).toBe(false);
    // WEB-2 is Ravi's: planning it is refused.
    expect((await call(client, "add_plan_entry", { item: "WEB-2" })).isError).toBe(true);

    const activity = await listMyMcpActivity(db, await actorFor(db, asha.id));
    expect(activity.map((r) => ({ tool: r.tool, target: r.target, ok: r.ok, code: r.code, tokenLabel: r.tokenLabel }))).toEqual([
      { tool: "add_plan_entry", target: "WEB-2", ok: false, code: "VALIDATION", tokenLabel: "test" },
      { tool: "add_plan_entry", target: "WEB-1", ok: true, code: null, tokenLabel: "test" },
    ]);
  });

  test("a created item is recorded by its new number", async () => {
    const { asha } = await setup();
    const client = await connect(await tokenFor(asha.id));
    await call(client, "create_work_item", {
      project: "WEB",
      type: "task",
      title: "Write the docs",
      description: "For the new page.",
      estimateDays: 1,
      tags: ["docs"],
    });
    const [row] = await db.select().from(mcpWriteLog);
    expect(row).toMatchObject({ tool: "create_work_item", target: "WEB-3", ok: true });
  });

  test("each person sees only their own activity", async () => {
    const { asha, ravi } = await setup();
    await call(await connect(await tokenFor(asha.id)), "add_plan_entry", { item: "WEB-1" });
    expect(await listMyMcpActivity(db, await actorFor(db, ravi.id))).toEqual([]);
  });

  test("the tick's prune removes rows older than 90 days", async () => {
    const { org, asha } = await setup();
    const base = { orgId: org.id, userId: asha.id, tokenKey: "api:a", tokenLabel: "t", tool: "submit_plan", ok: true };
    await db.insert(mcpWriteLog).values([
      { ...base, createdAt: new Date(MINUTE - 91 * 86_400_000) },
      { ...base, createdAt: new Date(MINUTE - 89 * 86_400_000) },
    ]);
    expect(await pruneMcpWriteLog(db, new Date(MINUTE))).toBe(1);
  });
});

describe("via assistant on the Board (ISSUES.md M3)", () => {
  test("a plan and EOD sent through MCP are marked, and the Board says so", async () => {
    const { ws, asha, leo } = await setup();
    const client = await connect(await tokenFor(asha.id));
    await call(client, "add_plan_entry", { item: "WEB-1" });
    const plan = await call(client, "submit_plan", { project: "WEB" });
    expect(plan.isError).toBe(false);
    await call(client, "submit_eod", { dayPlanId: plan.data.dayPlanId, rows: [{ entry: "WEB-1", status: "partial", note: "Half" }] });

    const [row] = await db.select().from(dayPlans).where(eq(dayPlans.id, plan.data.dayPlanId));
    expect(row).toMatchObject({ planByAssistant: true, eodByAssistant: true });

    const now = new Date();
    const board = await getBoardDay(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", date: localDate(ws, now), now });
    expect(board.members.find((m) => m.userId === asha.id)?.assistant).toEqual({ plan: true, eod: true });
  });

  test("a plan submitted in the app is not marked, and the app's actions can't claim an assistant", async () => {
    const { project, asha } = await setup();
    const actor = await actorFor(db, asha.id);
    const now = new Date();
    await addEntry(db, actor, { projectId: project.id, workItemId: (await db.query.workItems.findFirst())!.id, now });
    const plan = await submitPlan(db, actor, { projectId: project.id, now });
    expect(plan.planByAssistant).toBe(false);

    expect(submitPlanActionSchema.parse({ projectId: project.id, viaAssistant: true })).not.toHaveProperty("viaAssistant");
    expect(submitEodActionSchema.parse({ dayPlanId: "x", rows: [{ entryId: "e", status: "done" }], viaAssistant: true })).not.toHaveProperty(
      "viaAssistant",
    );
  });
});
