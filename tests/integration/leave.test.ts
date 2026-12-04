import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { getBoardDay } from "@/server/board/day";
import { getBoardSummary } from "@/server/board/summary";
import { leaves } from "@/server/db/schema";
import { addLeave, removeLeave } from "@/server/services/leave";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeLeave, makeMember, makeOrg, makeProject, makeUser, makeWorkspace } from "../helpers/factories";

/** A WEB project (Asia/Kolkata) with Asha (member), Leo (lead) and Ravi (member), each also an active workspace member. */
async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team", timezone: "Asia/Kolkata" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const joinedAt = new Date("2026-01-01T00:00:00Z"); // well before any test's `now`, so `isMemberOn` holds throughout

  const asha = await makeUser(db, { orgId: org.id, name: "Asha" });
  await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: asha.id, role: "member", joinedAt });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: asha.id, role: "member", joinedAt });

  const leo = await makeUser(db, { orgId: org.id, name: "Leo" });
  await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: leo.id, role: "member", joinedAt });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: leo.id, role: "lead", joinedAt });

  const ravi = await makeUser(db, { orgId: org.id, name: "Ravi" });
  await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: ravi.id, role: "member", joinedAt });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: ravi.id, role: "member", joinedAt });

  return { org, ws, project, asha, leo, ravi };
}

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

describe("addLeave", () => {
  test("Asha adds full-day leave for 2026-12-10; adding it again gives CONFLICT", async () => {
    const { asha } = await setup();

    const leave = await addLeave(db, await actorFor(db, asha.id), { userId: asha.id, date: "2026-12-10", part: "full" });
    expect(leave.date).toBe("2026-12-10");

    await expect(
      addLeave(db, await actorFor(db, asha.id), { userId: asha.id, date: "2026-12-10", part: "full" }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
  });

  test("Leo (lead of WEB) adds leave for Asha; Leo adding leave for a user only in Ops gives NOT_FOUND", async () => {
    const { org, asha, leo } = await setup();

    const leave = await addLeave(db, await actorFor(db, leo.id), { userId: asha.id, date: "2026-12-10", part: "full" });
    expect(leave.userId).toBe(asha.id);

    const opsWs = await makeWorkspace(db, { orgId: org.id, slug: "ops" });
    const opsProject = await makeProject(db, { orgId: org.id, workspaceId: opsWs.id, key: "OPS" });
    const nina = await makeUser(db, { orgId: org.id, name: "Nina" });
    await makeMember(db, { orgId: org.id, workspaceId: opsWs.id, userId: nina.id, role: "member" });
    await makeMember(db, { orgId: org.id, projectId: opsProject.id, userId: nina.id, role: "member" });

    await expect(
      addLeave(db, await actorFor(db, leo.id), { userId: nina.id, date: "2026-12-10", part: "full" }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
});

describe("removeLeave", () => {
  test("Asha removing her leave for yesterday gives NOT_FOUND; Leo removing it works", async () => {
    const { org, asha, leo } = await setup();
    const leave = await makeLeave(db, { orgId: org.id, userId: asha.id, date: "2026-12-02", part: "full" });
    const now = new Date("2026-12-03T06:00:00Z"); // 2026-12-03 11:30 in Asia/Kolkata

    await expect(
      removeLeave(db, await actorFor(db, asha.id), { leaveId: leave.id, now }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
    expect((await db.select().from(leaves).where(eq(leaves.id, leave.id)))[0]).toBeDefined();

    await removeLeave(db, await actorFor(db, leo.id), { leaveId: leave.id, now });
    expect((await db.select().from(leaves).where(eq(leaves.id, leave.id)))[0]).toBeUndefined();
  });

  test("Ravi (member, not a lead) removing Asha's leave gives NOT_FOUND", async () => {
    const { org, asha, ravi } = await setup();
    const leave = await makeLeave(db, { orgId: org.id, userId: asha.id, date: "2026-12-10", part: "full" });

    await expect(
      removeLeave(db, await actorFor(db, ravi.id), { leaveId: leave.id, now: new Date("2026-12-09T06:00:00Z") }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  test("Asha removing her own leave dated today (the earliest allowed date) succeeds", async () => {
    const { org, asha } = await setup();
    const now = new Date("2026-12-03T06:00:00Z"); // 2026-12-03 11:30 in Asia/Kolkata
    const leave = await makeLeave(db, { orgId: org.id, userId: asha.id, date: "2026-12-03", part: "full" });

    await removeLeave(db, await actorFor(db, asha.id), { leaveId: leave.id, now });

    expect((await db.select().from(leaves).where(eq(leaves.id, leave.id)))[0]).toBeUndefined();
  });
});

describe("leave on the board and summary", () => {
  test("after Leo records full-day leave for Asha on a past date, getBoardDay shows her on_leave_full and getBoardSummary drops her expected days by 1", async () => {
    const { ws, project, asha, leo } = await setup();
    const now = new Date("2026-12-03T06:00:00Z"); // 2026-12-03 in Asia/Kolkata

    const before = await getBoardSummary(db, await actorFor(db, leo.id), { wsSlug: ws.slug, key: project.key, now });
    const ashaBefore = before.find((r) => r.userId === asha.id);
    expect(ashaBefore).toBeDefined();

    await addLeave(db, await actorFor(db, leo.id), { userId: asha.id, date: "2026-12-02", part: "full" });

    const day = await getBoardDay(db, await actorFor(db, leo.id), {
      wsSlug: ws.slug,
      key: project.key,
      date: "2026-12-02",
      now,
    });
    expect(day.members.find((m) => m.userId === asha.id)?.planState).toBe("on_leave_full");

    const after = await getBoardSummary(db, await actorFor(db, leo.id), { wsSlug: ws.slug, key: project.key, now });
    const ashaAfter = after.find((r) => r.userId === asha.id);
    expect(ashaAfter?.expectedDays).toBe((ashaBefore?.expectedDays ?? 0) - 1);
  });
});
