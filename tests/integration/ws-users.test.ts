import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { projectMembers, user, workspaceMembers } from "@/server/db/schema";
import { listWorkspaceMembers, searchUsersToAdd } from "@/server/queries/workspace-members";
import { listSwitcher } from "@/server/queries/switcher";
import { getWorkspaceBySlug } from "@/server/queries/workspaces";
import {
  addExistingUser,
  createUser,
  deactivateUser,
  reactivateUser,
  removeFromWorkspace,
  resetPassword,
} from "@/server/services/users";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkspace } from "../helpers/factories";

/** An org with workspaces A and B and a WS admin of A (a plain `user` row with no Better Auth role). */
async function setup() {
  const org = await makeOrg(db);
  const wsA = await makeWorkspace(db, { orgId: org.id, name: "A" });
  const wsB = await makeWorkspace(db, { orgId: org.id, name: "B" });
  const adminUser = await makeUser(db, { orgId: org.id, name: "Admin of A" });
  await makeMember(db, { orgId: org.id, userId: adminUser.id, workspaceId: wsA.id, role: "admin" });
  const actor = await actorFor(db, adminUser.id);
  return { org, wsA, wsB, adminUser, actor };
}

function membershipsOf(userId: string) {
  return db.select().from(workspaceMembers).where(eq(workspaceMembers.userId, userId));
}

describe("ws-users", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  describe("createUser", () => {
    test("a WS admin creates a user with mustChangePassword true and an active member row", async () => {
      const { wsA, actor } = await setup();

      const result = await createUser(db, actor, {
        workspaceId: wsA.id,
        name: "  Nina New  ",
        email: "Nina@Demo.test",
        tempPassword: "a-temp-password",
      });

      expect(result.created).toBe(true);
      const [row] = await db.select().from(user).where(eq(user.id, result.userId));
      expect(row.email).toBe("nina@demo.test");
      expect(row.name).toBe("Nina New");
      expect(row.mustChangePassword).toBe(true);
      expect(row.isSuperAdmin).toBe(false);

      const memberships = await membershipsOf(result.userId);
      expect(memberships).toHaveLength(1);
      expect(memberships[0].workspaceId).toBe(wsA.id);
      expect(memberships[0].role).toBe("member");
      expect(memberships[0].removedAt).toBeNull();
    });

    test("an email already in the org is linked: no new account, password and roles unchanged", async () => {
      const { org, wsA, wsB, actor } = await setup();
      const existing = await auth.api.createUser({
        body: { email: "old@demo.test", password: "the-original-password", name: "Old", data: { orgId: org.id } },
      });
      await makeMember(db, { orgId: org.id, userId: existing.user.id, workspaceId: wsB.id, role: "admin" });

      const result = await createUser(db, actor, {
        workspaceId: wsA.id,
        name: "Old",
        email: "OLD@demo.test",
        tempPassword: "a-different-password",
      });

      expect(result).toEqual({ userId: existing.user.id, created: false });
      const signedIn = await auth.api.signInEmail({
        body: { email: "old@demo.test", password: "the-original-password" },
      });
      expect(signedIn.user.id).toBe(existing.user.id);
      const memberships = await membershipsOf(existing.user.id);
      expect(memberships.find((m) => m.workspaceId === wsA.id)?.role).toBe("member");
      expect(memberships.find((m) => m.workspaceId === wsB.id)?.role).toBe("admin");
    });

    test("an email from another org gives NOT_FOUND and links nothing", async () => {
      const { wsA, actor } = await setup();
      const otherOrg = await makeOrg(db);
      const outsider = await makeUser(db, { orgId: otherOrg.id, email: "out@demo.test" });

      await expect(
        createUser(db, actor, {
          workspaceId: wsA.id,
          name: "Out",
          email: "out@demo.test",
          tempPassword: "a-temp-password",
        }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
      expect(await membershipsOf(outsider.id)).toHaveLength(0);
    });

    test("a member of the workspace cannot create users (NOT_FOUND)", async () => {
      const { org, wsA } = await setup();
      const member = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: member.id, workspaceId: wsA.id, role: "member" });

      await expect(
        createUser(db, await actorFor(db, member.id), {
          workspaceId: wsA.id,
          name: "X",
          email: "x@demo.test",
          tempPassword: "a-temp-password",
        }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
    });
  });

  describe("addExistingUser", () => {
    test("an email from another workspace is linked: one user with that email, two memberships", async () => {
      const { org, wsA, wsB, actor } = await setup();
      const other = await makeUser(db, { orgId: org.id, email: "bea@demo.test" });
      await makeMember(db, { orgId: org.id, userId: other.id, workspaceId: wsB.id, role: "member" });

      await addExistingUser(db, actor, { workspaceId: wsA.id, email: "Bea@Demo.test" });

      const users = await db.select().from(user).where(eq(user.email, "bea@demo.test"));
      expect(users).toHaveLength(1);
      const memberships = await membershipsOf(other.id);
      expect(memberships).toHaveLength(2);
      expect(memberships.every((m) => m.removedAt === null)).toBe(true);
    });

    test("a removed membership (even a removed admin) is restored as member with a newer joined_at", async () => {
      const { org, wsA, actor } = await setup();
      const returning = await makeUser(db, { orgId: org.id, email: "back@demo.test" });
      const oldJoinedAt = new Date("2020-01-01T00:00:00Z");
      const original = await makeMember(db, {
        orgId: org.id,
        userId: returning.id,
        workspaceId: wsA.id,
        role: "admin",
        joinedAt: oldJoinedAt,
        removedAt: new Date("2021-01-01T00:00:00Z"),
      });

      await addExistingUser(db, actor, { workspaceId: wsA.id, email: "back@demo.test" });

      const memberships = await membershipsOf(returning.id);
      expect(memberships).toHaveLength(1);
      expect(memberships[0].id).toBe(original.id);
      expect(memberships[0].removedAt).toBeNull();
      expect(memberships[0].role).toBe("member");
      expect(memberships[0].joinedAt.getTime()).toBeGreaterThan(oldJoinedAt.getTime());
    });

    test("linking an active admin of the same workspace changes nothing: the role stays admin", async () => {
      const { org, wsA, actor } = await setup();
      const otherAdmin = await makeUser(db, { orgId: org.id, email: "admin2@demo.test" });
      const original = await makeMember(db, {
        orgId: org.id,
        userId: otherAdmin.id,
        workspaceId: wsA.id,
        role: "admin",
      });

      await addExistingUser(db, actor, { workspaceId: wsA.id, email: "admin2@demo.test" });

      const memberships = await membershipsOf(otherAdmin.id);
      expect(memberships).toHaveLength(1);
      expect(memberships[0].role).toBe("admin");
      expect(memberships[0].removedAt).toBeNull();
      expect(memberships[0].joinedAt.getTime()).toBe(original.joinedAt.getTime());
    });

    test("an email from another org gives NOT_FOUND and links nothing", async () => {
      const { wsA, actor } = await setup();
      const otherOrg = await makeOrg(db);
      const outsider = await makeUser(db, { orgId: otherOrg.id, email: "out@demo.test" });

      await expect(addExistingUser(db, actor, { workspaceId: wsA.id, email: "out@demo.test" })).rejects.toMatchObject({
        code: "NOT_FOUND",
        message: "No account with this email",
      });
      expect(await membershipsOf(outsider.id)).toHaveLength(0);
    });

    test("an unknown email fails with NOT_FOUND", async () => {
      const { wsA, actor } = await setup();

      await expect(addExistingUser(db, actor, { workspaceId: wsA.id, email: "nobody@demo.test" })).rejects.toMatchObject(
        { code: "NOT_FOUND", message: "No account with this email" },
      );
    });
  });

  describe("role on create and add", () => {
    test("createUser with role admin makes the new user an admin of the workspace; default is member", async () => {
      const { wsA, actor } = await setup();

      const asAdmin = await createUser(db, actor, {
        workspaceId: wsA.id,
        name: "Ada",
        email: "ada@demo.test",
        tempPassword: "a-temp-password",
        role: "admin",
      });
      const asDefault = await createUser(db, actor, {
        workspaceId: wsA.id,
        name: "Max",
        email: "max@demo.test",
        tempPassword: "a-temp-password",
      });

      expect((await membershipsOf(asAdmin.userId))[0].role).toBe("admin");
      expect((await membershipsOf(asDefault.userId))[0].role).toBe("member");
    });

    test("addExistingUser with role admin promotes; with member it never demotes an active admin", async () => {
      const { org, wsA, wsB, actor } = await setup();
      const bea = await makeUser(db, { orgId: org.id, email: "bea@demo.test" });
      await makeMember(db, { orgId: org.id, userId: bea.id, workspaceId: wsB.id, role: "member" });
      const already = await makeUser(db, { orgId: org.id, email: "already@demo.test" });
      await makeMember(db, { orgId: org.id, userId: already.id, workspaceId: wsA.id, role: "admin" });

      await addExistingUser(db, actor, { workspaceId: wsA.id, email: "bea@demo.test", role: "admin" });
      await addExistingUser(db, actor, { workspaceId: wsA.id, email: "already@demo.test", role: "member" });

      const beaInA = (await membershipsOf(bea.id)).find((m) => m.workspaceId === wsA.id);
      expect(beaInA?.role).toBe("admin");
      // Her other workspace is untouched.
      expect((await membershipsOf(bea.id)).find((m) => m.workspaceId === wsB.id)?.role).toBe("member");
      expect((await membershipsOf(already.id))[0].role).toBe("admin");
    });
  });

  describe("searchUsersToAdd", () => {
    test("suggests org accounts by name or email, leaving out people already active in the workspace", async () => {
      const { org, wsA, wsB, actor } = await setup();
      const bea = await makeUser(db, { orgId: org.id, name: "Bea Bose", email: "bea@demo.test" });
      await makeMember(db, { orgId: org.id, userId: bea.id, workspaceId: wsB.id });
      const already = await makeUser(db, { orgId: org.id, name: "Bea Member", email: "member@demo.test" });
      await makeMember(db, { orgId: org.id, userId: already.id, workspaceId: wsA.id });
      const removed = await makeUser(db, { orgId: org.id, name: "Bea Gone", email: "gone@demo.test" });
      await makeMember(db, { orgId: org.id, userId: removed.id, workspaceId: wsA.id, removedAt: new Date() });
      const otherOrg = await makeOrg(db);
      await makeUser(db, { orgId: otherOrg.id, name: "Bea Outside", email: "outside@demo.test" });

      const byName = await searchUsersToAdd(db, actor, { workspaceId: wsA.id, q: "bea" });
      // Bea from B, and Bea Gone (adding her back restores the membership); not the active member,
      // not the other org's account.
      expect(byName.map((u) => u.email)).toEqual(["bea@demo.test", "gone@demo.test"]);

      const byEmail = await searchUsersToAdd(db, actor, { workspaceId: wsA.id, q: "GONE@" });
      expect(byEmail).toEqual([{ name: "Bea Gone", email: "gone@demo.test", deactivated: false }]);
    });

    test("LIKE wildcards typed into the box match only themselves; a blank query suggests nobody", async () => {
      const { org, wsA, actor } = await setup();
      await makeUser(db, { orgId: org.id, name: "Cara", email: "cara@demo.test" });

      expect(await searchUsersToAdd(db, actor, { workspaceId: wsA.id, q: "%" })).toEqual([]);
      expect(await searchUsersToAdd(db, actor, { workspaceId: wsA.id, q: "c_ra" })).toEqual([]);
      expect(await searchUsersToAdd(db, actor, { workspaceId: wsA.id, q: "   " })).toEqual([]);
    });

    test("only someone who may add users to the workspace can search it", async () => {
      const { org, wsA, wsB, actor } = await setup();
      await makeUser(db, { orgId: org.id, name: "Dev", email: "dev@demo.test" });
      const plain = await makeUser(db, { orgId: org.id, name: "Plain" });
      await makeMember(db, { orgId: org.id, userId: plain.id, workspaceId: wsA.id });

      await expect(
        searchUsersToAdd(db, await actorFor(db, plain.id), { workspaceId: wsA.id, q: "dev" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
      // A WS admin of A is not one of B.
      await expect(searchUsersToAdd(db, actor, { workspaceId: wsB.id, q: "dev" })).rejects.toMatchObject({
        code: "NOT_FOUND",
      });
    });
  });

  describe("reset and deactivate by a WS admin (users-and-auth #4)", () => {
    test("another WS admin, the Super Admin and a user in A and B give NOT_FOUND; a plain user only in A works", async () => {
      const { org, wsA, wsB, actor } = await setup();
      const otherAdmin = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: otherAdmin.id, workspaceId: wsA.id, role: "admin" });
      const superAdmin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
      await makeMember(db, { orgId: org.id, userId: superAdmin.id, workspaceId: wsA.id, role: "member" });
      const inAAndB = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: inAAndB.id, workspaceId: wsA.id, role: "member" });
      await makeMember(db, { orgId: org.id, userId: inAAndB.id, workspaceId: wsB.id, role: "member" });
      const onlyInA = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: onlyInA.id, workspaceId: wsA.id, role: "member" });

      for (const target of [otherAdmin, superAdmin, inAAndB]) {
        await expect(
          resetPassword(db, actor, { userId: target.id, newPassword: "a-new-password" }),
        ).rejects.toMatchObject({ code: "NOT_FOUND" });
        await expect(deactivateUser(db, actor, { userId: target.id })).rejects.toMatchObject({ code: "NOT_FOUND" });
      }

      await resetPassword(db, actor, { userId: onlyInA.id, newPassword: "a-new-password" });
      await deactivateUser(db, actor, { userId: onlyInA.id });
      const [deactivated] = await db.select().from(user).where(eq(user.id, onlyInA.id));
      expect(deactivated.mustChangePassword).toBe(true);
      expect(deactivated.banned).toBe(true);

      await reactivateUser(db, actor, { userId: onlyInA.id });
      const [reactivated] = await db.select().from(user).where(eq(user.id, onlyInA.id));
      expect(reactivated.banned).toBe(false);
    });
  });

  describe("removeFromWorkspace", () => {
    test("sets removed_at on the workspace row and its projects only; the workspace disappears for the user", async () => {
      const { org, wsA, wsB, actor } = await setup();
      const target = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: target.id, workspaceId: wsA.id, role: "member" });
      await makeMember(db, { orgId: org.id, userId: target.id, workspaceId: wsB.id, role: "member" });
      const projectA = await makeProject(db, { orgId: org.id, workspaceId: wsA.id });
      const projectB = await makeProject(db, { orgId: org.id, workspaceId: wsB.id });
      await makeMember(db, { orgId: org.id, userId: target.id, projectId: projectA.id, role: "member" });
      await makeMember(db, { orgId: org.id, userId: target.id, projectId: projectB.id, role: "member" });

      await removeFromWorkspace(db, actor, { workspaceId: wsA.id, userId: target.id });

      const memberships = await membershipsOf(target.id);
      expect(memberships.find((m) => m.workspaceId === wsA.id)?.removedAt).not.toBeNull();
      expect(memberships.find((m) => m.workspaceId === wsB.id)?.removedAt).toBeNull();
      const projectRows = await db.select().from(projectMembers).where(eq(projectMembers.userId, target.id));
      expect(projectRows.find((p) => p.projectId === projectA.id)?.removedAt).not.toBeNull();
      expect(projectRows.find((p) => p.projectId === projectB.id)?.removedAt).toBeNull();

      const targetActor = await actorFor(db, target.id);
      const switcher = await listSwitcher(db, targetActor);
      expect(switcher.map((s) => s.workspace.id)).toEqual([wsB.id]);
      await expect(getWorkspaceBySlug(db, targetActor, wsA.slug)).rejects.toMatchObject({ code: "NOT_FOUND" });
    });

    test("a WS admin removing themselves gets VALIDATION", async () => {
      const { wsA, adminUser, actor } = await setup();

      await expect(removeFromWorkspace(db, actor, { workspaceId: wsA.id, userId: adminUser.id })).rejects.toMatchObject(
        { code: "VALIDATION", message: "You cannot remove yourself. Ask the Super Admin." },
      );
    });

    test("a WS admin cannot remove another WS admin, and a user with no active membership is NOT_FOUND", async () => {
      const { org, wsA, actor } = await setup();
      const otherAdmin = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: otherAdmin.id, workspaceId: wsA.id, role: "admin" });
      const removed = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: removed.id, workspaceId: wsA.id, removedAt: new Date() });

      await expect(
        removeFromWorkspace(db, actor, { workspaceId: wsA.id, userId: otherAdmin.id }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
      await expect(removeFromWorkspace(db, actor, { workspaceId: wsA.id, userId: removed.id })).rejects.toMatchObject({
        code: "NOT_FOUND",
      });
    });
  });

  describe("listWorkspaceMembers", () => {
    test("lists active members by name with their projects here, status and the flags can() allows", async () => {
      const { org, wsA, wsB, adminUser, actor } = await setup();
      const plain = await makeUser(db, { orgId: org.id, name: "Bea", banned: true });
      await makeMember(db, { orgId: org.id, userId: plain.id, workspaceId: wsA.id, role: "member" });
      const inAAndB = await makeUser(db, { orgId: org.id, name: "Cal" });
      await makeMember(db, { orgId: org.id, userId: inAAndB.id, workspaceId: wsA.id, role: "member" });
      await makeMember(db, { orgId: org.id, userId: inAAndB.id, workspaceId: wsB.id, role: "member" });
      const gone = await makeUser(db, { orgId: org.id, name: "Dee" });
      await makeMember(db, { orgId: org.id, userId: gone.id, workspaceId: wsA.id, removedAt: new Date() });
      const projectA = await makeProject(db, { orgId: org.id, workspaceId: wsA.id, name: "Site", key: "WEB" });
      const projectB = await makeProject(db, { orgId: org.id, workspaceId: wsB.id, name: "App", key: "APP" });
      await makeMember(db, { orgId: org.id, userId: plain.id, projectId: projectA.id, role: "lead" });
      await makeMember(db, { orgId: org.id, userId: plain.id, projectId: projectB.id, role: "member" });

      const rows = await listWorkspaceMembers(db, actor, wsA.id);

      expect(rows.map((r) => r.name)).toEqual(["Admin of A", "Bea", "Cal"]);
      const [self, bea, cal] = rows;
      expect(self).toMatchObject({ userId: adminUser.id, role: "admin", canManage: false, canRemove: false });
      expect(bea).toMatchObject({
        status: "deactivated",
        projects: [{ key: "WEB", name: "Site", role: "lead", archived: false }],
        canManage: true,
        canRemove: true,
      });
      expect(cal).toMatchObject({ status: "active", projects: [], canManage: false, canRemove: true });
    });

    test("a member of the workspace gets NOT_FOUND", async () => {
      const { org, wsA } = await setup();
      const member = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: member.id, workspaceId: wsA.id, role: "member" });

      await expect(listWorkspaceMembers(db, await actorFor(db, member.id), wsA.id)).rejects.toMatchObject({
        code: "NOT_FOUND",
      });
    });
  });
});
