import { describe, expect, test } from "vitest";
import { estimateDays, isOverEstimate } from "@/lib/estimate";

describe("estimateDays", () => {
  test.each([0.5, 1, 60])("accepts %s", (value) => {
    expect(estimateDays.safeParse(value).success).toBe(true);
  });

  test.each([0, 0.25, 1.25, 60.5])("rejects %s", (value) => {
    expect(estimateDays.safeParse(value).success).toBe(false);
  });
});

describe("isOverEstimate", () => {
  test.each([
    [1, 0.5, false],
    [2, 0.5, true],
    [3, 2.5, false],
    [4, 2.5, true],
    [2, 2, false],
    [3, 2, true],
  ])("isOverEstimate(%s, %s) is %s", (daysWorked, estimate, expected) => {
    expect(isOverEstimate(daysWorked, estimate)).toBe(expected);
  });
});
