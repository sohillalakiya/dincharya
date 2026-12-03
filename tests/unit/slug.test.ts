import { describe, expect, test } from "vitest";
import { isValidSlug, slugify } from "@/lib/slug";

describe("slugify", () => {
  test("lowercases and joins words with hyphens", () => {
    expect(slugify("Web Team")).toBe("web-team");
  });

  test("strips punctuation and surrounding whitespace", () => {
    expect(slugify("  Ops & Infra!! ")).toBe("ops-infra");
  });

  test("caps at 40 characters with no trailing hyphen", () => {
    const slug = slugify("A".repeat(60));
    expect(slug).toHaveLength(40);
    expect(slug.endsWith("-")).toBe(false);
  });
});

describe("isValidSlug", () => {
  test("rejects a single-character slug", () => {
    expect(isValidSlug("a")).toBe(false);
  });

  test("rejects uppercase letters", () => {
    expect(isValidSlug("Web")).toBe(false);
  });

  test("accepts a valid slug", () => {
    expect(isValidSlug("web-team")).toBe(true);
  });
});
