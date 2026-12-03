import { and, eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { projectMembers } from "@/server/db/schema";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkspace } from "../helpers/factories";
import { addMemberToProject, removeProjectMember, setProjectRole } from "@/server/services/memberships";
import { loadActor } from "@/server/session";

async function setup() {
  const org = await makeOrg(db);
  const superAdmin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "alpha" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  return { org, superAdmin, ws, project, actor: await actorFor(db, superAdmin.id) };
}

describe("project members", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  describe("addMemberToProject", () => {
    test("a user added as lead gets projectRoles[projectId] = 'lead' in loadActor", async () => {
      const { org, ws, project, actor } = await setup();
      const target = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: target.id });

      await addMemberToProject(db, actor, { projectId: project.id, userId: target.id, role: "lead" });

      const targetActor = await actorFor(db, target.id);
      expect(targetActor.projectRoles[project.id]).toBe("lead");
    });

    test("adding a user whose workspace membership was removed restores it", async () => {
      const { org, ws, project, actor } = await setup();
      const target = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: target.id, removedAt: new Date() });

      await addMemberToProject(db, actor, { projectId: project.id, userId: target.id, role: "member" });

      const targetActor = await actorFor(db, target.id);
      expect(targetActor.workspaceRoles[ws.id]).toBe("member");
      expect(targetActor.projectRoles[project.id]).toBe("member");
    });

    test("adding a user with no workspace membership at all creates one as a plain member", async () => {
      const { org, project, ws, actor } = await setup();
      const target = await makeUser(db, { orgId: org.id });

      await addMemberToProject(db, actor, { projectId: project.id, userId: target.id, role: "member" });

      const targetActor = await actorFor(db, target.id);
      expect(targetActor.workspaceRoles[ws.id]).toBe("member");
    });

    test("adding a user who is already an active workspace admin leaves their workspace role alone", async () => {
      const { org, ws, project, actor } = await setup();
      const target = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: target.id, role: "admin" });

      await addMemberToProject(db, actor, { projectId: project.id, userId: target.id, role: "member" });

      const targetActor = await actorFor(db, target.id);
      expect(targetActor.workspaceRoles[ws.id]).toBe("admin");
    });

    test("removing then re-adding a project member: 1 row, removed_at null, newer joined_at", async () => {
      const { org, ws, project, actor } = await setup();
      const target = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: target.id });
      const original = await makeMember(db, {
        orgId: org.id,
        projectId: project.id,
        userId: target.id,
        role: "member",
        joinedAt: new Date("2020-01-01T00:00:00Z"),
      });

      await removeProjectMember(db, actor, { projectId: project.id, userId: target.id });
      await addMemberToProject(db, actor, { projectId: project.id, userId: target.id, role: "lead" });

      const rows = await db
        .select()
        .from(projectMembers)
        .where(and(eq(projectMembers.projectId, project.id), eq(projectMembers.userId, target.id)));
      expect(rows).toHaveLength(1);
      expect(rows[0].id).toBe(original.id);
      expect(rows[0].removedAt).toBeNull();
      expect(rows[0].role).toBe("lead");
      expect(rows[0].joinedAt.getTime()).toBeGreaterThan(new Date("2020-01-01T00:00:00Z").getTime());
    });

    test("a member calling addMemberToProject gets NOT_FOUND", async () => {
      const { org, ws, project } = await setup();
      const member = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: member.id });
      const target = await makeUser(db, { orgId: org.id });

      await expect(
        addMemberToProject(db, await actorFor(db, member.id), { projectId: project.id, userId: target.id, role: "member" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
    });

    test("a target user outside the actor's org gets NOT_FOUND", async () => {
      const { project, actor } = await setup();
      const otherOrg = await makeOrg(db);
      const foreign = await makeUser(db, { orgId: otherOrg.id });

      await expect(
        addMemberToProject(db, actor, { projectId: project.id, userId: foreign.id, role: "member" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
    });

    test("a project in another org gets NOT_FOUND", async () => {
      const { actor } = await setup();
      const otherOrg = await makeOrg(db);
      const otherWs = await makeWorkspace(db, { orgId: otherOrg.id });
      const foreignProject = await makeProject(db, { orgId: otherOrg.id, workspaceId: otherWs.id });
      const target = await makeUser(db, { orgId: otherOrg.id });

      await expect(
        addMemberToProject(db, actor, { projectId: foreignProject.id, userId: target.id, role: "member" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
    });
  });

  describe("setProjectRole", () => {
    test("promotes a member to lead", async () => {
      const { org, ws, project, actor } = await setup();
      const target = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: target.id });
      await makeMember(db, { orgId: org.id, projectId: project.id, userId: target.id, role: "member" });

      await setProjectRole(db, actor, { projectId: project.id, userId: target.id, role: "lead" });

      const targetActor = await actorFor(db, target.id);
      expect(targetActor.projectRoles[project.id]).toBe("lead");
    });

    test("demoting the last lead is allowed", async () => {
      const { org, ws, project, actor } = await setup();
      const lead = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: lead.id });
      await makeMember(db, { orgId: org.id, projectId: project.id, userId: lead.id, role: "lead" });

      await expect(setProjectRole(db, actor, { projectId: project.id, userId: lead.id, role: "member" })).resolves.not.toThrow();
    });

    test("no active membership gets NOT_FOUND", async () => {
      const { org, project, actor } = await setup();
      const target = await makeUser(db, { orgId: org.id });

      await expect(setProjectRole(db, actor, { projectId: project.id, userId: target.id, role: "lead" })).rejects.toMatchObject({
        code: "NOT_FOUND",
      });
    });

    test("a member calling setProjectRole gets NOT_FOUND", async () => {
      const { org, ws, project } = await setup();
      const member = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: member.id });
      const target = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: target.id });
      await makeMember(db, { orgId: org.id, projectId: project.id, userId: target.id, role: "member" });

      await expect(
        setProjectRole(db, await actorFor(db, member.id), { projectId: project.id, userId: target.id, role: "lead" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
    });
  });

  describe("removeProjectMember", () => {
    test("sets removed_at and does not touch the workspace membership", async () => {
      const { org, ws, project, actor } = await setup();
      const target = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: target.id });
      await makeMember(db, { orgId: org.id, projectId: project.id, userId: target.id, role: "member" });

      await removeProjectMember(db, actor, { projectId: project.id, userId: target.id });

      const [row] = await db
        .select()
        .from(projectMembers)
        .where(and(eq(projectMembers.projectId, project.id), eq(projectMembers.userId, target.id)));
      expect(row.removedAt).not.toBeNull();

      const targetActor = await loadActor(db, target.id);
      expect(targetActor?.workspaceRoles[ws.id]).toBe("member");
      expect(targetActor?.projectRoles[project.id]).toBeUndefined();
    });

    test("removing the last lead of a project is allowed", async () => {
      const { org, ws, project, actor } = await setup();
      const lead = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: lead.id });
      await makeMember(db, { orgId: org.id, projectId: project.id, userId: lead.id, role: "lead" });

      await expect(removeProjectMember(db, actor, { projectId: project.id, userId: lead.id })).resolves.not.toThrow();
    });

    test("no active membership gets NOT_FOUND", async () => {
      const { org, project, actor } = await setup();
      const target = await makeUser(db, { orgId: org.id });

      await expect(removeProjectMember(db, actor, { projectId: project.id, userId: target.id })).rejects.toMatchObject({
        code: "NOT_FOUND",
      });
    });

    test("a member calling removeProjectMember gets NOT_FOUND", async () => {
      const { org, ws, project } = await setup();
      const member = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: member.id });
      const target = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: target.id });
      await makeMember(db, { orgId: org.id, projectId: project.id, userId: target.id, role: "member" });

      await expect(
        removeProjectMember(db, await actorFor(db, member.id), { projectId: project.id, userId: target.id }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
    });
  });
});
