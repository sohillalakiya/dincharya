import { describe, expect, test } from "vitest";
import { formatClock, formatDate, formatDateTime, formatDay, formatTime } from "@/lib/format";

// 2026-12-04T16:56:37Z is 10:26 PM on 4 Dec in Kolkata (UTC+5:30) and 11:56 AM in New York (UTC-5).
const INSTANT = new Date("2026-12-04T16:56:37Z");

describe("formatDay", () => {
  test("formats a stored day", () => {
    expect(formatDay("2026-12-05")).toBe("Sat, 5 Dec 2026");
  });
});

describe("timezone-aware formatting", () => {
  test("formatDateTime shows the instant in the given timezone, not the machine's", () => {
    expect(formatDateTime(INSTANT, "Asia/Kolkata")).toBe("4 Dec 2026, 10:26 PM");
    expect(formatDateTime(INSTANT, "America/New_York")).toBe("4 Dec 2026, 11:56 AM");
  });

  test("formatTime and formatDate use the timezone too, including the date boundary", () => {
    const lateEvening = new Date("2026-12-04T20:00:00Z"); // 1:30 AM on 5 Dec in Kolkata
    expect(formatTime(lateEvening, "Asia/Kolkata")).toBe("1:30 AM");
    expect(formatDate(lateEvening, "Asia/Kolkata")).toBe("5 Dec 2026");
    expect(formatDate(lateEvening, "America/New_York")).toBe("4 Dec 2026");
  });

  test("accepts an ISO string as well as a Date", () => {
    expect(formatDateTime(INSTANT.toISOString(), "Asia/Kolkata")).toBe("4 Dec 2026, 10:26 PM");
  });
});

describe("formatClock", () => {
  test("shows seconds, in the given timezone", () => {
    expect(formatClock(INSTANT, "Asia/Kolkata")).toBe("10:26:37 PM");
    expect(formatClock(INSTANT.toISOString(), "America/New_York")).toBe("11:56:37 AM");
  });
});

