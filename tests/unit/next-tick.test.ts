import { describe, expect, test } from "vitest";
import { nextTickAt } from "@/server/scheduler/next-tick";

describe("nextTickAt", () => {
  test("the next minute 45 of an odd UTC hour (minute 15 of an odd hour in IST)", () => {
    expect(nextTickAt(new Date("2026-12-02T05:00:00Z")).toISOString()).toBe("2026-12-02T05:45:00.000Z");
    expect(nextTickAt(new Date("2026-12-02T05:50:00Z")).toISOString()).toBe("2026-12-02T07:45:00.000Z");
    expect(nextTickAt(new Date("2026-12-02T06:10:00Z")).toISOString()).toBe("2026-12-02T07:45:00.000Z");
  });

  test("exactly on a tick gives the following one", () => {
    expect(nextTickAt(new Date("2026-12-02T05:45:00Z")).toISOString()).toBe("2026-12-02T07:45:00.000Z");
  });

  test("after 23:45 UTC it rolls over to 01:45 the next day", () => {
    expect(nextTickAt(new Date("2026-12-02T23:50:00Z")).toISOString()).toBe("2026-12-03T01:45:00.000Z");
    expect(nextTickAt(new Date("2026-12-03T00:30:00Z")).toISOString()).toBe("2026-12-03T01:45:00.000Z");
  });
});
