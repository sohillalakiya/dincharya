import { describe, expect, test } from "vitest";
import { pageWindow, parseDateParam, parseDateRange } from "@/lib/paging";

describe("parseDateParam", () => {
  test("keeps a real yyyy-MM-dd day and drops anything else", () => {
    expect(parseDateParam("2026-12-08")).toBe("2026-12-08");
    expect(parseDateParam("2026-02-30")).toBeUndefined();
    expect(parseDateParam("2026-12-8")).toBeUndefined();
    expect(parseDateParam("")).toBeUndefined();
    expect(parseDateParam(["2026-12-08"])).toBeUndefined();
    expect(parseDateParam(undefined)).toBeUndefined();
  });
});

describe("parseDateRange", () => {
  test("swaps a From after To, and keeps a single end", () => {
    expect(parseDateRange("2026-12-08", "2026-12-01")).toEqual({ from: "2026-12-01", to: "2026-12-08" });
    expect(parseDateRange("2026-12-01", "nope")).toEqual({ from: "2026-12-01" });
    expect(parseDateRange(undefined, "2026-12-01")).toEqual({ to: "2026-12-01" });
    expect(parseDateRange(undefined, undefined)).toEqual({});
  });
});

describe("pageWindow", () => {
  test("slices by 25 and clamps bad or too-large pages", () => {
    expect(pageWindow(60, "2")).toEqual({ page: 2, pageCount: 3, start: 25, end: 50 });
    expect(pageWindow(60, "9")).toEqual({ page: 3, pageCount: 3, start: 50, end: 60 });
    expect(pageWindow(60, "0")).toMatchObject({ page: 1, start: 0 });
    expect(pageWindow(60, "abc")).toMatchObject({ page: 1 });
    expect(pageWindow(0, "3")).toEqual({ page: 1, pageCount: 1, start: 0, end: 0 });
  });
});
