import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { account, user, workspaceMembers } from "@/server/db/schema";
import { listSuperAdmins } from "@/server/queries/workspaces";
import { createWsAdmin, grantSuperAdmin, resetPassword, revokeSuperAdmin } from "@/server/services/users";
import { loadActor } from "@/server/session";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeUser, makeWorkspace } from "../helpers/factories";

const PASSWORD = "a-temp-password";

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

/** An org with one Super Admin (Sam) and a workspace with a plain member (Mia). */
async function setup() {
  const org = await makeOrg(db);
  const sam = await makeUser(db, { orgId: org.id, name: "Sam", isSuperAdmin: true, role: "admin" });
  const ws = await makeWorkspace(db, { orgId: org.id });
  const mia = await makeUser(db, { orgId: org.id, name: "Mia", email: "mia@demo.test" });
  await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: mia.id, role: "member" });
  return { org, ws, sam, mia, actor: await actorFor(db, sam.id) };
}

async function userRow(id: string) {
  const [row] = await db.select().from(user).where(eq(user.id, id));
  return row;
}

describe("grantSuperAdmin (user's call, 2026-12-08)", () => {
  test("an existing account is promoted: both flags set, its password and memberships untouched", async () => {
    const { ws, mia, actor } = await setup();
    // Give Mia a password, so we can check it is left alone.
    const wendy = await createWsAdmin(db, actor, { workspaceId: ws.id, name: "Wendy", email: "wendy@demo.test", tempPassword: PASSWORD });
    const [before] = await db.select({ password: account.password }).from(account).where(eq(account.userId, wendy.userId));

    const result = await grantSuperAdmin(db, actor, { name: "ignored", email: "WENDY@demo.test", tempPassword: "another-password" });
    expect(result).toMatchObject({ userId: wendy.userId, name: "Wendy", created: false });

    const row = await userRow(wendy.userId);
    expect(row).toMatchObject({ isSuperAdmin: true, role: "admin" });
    const [after] = await db.select({ password: account.password }).from(account).where(eq(account.userId, wendy.userId));
    expect(after.password).toBe(before.password);
    expect((await loadActor(db, wendy.userId))?.isSuperAdmin).toBe(true);
    expect((await loadActor(db, wendy.userId))?.workspaceRoles).toEqual({ [ws.id]: "admin" });

    const miaResult = await grantSuperAdmin(db, actor, { name: "Mia", email: "mia@demo.test", tempPassword: PASSWORD });
    expect(miaResult.created).toBe(false);
    expect((await userRow(mia.id)).isSuperAdmin).toBe(true);
  });

  test("a new email creates an account that must change its temporary password", async () => {
    const { actor } = await setup();
    const { userId, created } = await grantSuperAdmin(db, actor, { name: "Nora", email: "Nora@Demo.test", tempPassword: PASSWORD });
    expect(created).toBe(true);
    expect(await userRow(userId)).toMatchObject({ email: "nora@demo.test", isSuperAdmin: true, role: "admin", mustChangePassword: true });
  });

  test("someone already a Super Admin gives VALIDATION", async () => {
    const { sam, actor } = await setup();
    const [row] = await db.select({ email: user.email }).from(user).where(eq(user.id, sam.id));
    await expect(grantSuperAdmin(db, actor, { name: "Sam", email: row.email, tempPassword: PASSWORD })).rejects.toMatchObject({
      code: "VALIDATION",
      message: "Already a Super Admin",
    });
  });

  test("an email from another organisation gives NOT_FOUND", async () => {
    const { actor } = await setup();
    const other = await makeOrg(db);
    await makeUser(db, { orgId: other.id, email: "outsider@other.test" });
    await expect(grantSuperAdmin(db, actor, { name: "X", email: "outsider@other.test", tempPassword: PASSWORD })).rejects.toMatchObject({
      code: "NOT_FOUND",
    });
  });

  test("a workspace admin can neither grant nor revoke, nor list Super Admins (NOT_FOUND)", async () => {
    const { ws, sam, mia, actor } = await setup();
    const wendy = await createWsAdmin(db, actor, { workspaceId: ws.id, name: "Wendy", email: "wendy@demo.test", tempPassword: PASSWORD });
    const asWendy = await actorFor(db, wendy.userId);

    await expect(grantSuperAdmin(db, asWendy, { name: "Mia", email: "mia@demo.test", tempPassword: PASSWORD })).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(revokeSuperAdmin(db, asWendy, { userId: sam.id })).rejects.toMatchObject({ code: "NOT_FOUND" });
    await expect(listSuperAdmins(db, asWendy)).rejects.toMatchObject({ code: "NOT_FOUND" });
    expect((await userRow(mia.id)).isSuperAdmin).toBe(false);
  });
});

describe("revokeSuperAdmin (user's call, 2026-12-08)", () => {
  test("clears both flags and keeps the account's workspace roles", async () => {
    const { ws, mia, actor } = await setup();
    await grantSuperAdmin(db, actor, { name: "Mia", email: "mia@demo.test", tempPassword: PASSWORD });

    await revokeSuperAdmin(db, actor, { userId: mia.id });

    expect(await userRow(mia.id)).toMatchObject({ isSuperAdmin: false, role: null });
    const memberships = await db.select().from(workspaceMembers).where(eq(workspaceMembers.userId, mia.id));
    expect(memberships).toMatchObject([{ workspaceId: ws.id, role: "member", removedAt: null }]);
    expect((await listSuperAdmins(db, actor)).map((s) => s.name)).toEqual(["Sam"]);
  });

  test("nobody can remove their own access", async () => {
    const { sam, actor } = await setup();
    await expect(revokeSuperAdmin(db, actor, { userId: sam.id })).rejects.toMatchObject({
      code: "VALIDATION",
      message: "You cannot change your own access",
    });
  });

  test("someone who is not a Super Admin gives NOT_FOUND", async () => {
    const { mia, actor } = await setup();
    await expect(revokeSuperAdmin(db, actor, { userId: mia.id })).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  test("the last active Super Admin can't be removed, even by a deactivated one", async () => {
    const { sam, mia, actor } = await setup();
    await grantSuperAdmin(db, actor, { name: "Mia", email: "mia@demo.test", tempPassword: PASSWORD });
    const asMia = await actorFor(db, mia.id);
    // Sam is deactivated after Mia's actor was loaded: Mia is now the only active Super Admin.
    await db.update(user).set({ banned: true }).where(eq(user.id, sam.id));
    const staleSam = actor;

    await expect(revokeSuperAdmin(db, staleSam, { userId: mia.id })).rejects.toMatchObject({
      code: "VALIDATION",
      message: "The last Super Admin can't be removed",
    });
    // Mia may still remove the deactivated Sam: she stays as the active one.
    await revokeSuperAdmin(db, asMia, { userId: sam.id });
    expect((await userRow(sam.id)).isSuperAdmin).toBe(false);
  });

  test("two Super Admins removing each other at once leave one of them", async () => {
    const { sam, mia, actor } = await setup();
    await grantSuperAdmin(db, actor, { name: "Mia", email: "mia@demo.test", tempPassword: PASSWORD });
    const asMia = await actorFor(db, mia.id);

    const results = await Promise.allSettled([
      revokeSuperAdmin(db, actor, { userId: mia.id }),
      revokeSuperAdmin(db, asMia, { userId: sam.id }),
    ]);

    expect(results.filter((r) => r.status === "fulfilled")).toHaveLength(1);
    const remaining = await db.select({ id: user.id }).from(user).where(eq(user.isSuperAdmin, true));
    expect(remaining).toHaveLength(1);
  });

  test("one Super Admin can reset another's password, so a locked-out one can get back in", async () => {
    const { actor } = await setup();
    const { userId } = await grantSuperAdmin(db, actor, { name: "Nora", email: "nora@demo.test", tempPassword: PASSWORD });
    await db.update(user).set({ mustChangePassword: false }).where(eq(user.id, userId));
    const [before] = await db.select({ password: account.password }).from(account).where(eq(account.userId, userId));

    await resetPassword(db, actor, { userId, newPassword: "a-fresh-temp-password" });

    const [after] = await db.select({ password: account.password }).from(account).where(eq(account.userId, userId));
    expect(after.password).not.toBe(before.password);
    expect((await userRow(userId)).mustChangePassword).toBe(true);
  });
});
