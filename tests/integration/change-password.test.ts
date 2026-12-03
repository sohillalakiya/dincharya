import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { afterAll, afterEach, beforeEach, describe, expect, test, vi } from "vitest";

vi.mock("next/headers", () => ({ headers: vi.fn() }));

import { headers } from "next/headers";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { user } from "@/server/db/schema";
import { resetDb } from "../helpers/db";
import { makeOrg } from "../helpers/factories";

/** Signs in and points the mocked `next/headers` at the resulting session cookie. */
async function signInAs(email: string, password: string) {
  const { headers: responseHeaders } = await auth.api.signInEmail({
    body: { email, password },
    returnHeaders: true,
  });
  const cookie = responseHeaders
    .getSetCookie()
    .map((c) => c.split(";")[0])
    .join("; ");
  vi.mocked(headers).mockResolvedValue(new Headers({ cookie }));
}

describe("changePassword", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterEach(() => {
    vi.mocked(headers).mockReset();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  test("a new password equal to the current one fails with VALIDATION", async () => {
    const { changePassword } = await import("@/server/actions/auth");
    const org = await makeOrg(db);
    const email = `${randomUUID()}@example.com`;
    await auth.api.createUser({
      body: { email, password: "current-password", name: "Test User", data: { orgId: org.id } },
    });
    await signInAs(email, "current-password");

    const result = await changePassword({
      currentPassword: "current-password",
      newPassword: "current-password",
      confirm: "current-password",
    });

    expect(result).toMatchObject({ ok: false, code: "VALIDATION" });
  });

  test("success clears mustChangePassword and redirects to /today", async () => {
    const { changePassword } = await import("@/server/actions/auth");
    const org = await makeOrg(db);
    const email = `${randomUUID()}@example.com`;
    await auth.api.createUser({
      body: {
        email,
        password: "current-password",
        name: "Test User",
        data: { orgId: org.id, mustChangePassword: true },
      },
    });
    await signInAs(email, "current-password");

    await expect(
      changePassword({
        currentPassword: "current-password",
        newPassword: "a-new-password",
        confirm: "a-new-password",
      }),
    ).rejects.toMatchObject({ digest: expect.stringContaining("/today") });

    const [row] = await db.select().from(user).where(eq(user.email, email));
    expect(row.mustChangePassword).toBe(false);

    // The new password actually works.
    const signedIn = await auth.api.signInEmail({ body: { email, password: "a-new-password" } });
    expect(signedIn.user.email).toBe(email);
  });

  test("wrong current password fails with VALIDATION, not INTERNAL", async () => {
    const { changePassword } = await import("@/server/actions/auth");
    const org = await makeOrg(db);
    const email = `${randomUUID()}@example.com`;
    await auth.api.createUser({
      body: { email, password: "current-password", name: "Test User", data: { orgId: org.id } },
    });
    await signInAs(email, "current-password");

    const result = await changePassword({
      currentPassword: "totally-wrong",
      newPassword: "a-new-password",
      confirm: "a-new-password",
    });

    expect(result).toMatchObject({ ok: false, code: "VALIDATION" });
  });

  test("a new password over Better Auth's max length fails with INTERNAL, not the wrong-password message", async () => {
    const { changePassword } = await import("@/server/actions/auth");
    const org = await makeOrg(db);
    const email = `${randomUUID()}@example.com`;
    await auth.api.createUser({
      body: { email, password: "current-password", name: "Test User", data: { orgId: org.id } },
    });
    await signInAs(email, "current-password");

    const tooLong = "a".repeat(129);
    const result = await changePassword({
      currentPassword: "current-password",
      newPassword: tooLong,
      confirm: tooLong,
    });

    expect(result).toMatchObject({ ok: false, code: "INTERNAL" });
  });

  test("a new password under 10 characters fails with VALIDATION", async () => {
    const { changePassword } = await import("@/server/actions/auth");
    const org = await makeOrg(db);
    const email = `${randomUUID()}@example.com`;
    await auth.api.createUser({
      body: { email, password: "current-password", name: "Test User", data: { orgId: org.id } },
    });
    await signInAs(email, "current-password");

    const result = await changePassword({
      currentPassword: "current-password",
      newPassword: "short1",
      confirm: "short1",
    });

    expect(result).toMatchObject({ ok: false, code: "VALIDATION" });
  });

  test("a confirm that doesn't match the new password fails with VALIDATION", async () => {
    const { changePassword } = await import("@/server/actions/auth");
    const org = await makeOrg(db);
    const email = `${randomUUID()}@example.com`;
    await auth.api.createUser({
      body: { email, password: "current-password", name: "Test User", data: { orgId: org.id } },
    });
    await signInAs(email, "current-password");

    const result = await changePassword({
      currentPassword: "current-password",
      newPassword: "a-new-password",
      confirm: "something-else",
    });

    expect(result).toMatchObject({ ok: false, code: "VALIDATION" });
  });
});
