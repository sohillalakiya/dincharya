import { asc, eq } from "drizzle-orm";
import { afterAll, afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "@/server/db";
import { leaves, planEntries, workItemNotes, workItems } from "@/server/db/schema";
import { resetDb } from "../helpers/db";
import { call, clients, connect, setupWebTeam as setup, tokenFor } from "../helpers/mcp";

// The member-level tools added for ISSUES.md M5 (2026-12-11): each calls the app's own service, so
// these check the wiring, one success and one refusal each; the services' own tests cover the rules.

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

const newItem = { project: "WEB", type: "task", title: "Write the release notes", description: "Notes for 1.2", estimateDays: 1, tags: ["docs"] };

async function itemByNumber(number: number) {
  const [row] = await db.select().from(workItems).where(eq(workItems.number, number));
  return row;
}

describe("reorder_plan", () => {
  test("puts today's plan in the given order; a list missing an item is refused", async () => {
    const { asha } = await setup();
    const client = await connect(await tokenFor(asha.id));
    await call(client, "add_plan_entry", { item: "WEB-1" });
    await call(client, "create_and_plan_work_item", newItem); // WEB-3

    const short = await call(client, "reorder_plan", { project: "WEB", items: ["WEB-3"] });
    expect(short.text).toMatch(/^VALIDATION: List every planned item once\. Today's plan has: WEB-1, WEB-3/);
    expect((await call(client, "reorder_plan", { project: "WEB", items: ["WEB-1", "WEB-9"] })).text).toContain("Not in today's WEB plan: WEB-9");

    const ok = await call(client, "reorder_plan", { project: "WEB", items: ["web-team/WEB-3", "WEB-1"] });
    expect(ok.data).toEqual({ project: "web-team/WEB", order: ["WEB-3", "WEB-1"] });
    const order = await db
      .select({ number: workItems.number })
      .from(planEntries)
      .innerJoin(workItems, eq(planEntries.workItemId, workItems.id))
      .orderBy(asc(planEntries.position));
    expect(order.map((r) => r.number)).toEqual([3, 1]);
  });
});

describe("change_status and change_assignee", () => {
  test("a member starts and finishes their own item; a teammate's is refused", async () => {
    const { asha } = await setup();
    const client = await connect(await tokenFor(asha.id));
    expect((await call(client, "change_status", { item: "WEB-1", to: "in_progress" })).data).toEqual({ item: "WEB-1", status: "in_progress" });
    expect((await call(client, "change_status", { item: "WEB-1", to: "done" })).data).toEqual({ item: "WEB-1", status: "done" });
    expect((await call(client, "change_status", { item: "WEB-2", to: "done" })).isError).toBe(true);
    expect((await itemByNumber(2)).status).toBe("open");
  });

  test("a member hands their item to a teammate by name, and can unassign it; a teammate's item is refused", async () => {
    const { asha, ravi } = await setup();
    const client = await connect(await tokenFor(asha.id));
    expect((await call(client, "change_assignee", { item: "WEB-1", assignee: "Ravi" })).data).toEqual({ item: "WEB-1", assignee: "Ravi" });
    expect((await itemByNumber(1)).assigneeId).toBe(ravi.id);
    // Asha reported it, so she may still change it: back to nobody.
    expect((await call(client, "change_assignee", { item: "WEB-1", assignee: null })).data).toEqual({ item: "WEB-1", assignee: null });
    expect((await itemByNumber(1)).assigneeId).toBeNull();

    expect((await call(client, "change_assignee", { item: "WEB-2", assignee: "me" })).isError).toBe(true);
    expect((await itemByNumber(2)).assigneeId).toBe(ravi.id);
  });
});

describe("edit_work_item and re_estimate", () => {
  test("the reporter edits the title and tags; nothing to change, or a teammate's item, is refused", async () => {
    const { asha } = await setup();
    const client = await connect(await tokenFor(asha.id));
    const edited = await call(client, "edit_work_item", { item: "WEB-1", title: "Fix the sign-in page", tags: ["frontend"] });
    expect(edited.data).toEqual({ item: "WEB-1", changed: ["title", "tags"] });
    expect((await itemByNumber(1)).title).toBe("Fix the sign-in page");

    expect((await call(client, "edit_work_item", { item: "WEB-1" })).text).toBe("VALIDATION: Give at least one field to change");
    expect((await call(client, "edit_work_item", { item: "WEB-2", title: "Mine now" })).isError).toBe(true);
  });

  test("the assignee re-estimates with a reason, kept as a note; a blank reason is refused", async () => {
    const { asha } = await setup();
    const client = await connect(await tokenFor(asha.id));
    expect((await call(client, "re_estimate", { item: "WEB-1", estimateDays: 3, reason: "   " })).isError).toBe(true);
    const ok = await call(client, "re_estimate", { item: "WEB-1", estimateDays: 3, reason: "The API needs a new endpoint" });
    expect(ok.data).toEqual({ item: "WEB-1", estimateDays: 3 });
    const notes = await db.select().from(workItemNotes).where(eq(workItemNotes.kind, "re_estimate"));
    expect(notes).toHaveLength(1);
  });
});

describe("leave tools", () => {
  test("a member records, lists and removes their own leave; someone else's is out of reach", async () => {
    const { asha } = await setup();
    const client = await connect(await tokenFor(asha.id));
    expect((await call(client, "record_leave", { date: "2027-03-01", part: "am" })).data).toEqual({ person: "Asha", date: "2027-03-01", part: "am" });
    expect((await call(client, "record_leave", { date: "2027-03-01", part: "full" })).text).toMatch(/^CONFLICT:/);
    expect((await call(client, "list_leave")).data).toEqual({ person: "Asha", leave: [{ date: "2027-03-01", part: "am" }] });

    // Ravi isn't someone Asha manages: his name doesn't resolve, so nothing about him leaks.
    expect((await call(client, "record_leave", { date: "2027-03-02", part: "full", person: "Ravi" })).text).toBe(
      'VALIDATION: No one whose leave you manage matches "Ravi"',
    );
    expect((await call(client, "list_leave", { person: "Ravi" })).isError).toBe(true);

    expect((await call(client, "remove_leave", { date: "2027-03-01" })).data).toEqual({ person: "Asha", removed: "2027-03-01" });
    expect(await db.select().from(leaves)).toHaveLength(0);
  });

  test("a lead records and removes a member's leave, past dates included; the member can't remove their past leave", async () => {
    const { asha, leo } = await setup();
    const lead = await connect(await tokenFor(leo.id));
    expect((await call(lead, "record_leave", { date: "2026-01-05", part: "full", person: "Asha" })).data).toEqual({
      person: "Asha",
      date: "2026-01-05",
      part: "full",
    });
    expect((await call(lead, "list_leave", { person: "asha", from: "2026-01-01", to: "2026-01-31" })).data.leave).toEqual([
      { date: "2026-01-05", part: "full" },
    ]);

    const member = await connect(await tokenFor(asha.id));
    expect((await call(member, "remove_leave", { date: "2026-01-05" })).text).toMatch(/^NOT_FOUND:/);
    expect((await call(lead, "remove_leave", { date: "2026-01-05", person: "Asha" })).data).toEqual({ person: "Asha", removed: "2026-01-05" });
    expect((await call(lead, "remove_leave", { date: "2026-01-05", person: "Asha" })).text).toBe("NOT_FOUND: No leave recorded for Asha on 2026-01-05");
  });
});
