import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

describe("instrumentation register()", () => {
  const savedEnv = { ...process.env };

  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    process.env = { ...savedEnv };
    vi.resetModules();
  });

  test("fails start-up when a required env var is missing, in the nodejs runtime", async () => {
    delete process.env.DATABASE_URL;
    process.env.NEXT_RUNTIME = "nodejs";

    const { register } = await import("@/instrumentation");

    await expect(register()).rejects.toThrow(/DATABASE_URL/);
  });

  test("is a no-op outside the nodejs runtime", async () => {
    delete process.env.DATABASE_URL;
    process.env.NEXT_RUNTIME = "edge";

    const { register } = await import("@/instrumentation");

    await expect(register()).resolves.toBeUndefined();
  });
});
