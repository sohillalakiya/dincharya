import { afterEach, describe, expect, test, vi } from "vitest";

vi.mock("next/headers", () => ({ headers: vi.fn().mockResolvedValue(new Headers()) }));
vi.mock("@/server/auth", () => ({ auth: { api: { getSession: vi.fn() } } }));
vi.mock("@/server/db", () => ({ db: { select: vi.fn() } }));

import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { requireActor } from "@/server/session";

/** A fake drizzle query result: chains `.from()`/`.where()` and resolves to `data` when awaited. */
function rows(data: unknown[]) {
  const query = {
    from: () => query,
    where: () => query,
    then: (resolve: (value: unknown[]) => void) => resolve(data),
  };
  return query;
}

describe("requireActor", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  test("redirects to /login when there is no session", async () => {
    vi.mocked(auth.api.getSession).mockResolvedValue(null);

    await expect(requireActor()).rejects.toMatchObject({
      digest: expect.stringContaining("/login"),
    });
  });

  test("redirects to /change-password when the actor must change it", async () => {
    // Minimal stand-in for a BetterAuth session: only `user.id` is read.
    vi.mocked(auth.api.getSession).mockResolvedValue({ user: { id: "user-1" } } as never);
    vi.mocked(db.select)
      .mockReturnValueOnce(rows([{ id: "user-1", orgId: "org-1", isSuperAdmin: false, mustChangePassword: true, banned: false }]) as never)
      .mockReturnValueOnce(rows([]) as never)
      .mockReturnValueOnce(rows([]) as never);

    await expect(requireActor()).rejects.toMatchObject({
      digest: expect.stringContaining("/change-password"),
    });
  });
});
