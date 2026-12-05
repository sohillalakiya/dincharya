import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { workspaces } from "@/server/db/schema";
import { getWorkspaceBySlug, listWorkspaceAdmins, listWorkspaces } from "@/server/queries/workspaces";
import { AppError } from "@/server/result";
import { createWorkspace, updateWorkspace } from "@/server/services/workspaces";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkspace } from "../helpers/factories";

describe("workspaces", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  describe("createWorkspace", () => {
    test("a second workspace with the same slug in the same org fails with CONFLICT", async () => {
      const org = await makeOrg(db);
      const admin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
      const actor = await actorFor(db, admin.id);

      await createWorkspace(db, actor, { name: "Web Team", slug: "web-team" });

      await expect(createWorkspace(db, actor, { name: "Web Team Two", slug: "web-team" })).rejects.toMatchObject({
        code: "CONFLICT",
      });
    });

    test("plan-due at or after EOD-due fails with VALIDATION", async () => {
      const org = await makeOrg(db);
      const admin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
      const actor = await actorFor(db, admin.id);

      await expect(
        createWorkspace(db, actor, {
          name: "Web Team",
          slug: "web-team",
          planDueTime: "19:00",
          eodDueTime: "10:30",
        }),
      ).rejects.toMatchObject({ code: "VALIDATION" });
    });

    test("a WS admin (not Super Admin) fails with NOT_FOUND, not FORBIDDEN", async () => {
      const org = await makeOrg(db);
      const wsAdminUser = await makeUser(db, { orgId: org.id });
      const otherWs = await makeWorkspace(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, userId: wsAdminUser.id, workspaceId: otherWs.id, role: "admin" });
      const actor = await actorFor(db, wsAdminUser.id);

      await expect(createWorkspace(db, actor, { name: "Web Team", slug: "web-team" })).rejects.toMatchObject({
        code: "NOT_FOUND",
      });
    });

    test("applies the default schedule when the input omits it", async () => {
      const org = await makeOrg(db);
      const admin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
      const actor = await actorFor(db, admin.id);

      const ws = await createWorkspace(db, actor, { name: "Web Team", slug: "web-team" });

      expect(ws).toMatchObject({
        timezone: "Asia/Kolkata",
        workingDays: [1, 2, 3, 4, 5],
        planDueTime: "10:30",
        eodDueTime: "19:00",
      });
    });
  });

  describe("updateWorkspace", () => {
    test("a slug key in the input leaves the slug unchanged", async () => {
      const org = await makeOrg(db);
      const admin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
      const ws = await makeWorkspace(db, { orgId: org.id, name: "Web Team", slug: "web-team" });
      const actor = await actorFor(db, admin.id);

      await updateWorkspace(db, actor, {
        workspaceId: ws.id,
        name: "Website Team",
        slug: "sneaky-slug",
        timezone: "Asia/Kolkata",
        workingDays: [1, 2, 3, 4, 5],
        planDueTime: "10:30",
        eodDueTime: "19:00",
      });

      const [row] = await db.select().from(workspaces).where(eq(workspaces.id, ws.id));
      expect(row.slug).toBe("web-team");
      expect(row.name).toBe("Website Team");
    });
  });

  describe("getWorkspaceBySlug", () => {
    test("a workspace the actor is not a member of fails with NOT_FOUND", async () => {
      const org = await makeOrg(db);
      const user = await makeUser(db, { orgId: org.id });
      const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team" });
      const actor = await actorFor(db, user.id);

      await expect(getWorkspaceBySlug(db, actor, ws.slug)).rejects.toThrow(AppError);
      await expect(getWorkspaceBySlug(db, actor, ws.slug)).rejects.toMatchObject({ code: "NOT_FOUND" });
    });

    test("a member of the workspace can read it", async () => {
      const org = await makeOrg(db);
      const user = await makeUser(db, { orgId: org.id });
      const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team" });
      await makeMember(db, { orgId: org.id, userId: user.id, workspaceId: ws.id, role: "member" });
      const actor = await actorFor(db, user.id);

      const result = await getWorkspaceBySlug(db, actor, ws.slug);

      expect(result.id).toBe(ws.id);
    });
  });

  describe("listWorkspaceAdmins", () => {
    test("lists only active admins, with name, email, banned and mustChangePassword", async () => {
      const org = await makeOrg(db);
      const ws = await makeWorkspace(db, { orgId: org.id });
      const admin = await makeUser(db, {
        orgId: org.id,
        name: "Wendy Admin",
        email: "wendy@demo.test",
        banned: true,
        mustChangePassword: true,
      });
      await makeMember(db, { orgId: org.id, userId: admin.id, workspaceId: ws.id, role: "admin" });

      const member = await makeUser(db, { orgId: org.id, name: "Mallory Member" });
      await makeMember(db, { orgId: org.id, userId: member.id, workspaceId: ws.id, role: "member" });

      const removedAdmin = await makeUser(db, { orgId: org.id, name: "Removed Admin" });
      await makeMember(db, {
        orgId: org.id,
        userId: removedAdmin.id,
        workspaceId: ws.id,
        role: "admin",
        removedAt: new Date(),
      });

      const admins = await listWorkspaceAdmins(db, ws.id);

      expect(admins).toHaveLength(1);
      expect(admins[0]).toMatchObject({
        userId: admin.id,
        name: "Wendy Admin",
        email: "wendy@demo.test",
        banned: true,
        mustChangePassword: true,
      });
    });
  });
  describe("listWorkspaces", () => {
    test("counts each workspace's active projects and active members, in the actor's org only", async () => {
      const org = await makeOrg(db);
      const admin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
      const actor = await actorFor(db, admin.id);

      const web = await makeWorkspace(db, { orgId: org.id, name: "Web Team" });
      await makeProject(db, { orgId: org.id, workspaceId: web.id });
      await makeProject(db, { orgId: org.id, workspaceId: web.id });
      await makeProject(db, { orgId: org.id, workspaceId: web.id, archivedAt: new Date() });
      for (const removedAt of [null, null, new Date()]) {
        const u = await makeUser(db, { orgId: org.id });
        await makeMember(db, { orgId: org.id, userId: u.id, workspaceId: web.id, removedAt });
      }
      await makeWorkspace(db, { orgId: org.id, name: "Empty Team" });

      const otherOrg = await makeOrg(db);
      await makeWorkspace(db, { orgId: otherOrg.id, name: "Elsewhere" });

      const list = await listWorkspaces(db, actor);
      expect(list.map((w) => [w.name, w.projectCount, w.memberCount])).toEqual([
        ["Empty Team", 0, 0],
        ["Web Team", 2, 2],
      ]);
    });
  });
});
