import { z } from "zod";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { defineAction } from "@/server/action";
import { AppError, ok } from "@/server/result";
import { type Actor, getActor } from "@/server/session";

vi.mock("@/server/session", () => ({ getActor: vi.fn() }));

const actor: Actor = {
  userId: "user-1",
  orgId: "org-1",
  isSuperAdmin: false,
  mustChangePassword: false,
  workspaceRoles: {},
  projectRoles: {},
};

const schema = z.object({ name: z.string().min(1) });

describe("defineAction", () => {
  beforeEach(() => {
    vi.mocked(getActor).mockResolvedValue(actor);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("returns VALIDATION with fieldErrors for bad input", async () => {
    const handler = vi.fn();
    const action = defineAction(schema, handler);

    const result = await action({ name: "" });

    expect(result).toMatchObject({ ok: false, code: "VALIDATION", fieldErrors: { name: expect.any(Array) } });
    expect(handler).not.toHaveBeenCalled();
  });

  test("returns NOT_FOUND when the handler throws AppError('NOT_FOUND')", async () => {
    const action = defineAction(schema, async () => {
      throw new AppError("NOT_FOUND", "No such workspace");
    });

    expect(await action({ name: "x" })).toEqual({ ok: false, code: "NOT_FOUND", message: "No such workspace" });
  });

  test("returns INTERNAL without the error details for a plain Error, and logs it with a request id", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    const action = defineAction(schema, async () => {
      throw new Error("db exploded at secret.ts:42");
    });

    const result = await action({ name: "x" });

    expect(result).toEqual({ ok: false, code: "INTERNAL", message: "Something went wrong" });
    const logged = JSON.parse(log.mock.calls[0][0] as string);
    expect(logged.requestId).toEqual(expect.any(String));
    expect(logged.error.message).toBe("db exploded at secret.ts:42");
  });

  test("passes the actor and parsed input to the handler", async () => {
    const action = defineAction(schema, async (a, input) => ok({ userId: a.userId, name: input.name }));

    expect(await action({ name: "x" })).toEqual({ ok: true, data: { userId: "user-1", name: "x" } });
  });

  test("returns UNAUTHENTICATED when there is no actor", async () => {
    vi.mocked(getActor).mockResolvedValue(null);
    const handler = vi.fn();

    expect(await defineAction(schema, handler)({ name: "x" })).toMatchObject({ ok: false, code: "UNAUTHENTICATED" });
    expect(handler).not.toHaveBeenCalled();
  });

  test("redirects to /change-password when the actor must change it, unless the action allows it", async () => {
    vi.mocked(getActor).mockResolvedValue({ ...actor, mustChangePassword: true });
    const handler = vi.fn(async () => ok(null));

    await expect(defineAction(schema, handler)({ name: "x" })).rejects.toMatchObject({
      digest: expect.stringContaining("/change-password"),
    });
    expect(handler).not.toHaveBeenCalled();

    expect(await defineAction(schema, handler, { allowMustChangePassword: true })({ name: "x" })).toEqual(ok(null));
  });
});
