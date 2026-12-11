import { eq } from "drizzle-orm";
import { afterAll, afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "@/server/db";
import { dayPlans, mcpWriteLog } from "@/server/db/schema";
import { resetDb } from "../helpers/db";
import { call, clients, connect, connectModern, setupWebTeam as setup, tokenFor } from "../helpers/mcp";

// ISSUES.md M4 (owner's call, 2026-12-11): a client that can show a confirmation form gets one before
// submit_eod saves anything; any other client keeps today's behaviour.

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

/** Asha plans WEB-1 and submits the plan through MCP; returns the plan id. */
async function plannedDay(token: string) {
  const client = await connect(token);
  await call(client, "add_plan_entry", { item: "WEB-1" });
  const plan = await call(client, "submit_plan", { project: "WEB" });
  return plan.data.dayPlanId as string;
}

async function eodSent(dayPlanId: string) {
  const [row] = await db.select({ at: dayPlans.eodSubmittedAt }).from(dayPlans).where(eq(dayPlans.id, dayPlanId));
  return row.at !== null;
}

const rows = [{ entry: "WEB-1", status: "partial", note: "Half the form is done, the rest needs the new API" }];

describe("submit_eod confirmation (M4)", () => {
  test("a client with confirmation forms shows the rows; accepting saves the EOD", async () => {
    const { asha } = await setup();
    const token = await tokenFor(asha.id);
    const dayPlanId = await plannedDay(token);

    const { client, seen } = await connectModern(token, { answer: () => ({ action: "accept", content: { confirm: true } }) });
    const result = await call(client, "submit_eod", { dayPlanId, rows });

    expect(result.isError).toBe(false);
    expect(result.data).toMatchObject({ eodSubmitted: true });
    expect(seen).toHaveLength(1);
    expect(seen[0]).toMatch(/^Submit your EOD for WEB on \w{3}, \d+ \w{3} \d{4}\? It's final\./);
    expect(seen[0]).toContain('- WEB-1 Fix the login page: partial · "Half the form is done, the rest needs the new API"');
    expect(await eodSent(dayPlanId)).toBe(true);
  });

  test("declining saves nothing and says so; the write log records NOT_CONFIRMED", async () => {
    const { asha } = await setup();
    const token = await tokenFor(asha.id);
    const dayPlanId = await plannedDay(token);

    const { client } = await connectModern(token, { answer: () => ({ action: "decline" }) });
    const result = await call(client, "submit_eod", { dayPlanId, rows });

    expect(result.text).toBe("NOT_CONFIRMED: The person declined. Nothing was saved: ask them what to change.");
    expect(await eodSent(dayPlanId)).toBe(false);
    const log = await db.select().from(mcpWriteLog).where(eq(mcpWriteLog.tool, "submit_eod"));
    expect(log.map((r) => r.code)).toEqual(["NOT_CONFIRMED"]);
  });

  test("accepting with the box unticked counts as declining; dismissing says it was dismissed", async () => {
    const { asha } = await setup();
    const token = await tokenFor(asha.id);
    const dayPlanId = await plannedDay(token);

    const unticked = await connectModern(token, { answer: () => ({ action: "accept", content: { confirm: false } }) });
    expect((await call(unticked.client, "submit_eod", { dayPlanId, rows })).text).toMatch(/^NOT_CONFIRMED: The person declined/);
    const dismissed = await connectModern(token, { answer: () => ({ action: "cancel" }) });
    expect((await call(dismissed.client, "submit_eod", { dayPlanId, rows })).text).toBe(
      "NOT_CONFIRMED: The confirmation was dismissed. Nothing was saved.",
    );
    expect(await eodSent(dayPlanId)).toBe(false);
  });

  test("an EOD that would be refused is refused before anyone is asked", async () => {
    const { asha } = await setup();
    const token = await tokenFor(asha.id);
    const dayPlanId = await plannedDay(token);

    const { client, seen } = await connectModern(token, { answer: () => ({ action: "accept", content: { confirm: true } }) });
    const result = await call(client, "submit_eod", { dayPlanId, rows: [{ entry: "WEB-1", status: "partial" }] });
    expect(result.text).toMatch(/^VALIDATION:/);
    expect(seen).toEqual([]);
  });

  test("a 2026 client without confirmation forms, and a 2025 client, submit as before", async () => {
    const { asha, ravi } = await setup();
    const ashaToken = await tokenFor(asha.id);
    const ashaPlan = await plannedDay(ashaToken);
    const { client } = await connectModern(ashaToken);
    expect((await call(client, "submit_eod", { dayPlanId: ashaPlan, rows })).data).toMatchObject({ eodSubmitted: true });

    const raviToken = await tokenFor(ravi.id);
    const raviClient = await connect(raviToken);
    await call(raviClient, "add_plan_entry", { item: "WEB-2" });
    const raviPlan = (await call(raviClient, "submit_plan", { project: "WEB" })).data.dayPlanId;
    const legacy = await call(raviClient, "submit_eod", { dayPlanId: raviPlan, rows: [{ entry: "WEB-2", status: "done" }] });
    expect(legacy.data).toMatchObject({ eodSubmitted: true });
  });
});
