import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { listSwitcher } from "@/server/queries/switcher";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkspace } from "../helpers/factories";

describe("listSwitcher", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  test("the Super Admin sees every workspace", async () => {
    const org = await makeOrg(db);
    const admin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
    const wsA = await makeWorkspace(db, { orgId: org.id, name: "Web Team" });
    const wsB = await makeWorkspace(db, { orgId: org.id, name: "Mobile Team" });
    await makeProject(db, { orgId: org.id, workspaceId: wsA.id, name: "Site" });
    await makeProject(db, { orgId: org.id, workspaceId: wsB.id, name: "App" });

    const result = await listSwitcher(db, await actorFor(db, admin.id));

    expect(result.map((r) => r.workspace.id).sort()).toEqual([wsA.id, wsB.id].sort());
    const wsAResult = result.find((r) => r.workspace.id === wsA.id);
    expect(wsAResult?.projects).toHaveLength(1);
  });

  test("a user sees only workspaces with an active membership", async () => {
    const org = await makeOrg(db);
    const user = await makeUser(db, { orgId: org.id });
    const memberWs = await makeWorkspace(db, { orgId: org.id, name: "Mine" });
    const otherWs = await makeWorkspace(db, { orgId: org.id, name: "Not mine" });
    const removedWs = await makeWorkspace(db, { orgId: org.id, name: "Used to be mine" });
    await makeMember(db, { orgId: org.id, userId: user.id, workspaceId: memberWs.id, role: "member" });
    await makeMember(db, {
      orgId: org.id,
      userId: user.id,
      workspaceId: removedWs.id,
      removedAt: new Date(),
    });

    const result = await listSwitcher(db, await actorFor(db, user.id));

    expect(result.map((r) => r.workspace.id)).toEqual([memberWs.id]);
    expect(result.some((r) => r.workspace.id === otherWs.id)).toBe(false);
    expect(result.some((r) => r.workspace.id === removedWs.id)).toBe(false);
  });

  test("a plain project member sees only their own project, not siblings in the same workspace", async () => {
    const org = await makeOrg(db);
    const user = await makeUser(db, { orgId: org.id });
    const ws = await makeWorkspace(db, { orgId: org.id, name: "Shared" });
    const p1 = await makeProject(db, { orgId: org.id, workspaceId: ws.id, name: "P1" });
    const p2 = await makeProject(db, { orgId: org.id, workspaceId: ws.id, name: "P2" });
    await makeMember(db, { orgId: org.id, userId: user.id, projectId: p1.id, role: "member" });

    const result = await listSwitcher(db, await actorFor(db, user.id));

    const wsResult = result.find((r) => r.workspace.id === ws.id);
    expect(wsResult?.projects.map((p) => p.id)).toEqual([p1.id]);
    expect(wsResult?.projects.some((p) => p.id === p2.id)).toBe(false);
  });

  test("canManage is true only for the workspaces the actor can manage", async () => {
    const org = await makeOrg(db);
    const user = await makeUser(db, { orgId: org.id });
    const superAdmin = await makeUser(db, { orgId: org.id, isSuperAdmin: true });
    const adminWs = await makeWorkspace(db, { orgId: org.id, name: "Admin here" });
    const memberWs = await makeWorkspace(db, { orgId: org.id, name: "Member here" });
    await makeMember(db, { orgId: org.id, userId: user.id, workspaceId: adminWs.id, role: "admin" });
    await makeMember(db, { orgId: org.id, userId: user.id, workspaceId: memberWs.id, role: "member" });

    const result = await listSwitcher(db, await actorFor(db, user.id));
    expect(result.find((r) => r.workspace.id === adminWs.id)?.canManage).toBe(true);
    expect(result.find((r) => r.workspace.id === memberWs.id)?.canManage).toBe(false);

    const superResult = await listSwitcher(db, await actorFor(db, superAdmin.id));
    expect(superResult.every((r) => r.canManage)).toBe(true);
  });

  test("archived projects are listed with an archived mark", async () => {
    const org = await makeOrg(db);
    const admin = await makeUser(db, { orgId: org.id });
    const ws = await makeWorkspace(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, userId: admin.id, workspaceId: ws.id, role: "admin" });
    const active = await makeProject(db, { orgId: org.id, workspaceId: ws.id, name: "Active" });
    const archived = await makeProject(db, {
      orgId: org.id,
      workspaceId: ws.id,
      name: "Archived",
      archivedAt: new Date(),
    });

    const result = await listSwitcher(db, await actorFor(db, admin.id));

    const projects = result.find((r) => r.workspace.id === ws.id)?.projects ?? [];
    expect(projects.find((p) => p.id === active.id)?.archivedAt).toBeNull();
    expect(projects.find((p) => p.id === archived.id)?.archivedAt).not.toBeNull();
  });
});
