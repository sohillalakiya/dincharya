import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { getBoardDay } from "@/server/board/day";
import { workItems } from "@/server/db/schema";
import { getWorkItemDetail, listWorkItems } from "@/server/queries/work-items";
import { raiseBlocker } from "@/server/services/blockers";
import { addEntry, createAndPlanWorkItem, removeEntry, submitPlan } from "@/server/services/day-plans";
import { setItemTags } from "@/server/services/tags";
import { addNote } from "@/server/services/work-item-notes";
import { cancelWorkItem, changeAssignee, changeStatus, createWorkItem } from "@/server/services/work-items";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkspace } from "../helpers/factories";

// Wednesday 2 December 2026, 09:30 in Asia/Kolkata: before the 10:30 plan-due.
const NOW = new Date("2026-12-02T04:00:00Z");
const FIELDS = { type: "task", title: "Private draft", description: "Only Asha should see this", estimateDays: 1 } as const;

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

/** WEB with Asha (member, the creator), Ravi (member), Leo (lead), Wendy (WS admin) and Sam (Super Admin). */
async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team", timezone: "Asia/Kolkata", planDueTime: "10:30" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const asha = await makeUser(db, { orgId: org.id, name: "Asha" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: asha.id, role: "member" });
  const ravi = await makeUser(db, { orgId: org.id, name: "Ravi" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: ravi.id, role: "member" });
  const leo = await makeUser(db, { orgId: org.id, name: "Leo" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: leo.id, role: "lead" });
  const wendy = await makeUser(db, { orgId: org.id, name: "Wendy" });
  await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: wendy.id, role: "admin" });
  const sam = await makeUser(db, { orgId: org.id, name: "Sam", isSuperAdmin: true });
  const actors = {
    asha: await actorFor(db, asha.id),
    ravi: await actorFor(db, ravi.id),
    leo: await actorFor(db, leo.id),
    wendy: await actorFor(db, wendy.id),
    sam: await actorFor(db, sam.id),
  };
  return { org, ws, project, asha, ravi, leo, actors };
}

const listed = async (actor: Parameters<typeof listWorkItems>[1], projectId: string) =>
  (await listWorkItems(db, actor, projectId)).map((r) => r.title);

describe("an item created from Today is private until it is in a submitted plan", () => {
  test("only its creator sees it, tagged not submitted; a lead, a WS admin, the Super Admin and other members don't, and can't act on it", async () => {
    const { project, actors } = await setup();
    const item = await createWorkItem(db, actors.asha, { ...FIELDS, projectId: project.id, source: "today" });

    const own = await listWorkItems(db, actors.asha, project.id);
    expect(own).toHaveLength(1);
    expect(own[0]).toMatchObject({ title: FIELDS.title, notSubmitted: true });
    expect((await getWorkItemDetail(db, actors.asha, "web-team", "WEB", item.number, NOW)).notSubmitted).toBe(true);

    for (const other of [actors.ravi, actors.leo, actors.wendy, actors.sam]) {
      expect(await listed(other, project.id)).toEqual([]);
      await expect(getWorkItemDetail(db, other, "web-team", "WEB", item.number, NOW)).rejects.toMatchObject({ code: "NOT_FOUND" });
      await expect(cancelWorkItem(db, other, { id: item.id })).rejects.toMatchObject({ code: "NOT_FOUND" });
    }
  });

  test("in a draft plan it stays private; submitting the plan shares it, and removing it afterwards doesn't hide it again", async () => {
    const { project, actors } = await setup();
    const { entry } = await createAndPlanWorkItem(db, actors.asha, { ...FIELDS, projectId: project.id, now: NOW });

    expect(await listed(actors.leo, project.id)).toEqual([]);

    await submitPlan(db, actors.asha, { projectId: project.id, now: NOW });
    const shared = await listWorkItems(db, actors.leo, project.id);
    expect(shared.map((r) => r.title)).toEqual([FIELDS.title]);
    expect(shared[0]?.notSubmitted).toBe(false);

    await removeEntry(db, actors.asha, { entryId: entry.id, now: NOW });
    expect(await listed(actors.leo, project.id)).toEqual([FIELDS.title]);
  });

  test("created after the plan is submitted (\"Not now\"), it stays private until added with Add & submit", async () => {
    const { project, actors } = await setup();
    const first = await createWorkItem(db, actors.asha, { ...FIELDS, title: "Planned first", projectId: project.id, source: "today" });
    await addEntry(db, actors.asha, { projectId: project.id, workItemId: first.id, now: NOW });
    await submitPlan(db, actors.asha, { projectId: project.id, now: NOW });

    const later = await createWorkItem(db, actors.asha, { ...FIELDS, projectId: project.id, source: "today" });
    expect(await listed(actors.leo, project.id)).toEqual(["Planned first"]);

    await addEntry(db, actors.asha, { projectId: project.id, workItemId: later.id, now: NOW });
    expect(await listed(actors.leo, project.id)).toEqual(["Planned first", FIELDS.title]);
  });

  test("an item created on the Work items page is visible at once", async () => {
    const { project, actors } = await setup();
    await createWorkItem(db, actors.asha, { ...FIELDS, projectId: project.id, source: "list" });

    expect(await listed(actors.leo, project.id)).toEqual([FIELDS.title]);
    expect((await listWorkItems(db, actors.asha, project.id))[0]?.notSubmitted).toBe(false);
  });

  test("raising a blocker on it, or assigning it to someone else, shares it", async () => {
    const { project, ravi, actors } = await setup();
    const blocked = await createWorkItem(db, actors.asha, { ...FIELDS, title: "Blocked one", projectId: project.id, source: "today" });
    const handed = await createWorkItem(db, actors.asha, { ...FIELDS, title: "Handed over", projectId: project.id, source: "today" });

    await raiseBlocker(db, actors.asha, { workItemId: blocked.id, description: "Waiting on design", now: NOW });
    await changeAssignee(db, actors.asha, { id: handed.id, assigneeId: ravi.id });

    expect(await listed(actors.leo, project.id)).toEqual(["Blocked one", "Handed over"]);
    const [row] = await db.select({ sharedAt: workItems.sharedAt }).from(workItems).where(eq(workItems.id, blocked.id));
    expect(row.sharedAt).not.toBeNull();
  });

  test("the lead's board doesn't show a private item's blockers or over-estimate state", async () => {
    const { project, actors } = await setup();
    await createWorkItem(db, actors.asha, { ...FIELDS, projectId: project.id, source: "today" });

    const board = await getBoardDay(db, actors.leo, { wsSlug: "web-team", key: "WEB", date: "2026-12-02", now: NOW });
    expect(board.overEstimate).toEqual([]);
    expect(board.openBlockers).toEqual([]);
    expect(board.members.flatMap((m) => m.entries)).toEqual([]);
  });
});

describe("every project member sees every shared item; acting on it stays with its people (F2, user's call 2026-12-10)", () => {
  /** Shared items: Asha's, one Asha reported for Ravi, Ravi's own, and an unassigned one Ravi reported. */
  async function items() {
    const { org, ws, project, ravi, actors } = await setup();
    const make = (actor: (typeof actors)["asha"], title: string, assigneeId: string | null) =>
      createWorkItem(db, actor, { ...FIELDS, title, projectId: project.id, source: "list", assigneeId });
    const ashaOwn = await make(actors.asha, "Asha's own", actors.asha.userId);
    await make(actors.asha, "Reported by Asha for Ravi", ravi.id);
    const raviOwn = await make(actors.ravi, "Ravi's own", ravi.id);
    const unassigned = await make(actors.ravi, "Unassigned", null);
    return { org, ws, project, ravi, actors, ashaOwn, raviOwn, unassigned };
  }

  test("a member lists every shared item in their project; so do the lead, a WS admin and the Super Admin", async () => {
    const { project, actors } = await items();
    for (const actor of [actors.asha, actors.ravi, actors.leo, actors.wendy, actors.sam]) {
      expect(await listed(actor, project.id)).toHaveLength(4);
    }
  });

  test("a member opens a teammate's item, but not a teammate's private Today draft", async () => {
    const { project, actors, raviOwn } = await items();
    const detail = await getWorkItemDetail(db, actors.asha, "web-team", "WEB", raviOwn.number, NOW);
    expect(detail.title).toBe("Ravi's own");

    const draft = await createWorkItem(db, actors.ravi, { ...FIELDS, projectId: project.id, source: "today" });
    expect(await listed(actors.asha, project.id)).not.toContain("Private draft");
    await expect(getWorkItemDetail(db, actors.asha, "web-team", "WEB", draft.number, NOW)).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  test("a member sees nothing of a project they don't belong to", async () => {
    const { org, ws, actors } = await items();
    const other = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "OPS" });
    const olga = await makeUser(db, { orgId: org.id, name: "Olga" });
    await makeMember(db, { orgId: org.id, projectId: other.id, userId: olga.id, role: "member" });
    const opsItem = await createWorkItem(db, await actorFor(db, olga.id), { ...FIELDS, title: "Ops item", projectId: other.id, source: "list", assigneeId: null });
    await expect(getWorkItemDetail(db, actors.asha, "web-team", "OPS", opsItem.number, NOW)).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(addNote(db, actors.asha, { workItemId: opsItem.id, kind: "comment", body: "Hi" })).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  test("on a teammate's item a member may comment and raise a blocker, but not change its status, assignee or tags", async () => {
    const { actors, raviOwn } = await items();
    await addNote(db, actors.asha, { workItemId: raviOwn.id, kind: "comment", body: "Can I help?" });
    await raiseBlocker(db, actors.asha, { workItemId: raviOwn.id, description: "Needs the API", now: NOW });

    await expect(changeStatus(db, actors.asha, { id: raviOwn.id, to: "done" })).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(changeAssignee(db, actors.asha, { id: raviOwn.id, assigneeId: actors.asha.userId })).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(setItemTags(db, actors.asha, { workItemId: raviOwn.id, names: ["ui"] })).rejects.toMatchObject({ code: "NOT_FOUND" });

    // The lead may.
    await setItemTags(db, actors.leo, { workItemId: raviOwn.id, names: ["ui"] });
    await changeStatus(db, actors.leo, { id: raviOwn.id, to: "in_progress" });
  });

  test("a member may still take an unassigned item, and act on one they reported for someone else", async () => {
    const { project, ravi, actors, unassigned } = await items();
    await changeAssignee(db, actors.asha, { id: unassigned.id, assigneeId: actors.asha.userId });
    const [row] = await db.select().from(workItems).where(eq(workItems.id, unassigned.id));
    expect(row.assigneeId).toBe(actors.asha.userId);

    const forRavi = await createWorkItem(db, actors.asha, { ...FIELDS, title: "For Ravi", projectId: project.id, source: "list", assigneeId: ravi.id });
    await setItemTags(db, actors.asha, { workItemId: forRavi.id, names: ["ui"] });
    await changeStatus(db, actors.asha, { id: forRavi.id, to: "in_progress" });
  });

  test("a reporter who reassigns their item away still sees it (B12)", async () => {
    const { ravi, actors, ashaOwn } = await items();
    await changeAssignee(db, actors.asha, { id: ashaOwn.id, assigneeId: ravi.id });
    const detail = await getWorkItemDetail(db, actors.asha, "web-team", "WEB", ashaOwn.number, NOW);
    expect(detail.assigneeId).toBe(ravi.id);
  });
});
