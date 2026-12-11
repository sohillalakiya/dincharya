import { eq } from "drizzle-orm";
import { afterAll, afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { db } from "@/server/db";
import { notifications, workItems } from "@/server/db/schema";
import { resetDb } from "../helpers/db";
import { call, clients, connect, setupWebTeam as setup, tokenFor } from "../helpers/mcp";
import { makeMember as addMember, makeUser as addUser } from "../helpers/factories";

/** Ravindra, a second member whose name also contains "rav". */
async function setupExtraMember(orgId: string, projectId: string) {
  const ravindra = await addUser(db, { orgId, name: "Ravindra" });
  await addMember(db, { orgId, projectId, userId: ravindra.id, role: "member" });
  return ravindra;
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

const newItem = { project: "WEB", type: "task", title: "Write the release notes", description: "Notes for 1.2", estimateDays: 1, tags: ["docs"] };

describe("/api/mcp write tools", () => {
  test("the write tools are listed; submit_eod, remove_plan_entry and remove_leave are marked destructive", async () => {
    const { asha } = await setup();
    const { tools } = await (await connect(await tokenFor(asha.id))).listTools();
    const writes = tools.filter((t) => t.annotations?.readOnlyHint === false);
    expect(writes.map((t) => t.name).sort()).toEqual(
      [
        "add_plan_entry",
        "add_work_item_note",
        "change_assignee",
        "change_status",
        "create_and_plan_work_item",
        "create_work_item",
        "edit_work_item",
        "mark_no_work",
        "raise_blocker",
        "re_estimate",
        "record_leave",
        "remove_leave",
        "remove_plan_entry",
        "reorder_plan",
        "resolve_blocker",
        "set_goal_done",
        "set_today_note",
        "submit_eod",
        "submit_plan",
        "undo_no_work",
      ].sort(),
    );
    const destructive = writes.filter((t) => t.annotations?.destructiveHint === true).map((t) => t.name);
    expect(destructive.sort()).toEqual(["remove_leave", "remove_plan_entry", "submit_eod"]);
  });

  test("a whole day: plan, note, submit, blocker, lead resolves it, EOD closes the item", async () => {
    const { asha, leo } = await setup();
    const client = await connect(await tokenFor(asha.id));

    const created = await call(client, "create_and_plan_work_item", newItem);
    expect(created.text).not.toMatch(/^[A-Z_]+:/);
    expect(created.isError).toBe(false);
    const ref = created.data.created as string;

    await call(client, "add_plan_entry", { item: "WEB-1", todayNote: "Start on the form" });
    expect((await call(client, "set_today_note", { item: ref, note: "Draft it" })).data).toMatchObject({ todayNote: "Draft it" });
    expect((await call(client, "set_today_note", { item: "WEB-1", note: "  " })).data).toMatchObject({ todayNote: null });
    expect((await call(client, "set_goal_done", { item: ref, done: true })).data).toMatchObject({ goalDone: true });

    let today = (await call(client, "get_today")).data.workspaces[0].projects[0];
    expect(today.plan).toBe("draft");
    expect(today.entries.map((e: { item: string }) => e.item).sort()).toEqual(["WEB-1", ref].sort());

    expect((await call(client, "submit_plan", { project: "WEB" })).data).toMatchObject({ project: "web-team/WEB" });

    const raised = await call(client, "raise_blocker", { item: "WEB-1", description: "Waiting for the API key" });
    expect(raised.isError).toBe(false);
    const leoNotes = await db.select().from(notifications).where(eq(notifications.recipientId, leo.id));
    expect(leoNotes.some((n) => n.type === "blocker_raised")).toBe(true);

    const leoClient = await connect(await tokenFor(leo.id));
    const board = (await call(leoClient, "get_board_day", { project: "WEB" })).data;
    expect(board.openBlockers[0]).toMatchObject({ blockerId: raised.data.blockerId, item: "WEB-1" });
    expect((await call(leoClient, "resolve_blocker", { blockerId: raised.data.blockerId })).data).toMatchObject({ resolved: true });

    expect((await call(client, "add_work_item_note", { item: "WEB-1", kind: "progress", body: "Form is half done" })).isError).toBe(false);

    today = (await call(client, "get_today")).data.workspaces[0].projects[0];
    const eod = await call(client, "submit_eod", {
      dayPlanId: today.dayPlanId,
      rows: [
        { entry: ref, status: "done" },
        { entry: "web-team/WEB-1", status: "partial", note: "Half the form" },
      ],
    });
    expect(eod.isError).toBe(false);
    expect(eod.data).toMatchObject({ eodSubmitted: true });

    expect((await call(client, "get_work_item", { item: ref })).data.status).toBe("done");
    expect((await call(client, "get_work_item", { item: "WEB-1" })).data.status).toBe("in_progress");
    expect((await call(client, "get_today")).data.workspaces[0].projects[0].plan).toBe("eod_submitted");

    const again = await call(client, "submit_eod", { dayPlanId: today.dayPlanId, rows: [{ entry: ref, status: "done" }] });
    expect(again.isError).toBe(true);
    expect(again.text).toContain("This EOD is already submitted");
  });

  test("the app's rules come back as tool errors", async () => {
    const { asha } = await setup();
    const client = await connect(await tokenFor(asha.id));

    // Asha sees Ravi's item (F2), but can't plan it.
    expect((await call(client, "add_plan_entry", { item: "WEB-2" })).text).toContain("This item is assigned to someone else");
    // Not planned today.
    expect((await call(client, "remove_plan_entry", { item: "WEB-1" })).text).toContain("WEB-1 is not in today's plan");
    // An empty plan can't be submitted.
    expect((await call(client, "submit_plan", { project: "WEB" })).text).toContain("Pick at least one work item");

    await call(client, "add_plan_entry", { item: "WEB-1" });
    await call(client, "submit_plan", { project: "WEB" });
    const today = (await call(client, "get_today")).data.workspaces[0].projects[0];
    const partial = await call(client, "submit_eod", { dayPlanId: today.dayPlanId, rows: [{ entry: "WEB-1", status: "partial" }] });
    expect(partial.isError).toBe(true);
    expect(partial.text).toContain("A note is required");
    expect((await call(client, "get_work_item", { item: "WEB-1" })).data.status).toBe("in_progress");
  });

  test("another person's day plan is NOT_FOUND to submit_eod", async () => {
    const { asha, ravi } = await setup();
    const ravisClient = await connect(await tokenFor(ravi.id));
    await call(ravisClient, "add_plan_entry", { item: "WEB-2" });
    await call(ravisClient, "submit_plan", { project: "WEB" });
    const ravisPlan = (await call(ravisClient, "get_today")).data.workspaces[0].projects[0].dayPlanId;

    const ashasClient = await connect(await tokenFor(asha.id));
    const result = await call(ashasClient, "submit_eod", { dayPlanId: ravisPlan, rows: [{ entry: "WEB-2", status: "done" }] });
    expect(result.text).toContain("NOT_FOUND");
    const [item] = await db.select().from(workItems).where(eq(workItems.number, 2));
    expect(item.status).not.toBe("done");
  });

  test("create_work_item needs a tag, and is visible to the project at once", async () => {
    const { asha, leo } = await setup();
    const client = await connect(await tokenFor(asha.id));

    const untagged = await call(client, "create_work_item", { ...newItem, tags: [" "] });
    expect(untagged.isError).toBe(true);
    expect(untagged.text).toMatch(/at least one tag/i);

    const created = await call(client, "create_work_item", { ...newItem, assignToMe: true });
    const leoSees = await call(await connect(await tokenFor(leo.id)), "get_work_item", { item: created.data.created });
    expect(leoSees.data).toMatchObject({ assignee: "Asha", tags: ["docs"], notSubmitted: false });
  });

  test("create_work_item takes an assignee by name or email, and refuses an unknown or ambiguous one (F1)", async () => {
    const { org, project, ravi, leo } = await setup();
    const client = await connect(await tokenFor((await setupExtraMember(org.id, project.id)).id));

    const byName = await call(client, "create_work_item", { ...newItem, assignee: "ravi" });
    const leoSees = await call(await connect(await tokenFor(leo.id)), "get_work_item", { item: byName.data.created });
    expect(leoSees.data).toMatchObject({ assignee: "Ravi" });

    const byEmail = await call(client, "create_work_item", { ...newItem, assignee: ravi.email.toUpperCase() });
    expect(byEmail.isError).toBeFalsy();

    expect((await call(client, "create_work_item", { ...newItem, assignee: "nobody" })).text).toContain('No active member of WEB matches "nobody"');
    // "Ravi" and "Ravindra" both contain "rav".
    expect((await call(client, "create_work_item", { ...newItem, assignee: "rav" })).text).toContain("matches more than one member");
  });

  test("mark_no_work closes the day until undo_no_work reopens it", async () => {
    const { asha } = await setup();
    const client = await connect(await tokenFor(asha.id));
    expect((await call(client, "mark_no_work", { project: "WEB" })).data).toMatchObject({ noWork: true });
    expect((await call(client, "get_today")).data.workspaces[0].projects[0].plan).toBe("no_work");
    expect((await call(client, "add_plan_entry", { item: "WEB-1" })).text).toContain("The plan is closed");

    expect((await call(client, "undo_no_work", { project: "WEB" })).data).toMatchObject({ noWork: false });
    expect((await call(client, "add_plan_entry", { item: "WEB-1" })).isError).toBe(false);
    expect((await call(client, "get_today")).data.workspaces[0].projects[0].plan).toBe("draft");
  });
});
