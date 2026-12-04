import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { getEligibleMembers } from "@/server/scheduler/eligible";
import { resetDb } from "../helpers/db";
import { makeLeave, makeMember, makeOrg, makeProject, makeUser, makeWorkspace } from "../helpers/factories";

const DATE = "2026-12-02"; // a Wednesday
const JOINED = new Date("2026-11-01T04:00:00Z");

async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, timezone: "Asia/Kolkata" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });

  async function member(name: string, role: "lead" | "member", extra: { removedAt?: Date; banned?: boolean } = {}) {
    const u = await makeUser(db, { orgId: org.id, name, banned: extra.banned ?? null });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: u.id, role, joinedAt: JOINED, removedAt: extra.removedAt ?? null });
    return u;
  }

  return { org, ws, project, member };
}

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

describe("getEligibleMembers", () => {
  test("full-day leave, a deactivated user and a member removed yesterday are not eligible; half-day leave and a lead are", async () => {
    const { org, ws, project, member } = await setup();
    const leo = await member("Leo", "lead");
    const halfDay = await member("Hari", "member");
    await makeLeave(db, { orgId: org.id, userId: halfDay.id, date: DATE, part: "am" });
    const fullDay = await member("Fatima", "member");
    await makeLeave(db, { orgId: org.id, userId: fullDay.id, date: DATE, part: "full" });
    await member("Dev", "member", { banned: true });
    await member("Rita", "member", { removedAt: new Date("2026-12-01T06:00:00Z") });

    const eligible = await getEligibleMembers(db, { projectId: project.id, date: DATE, ws });

    expect(eligible).toEqual([
      { userId: halfDay.id, name: "Hari", isLead: false },
      { userId: leo.id, name: "Leo", isLead: true },
    ]);
  });

  test("a member removed later the same local day is not eligible that day; one removed the next day is", async () => {
    const { ws, project, member } = await setup();
    // 2026-12-02T20:00Z is 2026-12-03 01:30 IST: removed from the 3rd on, still a member on the 2nd.
    const stays = await member("Sam", "member", { removedAt: new Date("2026-12-02T20:00:00Z") });
    // 2026-12-02T06:00Z is 2026-12-02 11:30 IST: removed on the 2nd itself.
    await member("Gone", "member", { removedAt: new Date("2026-12-02T06:00:00Z") });

    const eligible = await getEligibleMembers(db, { projectId: project.id, date: DATE, ws });

    expect(eligible.map((m) => m.userId)).toEqual([stays.id]);
  });

  test("a member who joined after the date is not eligible", async () => {
    const { org, ws, project } = await setup();
    const late = await makeUser(db, { orgId: org.id, name: "Late" });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: late.id, joinedAt: new Date("2026-12-03T04:00:00Z") });

    expect(await getEligibleMembers(db, { projectId: project.id, date: DATE, ws })).toEqual([]);
  });

  test("leave on another date does not matter", async () => {
    const { org, ws, project, member } = await setup();
    const asha = await member("Asha", "member");
    await makeLeave(db, { orgId: org.id, userId: asha.id, date: "2026-12-01", part: "full" });

    expect(await getEligibleMembers(db, { projectId: project.id, date: DATE, ws })).toEqual([
      { userId: asha.id, name: "Asha", isLead: false },
    ]);
  });
});
