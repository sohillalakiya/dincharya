import { describe, expect, test } from "vitest";
import { isValidTagName, normalizeTagName, TAG_COLORS } from "@/lib/tags";

describe("TAG_COLORS", () => {
  test("has 8 presets", () => {
    expect(TAG_COLORS).toHaveLength(8);
  });
});

describe("normalizeTagName", () => {
  test("trims and collapses internal whitespace runs to one space", () => {
    expect(normalizeTagName("  client   x ")).toBe("client x");
  });
});

describe("isValidTagName", () => {
  test("a name with a slash is invalid", () => {
    expect(isValidTagName("a/b")).toBe(false);
  });

  test("31 characters is invalid", () => {
    expect(isValidTagName("a".repeat(31))).toBe(false);
  });

  test("30 characters is valid", () => {
    expect(isValidTagName("a".repeat(30))).toBe(true);
  });

  test("an emoji is invalid", () => {
    expect(isValidTagName("fire🔥")).toBe(false);
  });

  test("letters, digits, spaces, - and _ are valid", () => {
    expect(isValidTagName("Client X-2_v2")).toBe(true);
  });

  test("empty after normalizing is invalid", () => {
    expect(isValidTagName("   ")).toBe(false);
  });
});
