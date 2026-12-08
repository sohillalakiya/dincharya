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

async function makeAccount(orgId: string, name: string) {
  const email = `${randomUUID()}@example.com`;
  const created = await auth.api.createUser({ body: { email, password: "a-good-password", name, data: { orgId } } });
  return { id: created.user.id, email };
}

async function rowOf(id: string) {
  const [row] = await db.select({ name: user.name, email: user.email }).from(user).where(eq(user.id, id));
  return row;
}

describe("updateMyName (user's call, 2026-12-08)", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterEach(() => {
    vi.mocked(headers).mockReset();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  test("renames only the signed-in user, trimmed, and leaves the email alone", async () => {
    const { updateMyName } = await import("@/server/actions/auth");
    const org = await makeOrg(db);
    const me = await makeAccount(org.id, "Old Name");
    const someoneElse = await makeAccount(org.id, "Someone Else");
    await signInAs(me.email, "a-good-password");

    // Extra keys a tampered client might send are stripped by the schema, never applied.
    const tampered = { name: "  New Name  ", email: "hijack@example.com", userId: someoneElse.id };
    const result = await updateMyName(tampered as { name: string });

    expect(result).toMatchObject({ ok: true, data: { name: "New Name" } });
    expect(await rowOf(me.id)).toEqual({ name: "New Name", email: me.email });
    expect(await rowOf(someoneElse.id)).toEqual({ name: "Someone Else", email: someoneElse.email });
  });

  test("an empty or over-long name fails with VALIDATION and changes nothing", async () => {
    const { updateMyName } = await import("@/server/actions/auth");
    const org = await makeOrg(db);
    const me = await makeAccount(org.id, "Keep Me");
    await signInAs(me.email, "a-good-password");

    expect(await updateMyName({ name: "   " })).toMatchObject({ ok: false, code: "VALIDATION" });
    expect(await updateMyName({ name: "x".repeat(101) })).toMatchObject({ ok: false, code: "VALIDATION" });
    expect((await rowOf(me.id)).name).toBe("Keep Me");
  });

  test("signed out gives UNAUTHENTICATED", async () => {
    const { updateMyName } = await import("@/server/actions/auth");
    vi.mocked(headers).mockResolvedValue(new Headers());

    expect(await updateMyName({ name: "Nobody" })).toMatchObject({ ok: false, code: "UNAUTHENTICATED" });
  });
});
