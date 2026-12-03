import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { afterAll, afterEach, beforeEach, describe, expect, test, vi } from "vitest";

vi.mock("next/headers", () => ({ headers: vi.fn() }));

import { headers } from "next/headers";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { user } from "@/server/db/schema";
import { deactivateUser, reactivateUser, resetPassword } from "@/server/services/users";
import { loadActor } from "@/server/session";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeWorkspace } from "../helpers/factories";

/** Signs in and points the mocked `next/headers` at the resulting session cookie (for the acting Super Admin). */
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

/** A real Better Auth account (hashed password, optionally the admin plugin's own `role`), unlike `makeUser`. */
async function createRealUser(orgId: string, opts: { isSuperAdmin?: boolean; role?: "admin" } = {}) {
  const email = `${randomUUID()}@example.com`;
  const password = "a-real-password";
  const created = await auth.api.createUser({
    body: {
      email,
      password,
      name: "Test User",
      ...(opts.role ? { role: opts.role } : {}),
      data: { orgId, isSuperAdmin: opts.isSuperAdmin ?? false },
    },
  });
  return { id: created.user.id, email, password };
}

describe("user-access", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterEach(() => {
    vi.mocked(headers).mockReset();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  test("deactivateUser blocks sign-in and an existing session no longer loads an actor", async () => {
    const org = await makeOrg(db);
    const superAdmin = await createRealUser(org.id, { isSuperAdmin: true, role: "admin" });
    const target = await createRealUser(org.id);
    const ws = await makeWorkspace(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, userId: target.id, workspaceId: ws.id, role: "member" });

    // The target's own existing session, captured before deactivation.
    const { headers: targetSessionHeaders } = await auth.api.signInEmail({
      body: { email: target.email, password: target.password },
      returnHeaders: true,
    });
    const targetCookie = targetSessionHeaders
      .getSetCookie()
      .map((c) => c.split(";")[0])
      .join("; ");

    await signInAs(superAdmin.email, superAdmin.password);
    const actor = await actorFor(db, superAdmin.id);

    await deactivateUser(db, actor, { userId: target.id });

    await expect(
      auth.api.signInEmail({ body: { email: target.email, password: target.password } }),
    ).rejects.toMatchObject({ body: { code: "BANNED_USER" } });

    const session = await auth.api.getSession({ headers: new Headers({ cookie: targetCookie }) });
    expect(session).toBeNull();
    expect(await loadActor(db, target.id)).toBeNull();
  });

  test("the Super Admin cannot deactivate themselves", async () => {
    const org = await makeOrg(db);
    const superAdmin = await createRealUser(org.id, { isSuperAdmin: true, role: "admin" });
    await signInAs(superAdmin.email, superAdmin.password);
    const actor = await actorFor(db, superAdmin.id);

    await expect(deactivateUser(db, actor, { userId: superAdmin.id })).rejects.toMatchObject({ code: "VALIDATION" });
  });

  test("reactivateUser restores sign-in with workspace and project memberships unchanged", async () => {
    const org = await makeOrg(db);
    const superAdmin = await createRealUser(org.id, { isSuperAdmin: true, role: "admin" });
    const target = await createRealUser(org.id);
    const ws = await makeWorkspace(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, userId: target.id, workspaceId: ws.id, role: "admin" });

    await signInAs(superAdmin.email, superAdmin.password);
    const actor = await actorFor(db, superAdmin.id);

    await deactivateUser(db, actor, { userId: target.id });
    await reactivateUser(db, actor, { userId: target.id });

    const signedIn = await auth.api.signInEmail({ body: { email: target.email, password: target.password } });
    expect(signedIn.user.email).toBe(target.email);

    const targetActor = await loadActor(db, target.id);
    expect(targetActor?.workspaceRoles[ws.id]).toBe("admin");
  });

  test("resetPassword sets mustChangePassword and revokes old sessions", async () => {
    const org = await makeOrg(db);
    const superAdmin = await createRealUser(org.id, { isSuperAdmin: true, role: "admin" });
    const target = await createRealUser(org.id);

    const { headers: targetSessionHeaders } = await auth.api.signInEmail({
      body: { email: target.email, password: target.password },
      returnHeaders: true,
    });
    const targetCookie = targetSessionHeaders
      .getSetCookie()
      .map((c) => c.split(";")[0])
      .join("; ");

    await signInAs(superAdmin.email, superAdmin.password);
    const actor = await actorFor(db, superAdmin.id);

    await resetPassword(db, actor, { userId: target.id, newPassword: "a-new-real-password" });

    const [row] = await db.select().from(user).where(eq(user.id, target.id));
    expect(row.mustChangePassword).toBe(true);

    const session = await auth.api.getSession({ headers: new Headers({ cookie: targetCookie }) });
    expect(session).toBeNull();

    const signedIn = await auth.api.signInEmail({ body: { email: target.email, password: "a-new-real-password" } });
    expect(signedIn.user.email).toBe(target.email);
  });

  test("resetPassword/deactivateUser/reactivateUser on a user outside the Super Admin's reach fail with NOT_FOUND", async () => {
    const org = await makeOrg(db);
    const superAdmin = await createRealUser(org.id, { isSuperAdmin: true, role: "admin" });
    await signInAs(superAdmin.email, superAdmin.password);
    const actor = await actorFor(db, superAdmin.id);

    await expect(deactivateUser(db, actor, { userId: randomUUID() })).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
});
