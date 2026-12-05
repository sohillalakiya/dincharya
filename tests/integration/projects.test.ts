import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { projects } from "@/server/db/schema";
import { getProjectByKey, listProjects } from "@/server/queries/projects";
import { archiveProject, createProject, renameProject, unarchiveProject } from "@/server/services/projects";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkspace } from "../helpers/factories";

async function setup() {
  const org = await makeOrg(db);
  const superAdmin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "alpha" });
  return { org, superAdmin, ws, actor: await actorFor(db, superAdmin.id) };
}

describe("projects", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  describe("createProject", () => {
    test("creates WEB with next_item_number 1; a second WEB in the same workspace is a CONFLICT; WEB elsewhere works", async () => {
      const { org, ws, actor } = await setup();
      const other = await makeWorkspace(db, { orgId: org.id });

      const created = await createProject(db, actor, { workspaceId: ws.id, name: "Website", key: "WEB" });
      expect(created.key).toBe("WEB");
      expect(created.nextItemNumber).toBe(1);
      expect(created.archivedAt).toBeNull();

      await expect(createProject(db, actor, { workspaceId: ws.id, name: "Again", key: "WEB" })).rejects.toMatchObject({
        code: "CONFLICT",
        message: "A project with this key already exists in this workspace",
      });

      const elsewhere = await createProject(db, actor, { workspaceId: other.id, name: "Website", key: "WEB" });
      expect(elsewhere.key).toBe("WEB");
    });

    test("a lower-case key is rejected with VALIDATION, not upper-cased", async () => {
      const { ws, actor } = await setup();
      await expect(createProject(db, actor, { workspaceId: ws.id, name: "Website", key: "web" })).rejects.toMatchObject({
        code: "VALIDATION",
      });
      expect(await db.select().from(projects)).toHaveLength(0);
    });

    test("a workspace admin can create a project in their workspace", async () => {
      const { org, ws } = await setup();
      const admin = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: admin.id, role: "admin" });
      const created = await createProject(db, await actorFor(db, admin.id), { workspaceId: ws.id, name: "Docs", key: "DOCS" });
      expect(created.workspaceId).toBe(ws.id);
    });

    test("a member calling createProject gets NOT_FOUND", async () => {
      const { org, ws } = await setup();
      const member = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: member.id });
      await expect(
        createProject(db, await actorFor(db, member.id), { workspaceId: ws.id, name: "Website", key: "WEB" }),
      ).rejects.toMatchObject({ code: "NOT_FOUND" });
    });

    test("a workspace in another org gets NOT_FOUND", async () => {
      const { actor } = await setup();
      const otherOrg = await makeOrg(db);
      const foreign = await makeWorkspace(db, { orgId: otherOrg.id });
      await expect(createProject(db, actor, { workspaceId: foreign.id, name: "Website", key: "WEB" })).rejects.toMatchObject({
        code: "NOT_FOUND",
      });
    });
  });

  describe("renameProject", () => {
    test("changes the name and keeps the key", async () => {
      const { org, ws, actor } = await setup();
      const p = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
      const renamed = await renameProject(db, actor, { projectId: p.id, name: "  New site  " });
      expect(renamed.name).toBe("New site");
      expect(renamed.key).toBe("WEB");
    });

    test("a rename input carrying a key does not change the key", async () => {
      const { org, ws, actor } = await setup();
      const p = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
      await renameProject(db, actor, { projectId: p.id, name: "X", key: "OTHER" } as never);
      const [row] = await db.select().from(projects).where(eq(projects.id, p.id));
      expect(row.key).toBe("WEB");
    });

    test("a member gets NOT_FOUND; a project in another org gets NOT_FOUND", async () => {
      const { org, ws, actor } = await setup();
      const p = await makeProject(db, { orgId: org.id, workspaceId: ws.id });
      const member = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: member.id });
      await expect(renameProject(db, await actorFor(db, member.id), { projectId: p.id, name: "X" })).rejects.toMatchObject({
        code: "NOT_FOUND",
      });

      const otherOrg = await makeOrg(db);
      const otherWs = await makeWorkspace(db, { orgId: otherOrg.id });
      const foreign = await makeProject(db, { orgId: otherOrg.id, workspaceId: otherWs.id });
      await expect(renameProject(db, actor, { projectId: foreign.id, name: "X" })).rejects.toMatchObject({ code: "NOT_FOUND" });
    });
  });

  describe("archiveProject / unarchiveProject", () => {
    test("archive sets archived_at, un-archive clears it", async () => {
      const { org, ws, actor } = await setup();
      const p = await makeProject(db, { orgId: org.id, workspaceId: ws.id });

      const archived = await archiveProject(db, actor, { projectId: p.id });
      expect(archived.archivedAt).toBeInstanceOf(Date);
      const [row] = await db.select().from(projects).where(eq(projects.id, p.id));
      expect(row.archivedAt).not.toBeNull();

      const restored = await unarchiveProject(db, actor, { projectId: p.id });
      expect(restored.archivedAt).toBeNull();
    });

    test("a member gets NOT_FOUND", async () => {
      const { org, ws } = await setup();
      const p = await makeProject(db, { orgId: org.id, workspaceId: ws.id });
      const member = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: member.id });
      await expect(archiveProject(db, await actorFor(db, member.id), { projectId: p.id })).rejects.toMatchObject({
        code: "NOT_FOUND",
      });
    });
  });

  describe("getProjectByKey", () => {
    test("a user who is not a project member and not a WS admin gets NOT_FOUND", async () => {
      const { org, ws } = await setup();
      await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
      const outsider = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: outsider.id });
      await expect(getProjectByKey(db, await actorFor(db, outsider.id), "alpha", "WEB")).rejects.toMatchObject({
        code: "NOT_FOUND",
      });
    });

    test("project members, WS admins and the Super Admin can load it; unknown slug or key is NOT_FOUND", async () => {
      const { org, ws, actor } = await setup();
      const p = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
      const member = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: member.id });
      await makeMember(db, { orgId: org.id, projectId: p.id, userId: member.id });
      const admin = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: admin.id, role: "admin" });

      for (const a of [await actorFor(db, member.id), await actorFor(db, admin.id), actor]) {
        expect((await getProjectByKey(db, a, "alpha", "WEB")).id).toBe(p.id);
      }
      // It carries the workspace's timezone, so pages can show times in the workspace's local time.
      expect((await getProjectByKey(db, actor, "alpha", "WEB")).workspaceTimezone).toBe(ws.timezone);
      await expect(getProjectByKey(db, actor, "alpha", "NOPE")).rejects.toMatchObject({ code: "NOT_FOUND" });
      await expect(getProjectByKey(db, actor, "missing", "WEB")).rejects.toMatchObject({ code: "NOT_FOUND" });
    });
  });

  describe("listProjects", () => {
    test("lists name, key, lead names, active member count and archived state, ordered by name", async () => {
      const { org, ws, actor } = await setup();
      const b = await makeProject(db, { orgId: org.id, workspaceId: ws.id, name: "Beta", key: "BET" });
      const a = await makeProject(db, { orgId: org.id, workspaceId: ws.id, name: "Alpha", key: "ALP", archivedAt: new Date() });
      const lead = await makeUser(db, { orgId: org.id, name: "Lena Lead" });
      const m1 = await makeUser(db, { orgId: org.id });
      const gone = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, projectId: b.id, userId: lead.id, role: "lead" });
      await makeMember(db, { orgId: org.id, projectId: b.id, userId: m1.id });
      await makeMember(db, { orgId: org.id, projectId: b.id, userId: gone.id, removedAt: new Date() });

      const rows = await listProjects(db, actor, ws.id);
      expect(rows.map((r) => r.key)).toEqual(["ALP", "BET"]);
      expect(rows[0]).toMatchObject({ id: a.id, memberCount: 0, leadNames: [] });
      expect(rows[0].archivedAt).not.toBeNull();
      expect(rows[1]).toMatchObject({ name: "Beta", memberCount: 2, leadNames: ["Lena Lead"], archivedAt: null });
    });

    test("a member gets NOT_FOUND", async () => {
      const { org, ws } = await setup();
      const member = await makeUser(db, { orgId: org.id });
      await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: member.id });
      await expect(listProjects(db, await actorFor(db, member.id), ws.id)).rejects.toMatchObject({ code: "NOT_FOUND" });
    });
  });
});
