import { describe, expect, test } from "vitest";
import { PAGE_SIZE, pageWindow, parseDateParam, parseDateRange, parsePageSize } from "@/lib/paging";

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
    expect(pageWindow(60, "2", 25)).toEqual({ page: 2, pageCount: 3, start: 25, end: 50 });
    expect(pageWindow(60, "9", 25)).toEqual({ page: 3, pageCount: 3, start: 50, end: 60 });
    expect(pageWindow(60, "0", 25)).toMatchObject({ page: 1, start: 0 });
    expect(pageWindow(60, "abc", 25)).toMatchObject({ page: 1 });
    expect(pageWindow(0, "3", 25)).toEqual({ page: 1, pageCount: 1, start: 0, end: 0 });
  });
});

describe("parsePageSize", () => {
  test("accepts only the offered sizes, falling back to the default", () => {
    expect(PAGE_SIZE).toBe(10);
    expect(parsePageSize("25")).toBe(25);
    expect(parsePageSize("50")).toBe(50);
    expect(parsePageSize("10")).toBe(10);
    expect(parsePageSize(undefined)).toBe(10);
    expect(parsePageSize("7")).toBe(10);
    expect(parsePageSize("1000")).toBe(10);
    expect(parsePageSize("abc")).toBe(10);
    expect(parsePageSize(["25", "50"])).toBe(10);
  });

  test("pageWindow defaults to the default size", () => {
    expect(pageWindow(21, undefined)).toEqual({ page: 1, pageCount: 3, start: 0, end: 10 });
  });
});
