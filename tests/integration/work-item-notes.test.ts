import { and, eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { notifications, workItemNotes, workItems } from "@/server/db/schema";
import { addNote, deleteNote, reEstimate } from "@/server/services/work-item-notes";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeDayPlan, makeEntry, makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const lead = await makeUser(db, { orgId: org.id, name: "Lead" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: lead.id, role: "lead" });
  const reporter = await makeUser(db, { orgId: org.id, name: "Reporter" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: reporter.id, role: "member" });
  const other = await makeUser(db, { orgId: org.id, name: "Other" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: other.id, role: "member" });
  return { org, ws, project, lead, reporter, other };
}

/** 3 distinct submitted-plan dates for the item, so `getDaysWorked` counts 3. */
async function giveThreeDaysWorked(org: { id: string }, project: { id: string }, userId: string, workItemId: string) {
  for (const date of ["2026-01-05", "2026-01-06", "2026-01-07"]) {
    const plan = await makeDayPlan(db, { orgId: org.id, userId, projectId: project.id, date, planSubmittedAt: new Date() });
    await makeEntry(db, { orgId: org.id, dayPlanId: plan.id, workItemId, position: 0 });
  }
}

async function itemRow(id: string) {
  const [r] = await db.select().from(workItems).where(eq(workItems.id, id));
  return r;
}

async function noteRow(id: string) {
  const [r] = await db.select().from(workItemNotes).where(eq(workItemNotes.id, id));
  return r;
}

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

describe("reEstimate", () => {
  test("below days worked gives VALIDATION", async () => {
    const { org, project, reporter } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, estimateDays: 2 });
    await giveThreeDaysWorked(org, project, reporter.id, item.id);

    await expect(
      reEstimate(db, await actorFor(db, reporter.id), { workItemId: item.id, newEstimateDays: 2.5, reason: "Underestimated" }),
    ).rejects.toMatchObject({ code: "VALIDATION" });
    expect((await itemRow(item.id)).estimateDays).toBe(2);
  });

  test("equal to days worked works and saves a re_estimate note with old and new values", async () => {
    const { org, project, reporter } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, estimateDays: 2 });
    await giveThreeDaysWorked(org, project, reporter.id, item.id);

    const updated = await reEstimate(db, await actorFor(db, reporter.id), {
      workItemId: item.id,
      newEstimateDays: 3,
      reason: "More work than expected",
    });

    expect(updated.estimateDays).toBe(3);
    const row = await itemRow(item.id);
    expect(row.estimateDays).toBe(3);
    expect(row.originalEstimateDays).toBe(2);

    const [note] = await db.select().from(workItemNotes).where(eq(workItemNotes.workItemId, item.id));
    expect(note).toMatchObject({ kind: "re_estimate", oldEstimateDays: 2, newEstimateDays: 3, body: "More work than expected" });
  });
});

describe("deleteNote", () => {
  test("deleting an overrun note gives VALIDATION", async () => {
    const { org, project, reporter } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });
    const [note] = await db
      .insert(workItemNotes)
      .values({ orgId: org.id, workItemId: item.id, authorId: reporter.id, kind: "overrun", body: "Over estimate" })
      .returning();

    await expect(deleteNote(db, await actorFor(db, reporter.id), { noteId: note.id })).rejects.toMatchObject({
      code: "VALIDATION",
    });
  });

  test("deleting a re_estimate note gives VALIDATION", async () => {
    const { org, project, reporter } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, estimateDays: 2 });
    await giveThreeDaysWorked(org, project, reporter.id, item.id);
    await reEstimate(db, await actorFor(db, reporter.id), { workItemId: item.id, newEstimateDays: 3, reason: "Replan" });
    const [note] = await db
      .select()
      .from(workItemNotes)
      .where(and(eq(workItemNotes.workItemId, item.id), eq(workItemNotes.kind, "re_estimate")));

    await expect(deleteNote(db, await actorFor(db, reporter.id), { noteId: note.id })).rejects.toMatchObject({
      code: "VALIDATION",
    });
  });

  test("a member cannot delete someone else's comment (NOT_FOUND), a lead can", async () => {
    const { org, project, lead, reporter, other } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id });
    const note = await addNote(db, await actorFor(db, reporter.id), { workItemId: item.id, kind: "comment", body: "Hello" });

    await expect(deleteNote(db, await actorFor(db, other.id), { noteId: note.id })).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
    expect((await noteRow(note.id)).deletedAt).toBeNull();

    await deleteNote(db, await actorFor(db, lead.id), { noteId: note.id });
    expect((await noteRow(note.id)).deletedAt).not.toBeNull();
  });
});

describe("addNote", () => {
  test("the author gets no work_item_noted, but the assignee does", async () => {
    const { org, project, reporter, other } = await setup();
    const item = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: reporter.id,
      assigneeId: other.id,
    });

    await addNote(db, await actorFor(db, reporter.id), { workItemId: item.id, kind: "comment", body: "Status update" });

    const reporterNotes = await db
      .select()
      .from(notifications)
      .where(and(eq(notifications.recipientId, reporter.id), eq(notifications.type, "work_item_noted")));
    expect(reporterNotes).toHaveLength(0);

    const assigneeNotes = await db
      .select()
      .from(notifications)
      .where(and(eq(notifications.recipientId, other.id), eq(notifications.type, "work_item_noted")));
    expect(assigneeNotes).toHaveLength(1);
    expect(assigneeNotes[0].payload).toMatchObject({
      workItemId: item.id,
      title: item.title,
      actorName: "Reporter",
      noteKind: "comment",
      excerpt: "Status update",
    });
  });
});
