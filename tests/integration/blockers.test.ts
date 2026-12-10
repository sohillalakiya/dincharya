import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { workItemLink } from "@/lib/links";
import { db } from "@/server/db";
import { blockers, notifications } from "@/server/db/schema";
import { raiseBlocker, resolveBlocker } from "@/server/services/blockers";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

/** A project with a raiser (Asha, member), two leads (Leo, Mia) and a third plain member (Ravi), one work item reported by Asha. */
async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team", timezone: "Asia/Kolkata" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const asha = await makeUser(db, { orgId: org.id, name: "Asha" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: asha.id, role: "member" });
  const leo = await makeUser(db, { orgId: org.id, name: "Leo" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: leo.id, role: "lead" });
  const mia = await makeUser(db, { orgId: org.id, name: "Mia" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: mia.id, role: "lead" });
  const ravi = await makeUser(db, { orgId: org.id, name: "Ravi" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: ravi.id, role: "member" });
  const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: asha.id, number: 1 });
  return { org, ws, project, asha, leo, mia, ravi, item };
}

async function blockerRow(id: string) {
  const [row] = await db.select().from(blockers).where(eq(blockers.id, id));
  return row;
}

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

describe("raiseBlocker", () => {
  test("a project with leads Leo and Mia: Asha raises, each lead gets one blocker_raised notification linking to the work item", async () => {
    const { ws, project, asha, leo, mia, item } = await setup();

    const blocker = await raiseBlocker(db, await actorFor(db, asha.id), {
      workItemId: item.id,
      description: "Waiting on API access",
      now: new Date("2026-12-02T10:00:00Z"),
    });

    const rows = await db.select().from(notifications).where(eq(notifications.type, "blocker_raised"));
    expect(rows).toHaveLength(2);
    expect(rows.map((r) => r.recipientId).sort()).toEqual([leo.id, mia.id].sort());
    for (const row of rows) {
      expect(row.link).toBe(workItemLink(ws.slug, project.key, item.number));
      expect(row.payload).toMatchObject({
        blockerId: blocker.id,
        workItemId: item.id,
        title: item.title,
        actorName: "Asha",
        excerpt: "Waiting on API access",
      });
    }
  });

  test("a project with no lead alerts the workspace's active admins instead", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, { orgId: org.id, slug: "no-lead-team" });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "NOL" });
    const reporter = await makeUser(db, { orgId: org.id, name: "Reporter" });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: reporter.id, role: "member" });
    const admin = await makeUser(db, { orgId: org.id, name: "Admin" });
    await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: admin.id, role: "admin" });
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: reporter.id, number: 1 });

    await raiseBlocker(db, await actorFor(db, reporter.id), {
      workItemId: item.id,
      description: "Blocked on design",
      now: new Date("2026-12-02T10:00:00Z"),
    });

    const rows = await db.select().from(notifications).where(eq(notifications.type, "blocker_raised"));
    expect(rows).toHaveLength(1);
    expect(rows[0]?.recipientId).toBe(admin.id);
  });

  test("a project whose only lead raises the blocker notifies nobody (self-notification is suppressed)", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, { orgId: org.id, slug: "solo-lead-team" });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "SOL" });
    const lead = await makeUser(db, { orgId: org.id, name: "Lead" });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: lead.id, role: "lead" });
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: lead.id, number: 1 });

    await raiseBlocker(db, await actorFor(db, lead.id), {
      workItemId: item.id,
      description: "Blocked on review",
      now: new Date("2026-12-02T10:00:00Z"),
    });

    const rows = await db.select().from(notifications).where(eq(notifications.type, "blocker_raised"));
    expect(rows).toHaveLength(0);
  });

  test("raised at 2026-12-02T20:00Z in an Asia/Kolkata workspace has raised_on 2026-12-03", async () => {
    const { asha, item } = await setup();

    const blocker = await raiseBlocker(db, await actorFor(db, asha.id), {
      workItemId: item.id,
      description: "Blocked",
      now: new Date("2026-12-02T20:00:00Z"),
    });

    expect(blocker.raisedOn).toBe("2026-12-03");
  });

  test("a description of 1 001 characters gives VALIDATION", async () => {
    const { asha, item } = await setup();

    await expect(
      raiseBlocker(db, await actorFor(db, asha.id), {
        workItemId: item.id,
        description: "x".repeat(1001),
        now: new Date("2026-12-02T10:00:00Z"),
      }),
    ).rejects.toMatchObject({ code: "VALIDATION" });
  });
});

describe("resolveBlocker", () => {
  test("Ravi (member, not the raiser) resolving gives NOT_FOUND; Leo (a lead) can resolve it and Asha is notified", async () => {
    const { asha, leo, ravi, item } = await setup();
    const blocker = await raiseBlocker(db, await actorFor(db, asha.id), {
      workItemId: item.id,
      description: "Waiting on API access",
      now: new Date("2026-12-02T10:00:00Z"),
    });

    await expect(
      resolveBlocker(db, await actorFor(db, ravi.id), { blockerId: blocker.id, now: new Date("2026-12-02T11:00:00Z") }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
    expect((await blockerRow(blocker.id)).resolvedAt).toBeNull();

    const resolved = await resolveBlocker(db, await actorFor(db, leo.id), {
      blockerId: blocker.id,
      now: new Date("2026-12-02T12:00:00Z"),
    });
    expect(resolved.resolvedBy).toBe(leo.id);
    expect(resolved.resolvedAt).not.toBeNull();

    const rows = await db.select().from(notifications).where(eq(notifications.type, "blocker_resolved"));
    expect(rows).toHaveLength(1);
    expect(rows[0]?.recipientId).toBe(asha.id);
    expect(rows[0]?.payload).toMatchObject({ workItemId: item.id, title: item.title, actorName: "Leo" });
  });

  test("the raiser resolving their own blocker gets no blocker_resolved notification", async () => {
    const { asha, item } = await setup();
    const blocker = await raiseBlocker(db, await actorFor(db, asha.id), {
      workItemId: item.id,
      description: "Waiting on API access",
      now: new Date("2026-12-02T10:00:00Z"),
    });

    await resolveBlocker(db, await actorFor(db, asha.id), { blockerId: blocker.id, now: new Date("2026-12-02T12:00:00Z") });

    const rows = await db.select().from(notifications).where(eq(notifications.type, "blocker_resolved"));
    expect(rows).toHaveLength(0);
  });

  test("resolving an already-resolved blocker gives VALIDATION", async () => {
    const { asha, leo, item } = await setup();
    const blocker = await raiseBlocker(db, await actorFor(db, asha.id), {
      workItemId: item.id,
      description: "Waiting on API access",
      now: new Date("2026-12-02T10:00:00Z"),
    });
    await resolveBlocker(db, await actorFor(db, leo.id), { blockerId: blocker.id, now: new Date("2026-12-02T12:00:00Z") });

    await expect(
      resolveBlocker(db, await actorFor(db, leo.id), { blockerId: blocker.id, now: new Date("2026-12-02T13:00:00Z") }),
    ).rejects.toMatchObject({ code: "VALIDATION" });
  });
});
