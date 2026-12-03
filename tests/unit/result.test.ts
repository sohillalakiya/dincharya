import { z } from "zod";
import { describe, expect, test } from "vitest";
import { fail, fromZodError, ok } from "@/server/result";

describe("ok", () => {
  test("wraps data in a success result", () => {
    expect(ok(1)).toEqual({ ok: true, data: 1 });
  });
});

describe("fail", () => {
  test("wraps a code and message in a failure result", () => {
    expect(fail("NOT_FOUND", "no such item")).toEqual({
      ok: false,
      code: "NOT_FOUND",
      message: "no such item",
    });
  });

  test("carries optional field errors", () => {
    expect(fail("VALIDATION", "invalid", { title: ["too short"] })).toEqual({
      ok: false,
      code: "VALIDATION",
      message: "invalid",
      fieldErrors: { title: ["too short"] },
    });
  });
});

describe("fromZodError", () => {
  test("returns a VALIDATION result with fieldErrors keyed by field path", () => {
    const schema = z.object({ title: z.string().min(1) });
    const parsed = schema.safeParse({ title: "" });
    if (parsed.success) throw new Error("expected parse failure");

    const result = fromZodError(parsed.error);

    expect(result.ok).toBe(false);
    if (result.ok) throw new Error("expected failure result");
    expect(result.code).toBe("VALIDATION");
    expect(result.fieldErrors?.title).toEqual(expect.arrayContaining([expect.any(String)]));
  });
});
