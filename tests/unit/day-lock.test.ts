import { describe, expect, test } from "vitest";
import { effectiveEntryStatus, effectiveEodNote } from "@/lib/day-lock";

describe("effectiveEntryStatus", () => {
  test.each([
    ["planned", true, "not_done"],
    ["planned", false, "planned"],
    ["partial", true, "partial"],
  ])("effectiveEntryStatus(%s, %s) is %s", (status, locked, expected) => {
    expect(effectiveEntryStatus(status, locked)).toBe(expected);
  });
});

describe("effectiveEodNote", () => {
  test.each([
    ["planned", null, true, "no EOD"],
    ["planned", null, false, null],
    ["partial", "ran into an issue", true, "ran into an issue"],
  ])("effectiveEodNote(%s, %s, %s) is %s", (status, eodNote, locked, expected) => {
    expect(effectiveEodNote(status, eodNote, locked)).toBe(expected);
  });
});
