import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { holidays } from "@/server/db/schema";
import { getHolidaySet } from "@/server/queries/holidays";
import { addHoliday, removeHoliday } from "@/server/services/holidays";
import { previousWorkingDay, type WsClock } from "@/server/time";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeHoliday, makeMember, makeOrg, makeUser, makeWorkspace } from "../helpers/factories";

/** A workspace (Asia/Kolkata) with Wendy (WS admin) and Leo (a project lead, no workspace role). */
async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team", timezone: "Asia/Kolkata" });
  const wendy = await makeUser(db, { orgId: org.id, name: "Wendy" });
  await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: wendy.id, role: "admin" });
  const leo = await makeUser(db, { orgId: org.id, name: "Leo" });
  return { org, ws, wendy, leo };
}

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

describe("addHoliday", () => {
  test("a duplicate date gives CONFLICT", async () => {
    const { ws, wendy } = await setup();

    const holiday = await addHoliday(db, await actorFor(db, wendy.id), { workspaceId: ws.id, date: "2026-12-25", name: "Christmas" });
    expect(holiday.name).toBe("Christmas");

    await expect(
      addHoliday(db, await actorFor(db, wendy.id), { workspaceId: ws.id, date: "2026-12-25", name: "Christmas (again)" }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
  });

  test("a lead (not a WS admin) adding a holiday gets NOT_FOUND", async () => {
    const { ws, leo } = await setup();

    await expect(
      addHoliday(db, await actorFor(db, leo.id), { workspaceId: ws.id, date: "2026-12-25", name: "Christmas" }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
});

describe("removeHoliday", () => {
  test("a WS admin removes a holiday they added", async () => {
    const { org, ws, wendy } = await setup();
    const holiday = await makeHoliday(db, { orgId: org.id, workspaceId: ws.id, date: "2026-12-25", name: "Christmas" });

    await removeHoliday(db, await actorFor(db, wendy.id), { holidayId: holiday.id });

    expect((await db.select().from(holidays).where(eq(holidays.id, holiday.id)))[0]).toBeUndefined();
  });

  test("a lead (not a WS admin) removing a holiday gets NOT_FOUND", async () => {
    const { org, ws, leo } = await setup();
    const holiday = await makeHoliday(db, { orgId: org.id, workspaceId: ws.id, date: "2026-12-25", name: "Christmas" });

    await expect(
      removeHoliday(db, await actorFor(db, leo.id), { holidayId: holiday.id }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
});

describe("getHolidaySet", () => {
  test("returns only that workspace's dates in the range", async () => {
    const { org, ws } = await setup();
    const otherWs = await makeWorkspace(db, { orgId: org.id, slug: "other-team" });

    await makeHoliday(db, { orgId: org.id, workspaceId: ws.id, date: "2026-12-04", name: "In range" });
    await makeHoliday(db, { orgId: org.id, workspaceId: ws.id, date: "2027-01-15", name: "Out of range" });
    await makeHoliday(db, { orgId: org.id, workspaceId: otherWs.id, date: "2026-12-04", name: "Other workspace" });

    const set = await getHolidaySet(db, ws.id, "2026-12-01", "2026-12-31");

    expect(set).toEqual(new Set(["2026-12-04"]));
  });

  test("with a holiday on Friday 2026-12-04, previousWorkingDay for Monday 2026-12-07 is Thursday 2026-12-03", async () => {
    const { org, ws } = await setup();
    await makeHoliday(db, { orgId: org.id, workspaceId: ws.id, date: "2026-12-04", name: "Test holiday" });

    const holidaySet = await getHolidaySet(db, ws.id, "2026-11-01", "2026-12-31");
    const clock: WsClock = { timezone: ws.timezone, workingDays: ws.workingDays, planDueTime: ws.planDueTime, eodDueTime: ws.eodDueTime };

    expect(previousWorkingDay(clock, "2026-12-07", holidaySet)).toBe("2026-12-03");
  });
});
