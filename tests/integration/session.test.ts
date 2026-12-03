import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { loadActor } from "@/server/session";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkspace } from "../helpers/factories";

describe("loadActor", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  test("includes active memberships and leaves out ones with removed_at set", async () => {
    const org = await makeOrg(db);
    const u = await makeUser(db, { orgId: org.id, mustChangePassword: true });
    const activeWs = await makeWorkspace(db, { orgId: org.id });
    const removedWs = await makeWorkspace(db, { orgId: org.id });
    const activeProject = await makeProject(db, { orgId: org.id, workspaceId: activeWs.id });
    const removedProject = await makeProject(db, { orgId: org.id, workspaceId: activeWs.id });

    await makeMember(db, { orgId: org.id, userId: u.id, workspaceId: activeWs.id, role: "admin" });
    await makeMember(db, { orgId: org.id, userId: u.id, workspaceId: removedWs.id, removedAt: new Date() });
    await makeMember(db, { orgId: org.id, userId: u.id, projectId: activeProject.id, role: "lead" });
    await makeMember(db, { orgId: org.id, userId: u.id, projectId: removedProject.id, removedAt: new Date() });

    expect(await actorFor(db, u.id)).toEqual({
      userId: u.id,
      orgId: org.id,
      isSuperAdmin: false,
      mustChangePassword: true,
      workspaceRoles: { [activeWs.id]: "admin" },
      projectRoles: { [activeProject.id]: "lead" },
    });
  });

  test("returns null for a banned user", async () => {
    const org = await makeOrg(db);
    const u = await makeUser(db, { orgId: org.id, banned: true });

    expect(await loadActor(db, u.id)).toBeNull();
  });
});
