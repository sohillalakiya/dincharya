import { describe, expect, test } from "vitest";
import { generateTempPassword } from "@/lib/password";

describe("generateTempPassword", () => {
  test("is 16 letters and digits", () => {
    expect(generateTempPassword()).toMatch(/^[A-Za-z0-9]{16}$/);
  });

  test("two calls give different passwords", () => {
    expect(generateTempPassword()).not.toBe(generateTempPassword());
  });
});
