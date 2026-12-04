import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { getBoardSummary } from "@/server/board/summary";
import { workItems } from "@/server/db/schema";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

/** A WEB project (Asia/Kolkata) with Asha (member) and Leo (lead), plus Wendy as a workspace admin (not a project member). */
async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, {
    orgId: org.id,
    slug: "web-team",
    timezone: "Asia/Kolkata",
    workingDays: [1, 2, 3, 4, 5],
    planDueTime: "10:30",
    eodDueTime: "19:00",
  });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const joinedAt = new Date("2026-01-01T00:00:00Z");
  const asha = await makeUser(db, { orgId: org.id, name: "Asha" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: asha.id, role: "member", joinedAt });
  const leo = await makeUser(db, { orgId: org.id, name: "Leo" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: leo.id, role: "lead", joinedAt });
  const wendy = await makeUser(db, { orgId: org.id, name: "Wendy" });
  await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: wendy.id, role: "admin", joinedAt });
  return { org, ws, project, asha, leo, wendy };
}

const NOW = new Date("2026-12-02T13:31:00Z"); // Wednesday, after 19:00 IST EOD-due

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

describe("getBoardSummary", () => {
  test("a plain member (Asha) sees only her own row (project-board #8)", async () => {
    const { asha, leo } = await setup();

    const rows = await getBoardSummary(db, await actorFor(db, asha.id), { wsSlug: "web-team", key: "WEB", now: NOW });

    expect(rows).toHaveLength(1);
    expect(rows[0]?.userId).toBe(asha.id);
    expect(rows.find((r) => r.userId === leo.id)).toBeUndefined();
  });

  test("the project's lead (Leo) sees every member's row (project-board #8)", async () => {
    const { asha, leo } = await setup();

    const rows = await getBoardSummary(db, await actorFor(db, leo.id), { wsSlug: "web-team", key: "WEB", now: NOW });

    expect(rows.map((r) => r.userId).sort()).toEqual([asha.id, leo.id].sort());
  });

  test("a workspace admin (Wendy), not herself a project member, sees every member's row (project-board #8)", async () => {
    const { asha, leo, wendy } = await setup();

    const rows = await getBoardSummary(db, await actorFor(db, wendy.id), { wsSlug: "web-team", key: "WEB", now: NOW });

    expect(rows.map((r) => r.userId).sort()).toEqual([asha.id, leo.id].sort());
    expect(rows.find((r) => r.userId === wendy.id)).toBeUndefined();
  });

  test("an item completed in range then reopened (completedAt cleared) is not counted", async () => {
    const { ws, project, asha, leo } = await setup();
    const item = await makeWorkItem(db, { orgId: ws.orgId, projectId: project.id, reporterId: asha.id, assigneeId: asha.id, number: 1 });
    await db.update(workItems).set({ completedAt: new Date("2026-11-20T10:00:00Z") }).where(eq(workItems.id, item.id));

    const leoActor = await actorFor(db, leo.id);
    const withCompletion = await getBoardSummary(db, leoActor, { wsSlug: "web-team", key: "WEB", now: NOW });
    expect(withCompletion.find((r) => r.userId === asha.id)?.workItemsCompleted).toBe(1);

    await db.update(workItems).set({ completedAt: null }).where(eq(workItems.id, item.id));

    const reopened = await getBoardSummary(db, leoActor, { wsSlug: "web-team", key: "WEB", now: NOW });
    expect(reopened.find((r) => r.userId === asha.id)?.workItemsCompleted).toBe(0);
  });

  test("a member of project B asking for project A's summary gets NOT_FOUND (project-board #1)", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, { orgId: org.id, slug: "two-team" });
    await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "AAA" });
    const projectB = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "BBB" });
    const outsider = await makeUser(db, { orgId: org.id, name: "Outsider" });
    await makeMember(db, { orgId: org.id, projectId: projectB.id, userId: outsider.id, role: "member" });

    await expect(
      getBoardSummary(db, await actorFor(db, outsider.id), { wsSlug: "two-team", key: "AAA", now: NOW }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
});
