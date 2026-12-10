import { describe, expect, test } from "vitest";
import { displayPrefix, generateToken, hashToken, parseBearer, TOKEN_PREFIX } from "@/server/api-token-hash";

describe("generateToken", () => {
  test("starts with dct_ and carries 32 random bytes", () => {
    const token = generateToken();
    expect(token.startsWith(TOKEN_PREFIX)).toBe(true);
    expect(token).toMatch(/^dct_[A-Za-z0-9_-]{43}$/);
  });

  test("two tokens differ", () => {
    expect(generateToken()).not.toBe(generateToken());
  });
});

describe("hashToken", () => {
  test("is a stable 64-character hex digest that differs from the token", () => {
    const token = generateToken();
    expect(hashToken(token)).toBe(hashToken(token));
    expect(hashToken(token)).toMatch(/^[0-9a-f]{64}$/);
    expect(hashToken(token)).not.toContain(token);
  });
});

describe("displayPrefix", () => {
  test("is dct_ and the next four characters", () => {
    expect(displayPrefix("dct_Ab3xRestOfTheToken")).toBe("dct_Ab3x");
  });
});

describe("parseBearer", () => {
  test("reads the token from a Bearer header", () => {
    expect(parseBearer("Bearer dct_abc")).toBe("dct_abc");
    expect(parseBearer("bearer dct_abc")).toBe("dct_abc");
  });

  test.each([null, "", "Bearer", "Bearer ", "Basic dct_abc", "dct_abc", "Bearer a b"])("%j gives null", (header) => {
    expect(parseBearer(header)).toBeNull();
  });
});
