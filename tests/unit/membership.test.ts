import { describe, expect, test } from "vitest";
import { isMemberOn } from "@/lib/membership";
import type { WsClock } from "@/server/time";

const kolkata: WsClock = {
  timezone: "Asia/Kolkata",
  workingDays: [1, 2, 3, 4, 5],
  planDueTime: "10:30",
  eodDueTime: "19:00",
};

describe("isMemberOn", () => {
  const member = { joinedAt: new Date("2026-11-10T04:00:00Z"), removedAt: new Date("2026-11-20T10:00:00Z") };

  test("false the day before the local joined date", () => {
    expect(isMemberOn(member, "2026-11-09", kolkata)).toBe(false);
  });

  test("true on the local joined date", () => {
    expect(isMemberOn(member, "2026-11-10", kolkata)).toBe(true);
  });

  test("true the day before the local removed date", () => {
    expect(isMemberOn(member, "2026-11-19", kolkata)).toBe(true);
  });

  test("false on the local removed date", () => {
    expect(isMemberOn(member, "2026-11-20", kolkata)).toBe(false);
  });

  test("still a member on any later date when removedAt is null", () => {
    const stillActive = { joinedAt: new Date("2026-11-10T04:00:00Z"), removedAt: null };
    expect(isMemberOn(stillActive, "2027-01-01", kolkata)).toBe(true);
  });
});
