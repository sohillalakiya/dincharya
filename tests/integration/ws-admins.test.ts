import { and, eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { assertCan, can } from "@/server/authz";
import { db } from "@/server/db";
import { projectMembers, user, workspaceMembers } from "@/server/db/schema";
import { AppError } from "@/server/result";
import { addWorkspaceMember, removeWorkspaceMember } from "@/server/services/memberships";
import { createWsAdmin, setWorkspaceRole } from "@/server/services/users";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkspace } from "../helpers/factories";

describe("ws-admins", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  describe("createWsAdmin", () => {
    test("a new email gets a new user with mustChangePassword true and the workspace admin role", async () => {
      const org = await makeOrg(db);
      const superAdmin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
      const ws = await makeWorkspace(db, { orgId: org.id });
      const actor = await actorFor(db, superAdmin.id);

      const { userId } = await createWsAdmin(db, actor, {
        workspaceId: ws.id,
        name: "Wendy Admin",
        email: "Wendy@Demo.test",
        tempPassword: "a-temp-password",
      });

      const [row] = await db.select().from(user).where(eq(user.id, userId));
      expect(row.email).toBe("wendy@demo.test");
      expect(row.mustChangePassword).toBe(true);
      expect(row.isSuperAdmin).toBe(false);

      const [member] = await db
        .select()
        .from(workspaceMembers)
        .where(and(eq(workspaceMembers.workspaceId, ws.id), eq(workspaceMembers.userId, userId)));
      expect(member.role).toBe("admin");
      expect(member.removedAt).toBeNull();
    });

    test("repeating it with the same email (any case) links the same user instead of creating another", async () => {
      const org = await makeOrg(db);
      const superAdmin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
      const wsA = await makeWorkspace(db, { orgId: org.id });
      const wsB = await makeWorkspace(db, { orgId: org.id });
      const actor = await actorFor(db, superAdmin.id);

      const first = await createWsAdmin(db, actor, {
        workspaceId: wsA.id,
        name: "Wendy Admin",
        email: "Wendy@Demo.test",
        tempPassword: "a-temp-password",
      });
      const second = await createWsAdmin(db, actor, {
        workspaceId: wsB.id,
        name: "Wendy Admin",
        email: "wendy@demo.test",
        tempPassword: "another-temp-password",
      });

      expect(second.userId).toBe(first.userId);

      const rows = await db.select().from(user).where(eq(user.email, "wendy@demo.test"));
      expect(rows).toHaveLength(1);

      const memberships = await db
        .select()
        .from(workspaceMembers)
        .where(eq(workspaceMembers.userId, first.userId));
      expect(memberships).toHaveLength(2);
      expect(memberships.every((m) => m.role === "admin")).toBe(true);
    });

    test("a non-Super-Admin actor fails with NOT_FOUND", async () => {
      const org = await makeOrg(db);
      const wsAdminUser = await makeUser(db, { orgId: org.id });
      const ws = await makeWorkspace(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: wsAdminUser.id, workspaceId: ws.id, role: "admin" });
      const actor = await actorFor(db, wsAdminUser.id);

      await expect(
        createWsAdmin(db, actor, { workspaceId: ws.id, name: "X", email: "x@demo.test", tempPassword: "a-temp-password" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
    });
  });

  describe("createWsAdmin scope (ISSUES.md B6)", () => {
    test("a workspace or an existing account in another organisation is NOT_FOUND; the email is trimmed", async () => {
      const org = await makeOrg(db);
      const other = await makeOrg(db);
      const superAdmin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
      const actor = await actorFor(db, superAdmin.id);
      const ws = await makeWorkspace(db, { orgId: org.id, slug: "ours" });
      const theirWs = await makeWorkspace(db, { orgId: other.id, slug: "theirs" });
      const outsider = await makeUser(db, { orgId: other.id, email: "outsider@other.test" });
      const insider = await makeUser(db, { orgId: org.id, email: "insider@demo.test" });

      await expect(
        createWsAdmin(db, actor, { workspaceId: theirWs.id, name: "X", email: "new@demo.test", tempPassword: "a-temp-password" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
      await expect(
        createWsAdmin(db, actor, { workspaceId: ws.id, name: "X", email: "outsider@other.test", tempPassword: "a-temp-password" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
      const [stillOutside] = await db.select().from(workspaceMembers).where(eq(workspaceMembers.userId, outsider.id));
      expect(stillOutside).toBeUndefined();

      const { userId } = await createWsAdmin(db, actor, { workspaceId: ws.id, name: "X", email: "  Insider@Demo.test ", tempPassword: "a-temp-password" });
      expect(userId).toBe(insider.id);
    });
  });

  describe("setWorkspaceRole", () => {
    test("demoting clears workspace.manage but keeps project memberships", async () => {
      const org = await makeOrg(db);
      const superAdmin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
      const target = await makeUser(db, { orgId: org.id });
      const ws = await makeWorkspace(db, { orgId: org.id });
      const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id });
      await makeMember(db, { orgId: org.id, userId: target.id, workspaceId: ws.id, role: "admin" });
      await makeMember(db, { orgId: org.id, userId: target.id, projectId: project.id, role: "member" });
      const actor = await actorFor(db, superAdmin.id);

      await setWorkspaceRole(db, actor, { workspaceId: ws.id, userId: target.id, role: "member" });

      const targetActor = await actorFor(db, target.id);
      expect(targetActor.workspaceRoles[ws.id]).toBe("member");
      expect(can(targetActor, "workspace.manage", { type: "workspace", workspaceId: ws.id })).toBe(false);
      // The settings layout runs this same check, so the demoted user's settings pages give NOT_FOUND.
      expect(() => assertCan(targetActor, "workspace.manage", { type: "workspace", workspaceId: ws.id })).toThrow(
        expect.objectContaining({ code: "NOT_FOUND" }),
      );

      const [projectMembership] = await db
        .select()
        .from(projectMembers)
        .where(and(eq(projectMembers.projectId, project.id), eq(projectMembers.userId, target.id)));
      expect(projectMembership.removedAt).toBeNull();
      expect(projectMembership.role).toBe("member");
    });

    test("the Super Admin cannot demote themselves", async () => {
      const org = await makeOrg(db);
      const superAdmin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
      const ws = await makeWorkspace(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: superAdmin.id, workspaceId: ws.id, role: "admin" });
      const actor = await actorFor(db, superAdmin.id);

      await expect(
        setWorkspaceRole(db, actor, { workspaceId: ws.id, userId: superAdmin.id, role: "member" }),
      ).rejects.toMatchObject({ code: "VALIDATION" });
    });

    test("a non-Super-Admin actor fails with NOT_FOUND", async () => {
      const org = await makeOrg(db);
      const wsAdminUser = await makeUser(db, { orgId: org.id });
      const target = await makeUser(db, { orgId: org.id });
      const ws = await makeWorkspace(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: wsAdminUser.id, workspaceId: ws.id, role: "admin" });
      await makeMember(db, { orgId: org.id, userId: target.id, workspaceId: ws.id, role: "admin" });
      const actor = await actorFor(db, wsAdminUser.id);

      await expect(
        setWorkspaceRole(db, actor, { workspaceId: ws.id, userId: target.id, role: "member" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
    });
  });

  describe("setWorkspaceRole: a WS admin promotes", () => {
    async function wsAdminSetup() {
      const org = await makeOrg(db);
      const ws = await makeWorkspace(db, { orgId: org.id });
      const other = await makeWorkspace(db, { orgId: org.id });
      const wsAdminUser = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: wsAdminUser.id, workspaceId: ws.id, role: "admin" });
      return { org, ws, other, actor: await actorFor(db, wsAdminUser.id) };
    }

    test("a WS admin makes a plain member of their workspace an admin", async () => {
      const { org, ws, actor } = await wsAdminSetup();
      const target = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: target.id, workspaceId: ws.id, role: "member" });

      await setWorkspaceRole(db, actor, { workspaceId: ws.id, userId: target.id, role: "admin" });

      expect((await actorFor(db, target.id)).workspaceRoles[ws.id]).toBe("admin");
    });

    test("a WS admin cannot promote in another workspace, promote the Super Admin, or demote anyone", async () => {
      const { org, ws, other, actor } = await wsAdminSetup();
      const elsewhere = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: elsewhere.id, workspaceId: other.id, role: "member" });
      const superAdmin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
      await makeMember(db, { orgId: org.id, userId: superAdmin.id, workspaceId: ws.id, role: "member" });
      const plain = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: plain.id, workspaceId: ws.id, role: "member" });

      await expect(
        setWorkspaceRole(db, actor, { workspaceId: other.id, userId: elsewhere.id, role: "admin" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
      await expect(
        setWorkspaceRole(db, actor, { workspaceId: ws.id, userId: superAdmin.id, role: "admin" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
      // Even "member" for a member is the Super Admin's call: a WS admin never sets that direction.
      await expect(
        setWorkspaceRole(db, actor, { workspaceId: ws.id, userId: plain.id, role: "member" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
    });
  });

  describe("removeWorkspaceMember / addWorkspaceMember", () => {
    test("removing then adding again keeps one row with removed_at null and a newer joined_at", async () => {
      const org = await makeOrg(db);
      const target = await makeUser(db, { orgId: org.id });
      const ws = await makeWorkspace(db, { orgId: org.id });
      const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id });
      const original = await makeMember(db, {
        orgId: org.id,
        userId: target.id,
        workspaceId: ws.id,
        role: "member",
        joinedAt: new Date("2020-01-01T00:00:00Z"),
      });
      await makeMember(db, { orgId: org.id, userId: target.id, projectId: project.id, role: "member" });

      await db.transaction((tx) => removeWorkspaceMember(tx, { workspaceId: ws.id, userId: target.id }));

      const [removedWsRow] = await db.select().from(workspaceMembers).where(eq(workspaceMembers.id, original.id));
      expect(removedWsRow.removedAt).not.toBeNull();
      const [removedProjectRow] = await db
        .select()
        .from(projectMembers)
        .where(and(eq(projectMembers.projectId, project.id), eq(projectMembers.userId, target.id)));
      expect(removedProjectRow.removedAt).not.toBeNull();

      await db.transaction((tx) => addWorkspaceMember(tx, { workspaceId: ws.id, userId: target.id, role: "admin" }));

      const rows = await db
        .select()
        .from(workspaceMembers)
        .where(and(eq(workspaceMembers.workspaceId, ws.id), eq(workspaceMembers.userId, target.id)));
      expect(rows).toHaveLength(1);
      expect(rows[0].id).toBe(original.id);
      expect(rows[0].removedAt).toBeNull();
      expect(rows[0].role).toBe("admin");
      expect(rows[0].joinedAt.getTime()).toBeGreaterThan(new Date("2020-01-01T00:00:00Z").getTime());
    });

    test("addWorkspaceMember for a workspace that doesn't exist fails with NOT_FOUND", async () => {
      const org = await makeOrg(db);
      const target = await makeUser(db, { orgId: org.id });

      await expect(
        db.transaction((tx) =>
          addWorkspaceMember(tx, { workspaceId: "00000000-0000-0000-0000-000000000000", userId: target.id, role: "member" }),
        ),
      ).rejects.toThrow(AppError);
    });

    test("removeWorkspaceMember leaves active memberships in other workspaces alone", async () => {
      const org = await makeOrg(db);
      const target = await makeUser(db, { orgId: org.id });
      const wsA = await makeWorkspace(db, { orgId: org.id });
      const wsB = await makeWorkspace(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: target.id, workspaceId: wsA.id, role: "member" });
      const memberB = await makeMember(db, { orgId: org.id, userId: target.id, workspaceId: wsB.id, role: "member" });

      await db.transaction((tx) => removeWorkspaceMember(tx, { workspaceId: wsA.id, userId: target.id }));

      const [rowB] = await db.select().from(workspaceMembers).where(eq(workspaceMembers.id, memberB.id));
      expect(rowB.removedAt).toBeNull();
    });
  });
});
