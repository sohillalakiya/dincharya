import { describe, expect, test } from "vitest";
import { isValidCronAuth } from "@/server/cron-auth";

const SECRET = "test-cron-aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa";

describe("isValidCronAuth", () => {
  test("no header is false", () => {
    expect(isValidCronAuth(null, SECRET)).toBe(false);
    expect(isValidCronAuth("", SECRET)).toBe(false);
  });

  test("Bearer wrong is false", () => {
    expect(isValidCronAuth("Bearer wrong", SECRET)).toBe(false);
  });

  test("a header of another length is false, without throwing", () => {
    expect(() => isValidCronAuth(`Bearer ${SECRET}x`, SECRET)).not.toThrow();
    expect(isValidCronAuth(`Bearer ${SECRET}x`, SECRET)).toBe(false);
    expect(isValidCronAuth(`Bearer ${SECRET.slice(0, 10)}`, SECRET)).toBe(false);
  });

  test("Basic <secret> is false", () => {
    expect(isValidCronAuth(`Basic ${SECRET}`, SECRET)).toBe(false);
  });

  test("Bearer <secret> is true", () => {
    expect(isValidCronAuth(`Bearer ${SECRET}`, SECRET)).toBe(true);
  });

  test("an empty secret never matches", () => {
    expect(isValidCronAuth("Bearer ", "")).toBe(false);
  });
});
