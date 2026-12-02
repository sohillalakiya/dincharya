import { describe, expect, test } from "vitest";
import { parseEnv } from "@/server/env";

describe("parseEnv", () => {
  test("throws an error naming DATABASE_URL when it is missing", () => {
    expect(() => parseEnv({})).toThrowError(/DATABASE_URL/);
  });

  test("throws when BETTER_AUTH_SECRET is shorter than 32 characters", () => {
    expect(() =>
      parseEnv({
        DATABASE_URL: "postgres://localhost:5432/dinacharya",
        BETTER_AUTH_SECRET: "0123456789",
        BETTER_AUTH_URL: "http://localhost:3000",
        CRON_SECRET: "a".repeat(32),
      }),
    ).toThrowError(/BETTER_AUTH_SECRET/);
  });

  test("returns the parsed values for a full valid set", () => {
    const source = {
      DATABASE_URL: "postgres://localhost:5432/dinacharya",
      BETTER_AUTH_SECRET: "a".repeat(32),
      BETTER_AUTH_URL: "http://localhost:3000",
      CRON_SECRET: "b".repeat(32),
    };

    expect(parseEnv(source)).toEqual(source);
  });
});
