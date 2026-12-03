import { describe, expect, test } from "vitest";
import {
  dueAt,
  isLocked,
  isPastDue,
  isWorkingDay,
  localDate,
  nextWorkingDay,
  previousWorkingDay,
  type WsClock,
} from "@/server/time";

const kolkata: WsClock = {
  timezone: "Asia/Kolkata",
  workingDays: [1, 2, 3, 4, 5],
  planDueTime: "10:30",
  eodDueTime: "19:00",
};

const newYork: WsClock = {
  ...kolkata,
  timezone: "America/New_York",
};

describe("localDate", () => {
  test("renders the workspace-local calendar date", () => {
    expect(localDate(kolkata, new Date("2026-12-02T19:00:00Z"))).toBe("2026-12-03");
  });
});

describe("dueAt", () => {
  test("converts the workspace-local plan due time to UTC", () => {
    expect(dueAt(kolkata, "plan", "2026-12-02").toISOString()).toBe("2026-12-02T05:00:00.000Z");
  });

  test("honors DST across the US spring-forward transition", () => {
    expect(dueAt(newYork, "plan", "2026-03-06").toISOString()).toBe("2026-03-06T15:30:00.000Z");
    expect(dueAt(newYork, "plan", "2026-03-09").toISOString()).toBe("2026-03-09T14:30:00.000Z");
  });
});

describe("isPastDue", () => {
  test("is true at and after the due instant, false before it", () => {
    expect(isPastDue(kolkata, "plan", new Date("2026-12-02T05:01:00Z"))).toBe(true);
    expect(isPastDue(kolkata, "plan", new Date("2026-12-02T04:59:00Z"))).toBe(false);
  });
});

describe("isWorkingDay", () => {
  test("Saturday is not a working day for a Mon-Fri workspace", () => {
    expect(isWorkingDay(kolkata, "2026-12-05", new Set())).toBe(false);
  });
});

describe("previousWorkingDay", () => {
  test("steps back over a weekend", () => {
    expect(previousWorkingDay(kolkata, "2026-12-07", new Set())).toBe("2026-12-04");
  });

  test("also steps over a holiday", () => {
    expect(previousWorkingDay(kolkata, "2026-12-07", new Set(["2026-12-04"]))).toBe("2026-12-03");
  });
});

describe("nextWorkingDay", () => {
  test("steps forward over a weekend", () => {
    expect(nextWorkingDay(kolkata, "2026-12-04", new Set())).toBe("2026-12-07");
  });
});

describe("isLocked", () => {
  test("locks once the next working day's plan is due", () => {
    expect(isLocked(kolkata, "2026-12-04", new Set(), new Date("2026-12-07T05:01:00Z"))).toBe(true);
    expect(isLocked(kolkata, "2026-12-04", new Set(), new Date("2026-12-07T04:59:00Z"))).toBe(false);
  });
});
