import { describe, expect, test } from "vitest";
import { assertLocalDatabase } from "@/lib/local-database";

const MESSAGE = "Demo seed runs only on a local database";

describe("assertLocalDatabase", () => {
  test("passes for localhost", () => {
    expect(() => assertLocalDatabase("postgres://u:p@localhost:5432/x")).not.toThrow();
  });

  test("passes for 127.0.0.1", () => {
    expect(() => assertLocalDatabase("postgres://u:p@127.0.0.1:5432/x")).not.toThrow();
  });

  test("throws for a neon.tech host", () => {
    expect(() =>
      assertLocalDatabase("postgres://u:p@ep-cool-name-123456.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"),
    ).toThrow(MESSAGE);
  });

  test("throws for a host that only starts with localhost", () => {
    expect(() => assertLocalDatabase("postgres://u:p@localhost.example.com:5432/x")).toThrow(MESSAGE);
  });

  test("throws for a string that is not a URL", () => {
    expect(() => assertLocalDatabase("not a url")).toThrow(MESSAGE);
  });
});
