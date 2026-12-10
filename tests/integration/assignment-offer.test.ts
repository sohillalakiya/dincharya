import { and, eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { notifications, workItems } from "@/server/db/schema";
import { listAssignedByMe, listAssignedToMe, listMyOpenItems } from "@/server/queries/plannable";
import { getTodayView } from "@/server/queries/today";
import { getWorkItemDetail } from "@/server/queries/work-items";
import { addEntry } from "@/server/services/day-plans";
import { answerAssignment, cancelWorkItem, changeAssignee, changeStatus, createWorkItem } from "@/server/services/work-items";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

// Wednesday 2 December 2026, 09:30 in Asia/Kolkata: before the 10:30 plan-due.
const NOW = new Date("2026-12-02T04:00:00Z");
const DATE = "2026-12-02";
const FIELDS = { type: "task", title: "For Ravi", description: "Hand-off", estimateDays: 1, tags: ["ui"] } as const;

/** WEB (Asia/Kolkata) with Asha and Ravi (members) and Leo (lead), plus Olga in another project. */
async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team", timezone: "Asia/Kolkata", planDueTime: "10:30" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const other = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "OPS" });
  const asha = await makeUser(db, { orgId: org.id, name: "Asha" });
  const ravi = await makeUser(db, { orgId: org.id, name: "Ravi" });
  const leo = await makeUser(db, { orgId: org.id, name: "Leo" });
  const olga = await makeUser(db, { orgId: org.id, name: "Olga" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: asha.id, role: "member" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: ravi.id, role: "member" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: leo.id, role: "lead" });
  await makeMember(db, { orgId: org.id, projectId: other.id, userId: olga.id, role: "member" });
  return {
    org,
    project,
    asha,
    ravi,
    leo,
    olga,
    actors: { asha: await actorFor(db, asha.id), ravi: await actorFor(db, ravi.id), leo: await actorFor(db, leo.id) },
  };
}

async function itemRow(id: string) {
  const [row] = await db.select().from(workItems).where(eq(workItems.id, id));
  return row;
}

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

describe("createWorkItem with an assignee from Today (F1, user's call 2026-12-10)", () => {
  test("assigning to another member shares the item at once, records who assigned it and notifies the assignee", async () => {
    const { project, ravi, actors } = await setup();
    const item = await createWorkItem(db, actors.asha, { ...FIELDS, projectId: project.id, source: "today", assigneeId: ravi.id });

    const row = await itemRow(item.id);
    expect(row).toMatchObject({ assigneeId: ravi.id, assignedBy: actors.asha.userId, assigneeAckAt: null });
    expect(row.sharedAt).not.toBeNull();

    const sent = await db
      .select()
      .from(notifications)
      .where(and(eq(notifications.recipientId, ravi.id), eq(notifications.type, "work_item_assigned")));
    expect(sent).toHaveLength(1);
  });

  test("with no assignee, or the creator as assignee, the item stays the creator's and private", async () => {
    const { project, actors } = await setup();
    for (const assigneeId of [undefined, actors.asha.userId]) {
      const item = await createWorkItem(db, actors.asha, { ...FIELDS, projectId: project.id, source: "today", assigneeId });
      const row = await itemRow(item.id);
      expect(row).toMatchObject({ assigneeId: actors.asha.userId, sharedAt: null });
    }
    expect(await db.select().from(notifications)).toHaveLength(0);
  });

  test("an assignee who isn't an active member of the project gives VALIDATION and creates nothing", async () => {
    const { project, olga, actors } = await setup();
    await expect(
      createWorkItem(db, actors.asha, { ...FIELDS, projectId: project.id, source: "today", assigneeId: olga.id }),
    ).rejects.toMatchObject({ code: "VALIDATION", message: "Assignee must be an active member of this project" });
    expect(await db.select().from(workItems)).toHaveLength(0);
  });

  test("the Work items form can still create an unassigned item", async () => {
    const { project, actors } = await setup();
    const item = await createWorkItem(db, actors.asha, { ...FIELDS, projectId: project.id, source: "list", assigneeId: null });
    expect(await itemRow(item.id)).toMatchObject({ assigneeId: null, assignedBy: null });
  });
});

describe("Assigned to you and Assigned by you on Today (F1)", () => {
  async function handedToRavi() {
    const s = await setup();
    const item = await createWorkItem(db, s.actors.asha, { ...FIELDS, projectId: s.project.id, source: "today", assigneeId: s.ravi.id });
    return { ...s, item };
  }

  test("the assignee is offered it, with who assigned it, and it isn't also in Your open items", async () => {
    const { project, actors, item } = await handedToRavi();
    const offered = await listAssignedToMe(db, actors.ravi, { projectId: project.id, date: DATE });
    expect(offered).toEqual([expect.objectContaining({ id: item.id, title: "For Ravi", assignedByName: "Asha" })]);
    expect((await listMyOpenItems(db, actors.ravi, { projectId: project.id, date: DATE })).items).toEqual([]);
  });

  test("Not now hides it for good; it moves to Your open items", async () => {
    const { project, actors, item } = await handedToRavi();
    await answerAssignment(db, actors.ravi, { workItemId: item.id, now: NOW });

    expect(await listAssignedToMe(db, actors.ravi, { projectId: project.id, date: DATE })).toEqual([]);
    expect(await listAssignedToMe(db, actors.ravi, { projectId: project.id, date: "2026-12-03" })).toEqual([]);
    const open = await listMyOpenItems(db, actors.ravi, { projectId: project.id, date: DATE });
    expect(open.items.map((i) => i.id)).toEqual([item.id]);
  });

  test("adding it to the plan answers the offer", async () => {
    const { project, actors, item } = await handedToRavi();
    await addEntry(db, actors.ravi, { projectId: project.id, workItemId: item.id, now: NOW });

    expect((await itemRow(item.id)).assigneeAckAt).not.toBeNull();
    expect(await listAssignedToMe(db, actors.ravi, { projectId: project.id, date: "2026-12-03" })).toEqual([]);
  });

  test("only the assignee may answer", async () => {
    const { actors, item } = await handedToRavi();
    await expect(answerAssignment(db, actors.asha, { workItemId: item.id, now: NOW })).rejects.toMatchObject({ code: "VALIDATION" });
    expect((await itemRow(item.id)).assigneeAckAt).toBeNull();
  });

  test("reassigning offers it again to the new assignee, from whoever reassigned it", async () => {
    const { project, actors, item } = await handedToRavi();
    await answerAssignment(db, actors.ravi, { workItemId: item.id, now: NOW });
    await changeAssignee(db, actors.leo, { id: item.id, assigneeId: actors.asha.userId });

    expect(await itemRow(item.id)).toMatchObject({ assignedBy: actors.leo.userId, assigneeAckAt: null });
    const offered = await listAssignedToMe(db, actors.asha, { projectId: project.id, date: DATE });
    expect(offered).toEqual([expect.objectContaining({ id: item.id, assignedByName: "Leo" })]);
  });

  test("taking an item yourself, and items assigned before this change, are never offered", async () => {
    const { org, project, actors } = await setup();
    const unassigned = await createWorkItem(db, actors.asha, { ...FIELDS, projectId: project.id, source: "list", assigneeId: null });
    await changeAssignee(db, actors.ravi, { id: unassigned.id, assigneeId: actors.ravi.userId });
    await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: actors.asha.userId, assigneeId: actors.ravi.userId });

    expect(await listAssignedToMe(db, actors.ravi, { projectId: project.id, date: DATE })).toEqual([]);
    expect((await listMyOpenItems(db, actors.ravi, { projectId: project.id, date: DATE })).items).toHaveLength(2);
  });

  test("the creator sees what they handed out until it is done or cancelled", async () => {
    const { project, actors, item } = await handedToRavi();
    const second = await createWorkItem(db, actors.asha, { ...FIELDS, title: "Second", projectId: project.id, source: "list", assigneeId: actors.ravi.userId });

    const handed = await listAssignedByMe(db, actors.asha, { projectId: project.id });
    expect(handed.map((i) => i.title).sort()).toEqual(["For Ravi", "Second"]);
    expect(handed[0]).toMatchObject({ assigneeName: "Ravi", status: "open" });

    await changeStatus(db, actors.ravi, { id: item.id, to: "done" });
    await cancelWorkItem(db, actors.asha, { id: second.id });
    expect(await listAssignedByMe(db, actors.asha, { projectId: project.id })).toEqual([]);
    // Ravi didn't hand anything out.
    expect(await listAssignedByMe(db, actors.ravi, { projectId: project.id })).toEqual([]);
  });

  test("the assignee can open the item the creator handed out", async () => {
    const { actors, item } = await handedToRavi();
    const detail = await getWorkItemDetail(db, actors.ravi, "web-team", "WEB", item.number, NOW);
    expect(detail.title).toBe("For Ravi");
  });

  test("getTodayView carries the offers, the hand-outs and the project's members", async () => {
    const { actors, item } = await handedToRavi();
    const asRavi = await getTodayView(db, actors.ravi, NOW);
    const ravisProject = asRavi[0].projects[0];
    expect(ravisProject.assignedToMe.map((i) => i.id)).toEqual([item.id]);
    expect(ravisProject.members.map((m) => m.name)).toEqual(["Asha", "Leo", "Ravi"]);

    const asAsha = await getTodayView(db, actors.asha, NOW);
    expect(asAsha[0].projects[0].assignedByMe.map((i) => i.id)).toEqual([item.id]);
  });
});
