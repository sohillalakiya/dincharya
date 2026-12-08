import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { getTodayView } from "@/server/queries/today";
import { archiveProject, unarchiveProject } from "@/server/services/projects";
import { removeProjectMember } from "@/server/services/memberships";
import { raiseBlocker, resolveBlocker } from "@/server/services/blockers";
import { addEntry, markNoWork, submitPlan } from "@/server/services/day-plans";
import { submitEod } from "@/server/services/eod";
import { setItemTags } from "@/server/services/tags";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeDayPlan, makeEntry, makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

/** A member of WEB with an in-progress item left over from Tuesday's submitted plan, so Wednesday offers it as a suggestion. */
async function setupWithSuggestion() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team", timezone: "Asia/Kolkata" });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const memberUser = await makeUser(db, { orgId: org.id });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: memberUser.id, role: "member" });
  const leftover = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: memberUser.id, assigneeId: memberUser.id, status: "in_progress" });
  const tuesday = await makeDayPlan(db, {
    orgId: org.id,
    userId: memberUser.id,
    projectId: project.id,
    date: "2026-12-01",
    planSubmittedAt: new Date("2026-12-01T04:00:00Z"),
  });
  await makeEntry(db, { orgId: org.id, dayPlanId: tuesday.id, workItemId: leftover.id, position: 0 });
  return { org, project, memberUser, leftover, actor: await actorFor(db, memberUser.id) };
}

describe("getTodayView", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  test("a member of a WEB (Asia/Kolkata) project and a Europe/London project gets each workspace's own local date", async () => {
    const org = await makeOrg(db);
    const web = await makeWorkspace(db, {
      orgId: org.id,
      name: "Web Team",
      slug: "web-team",
      timezone: "Asia/Kolkata",
    });
    const london = await makeWorkspace(db, {
      orgId: org.id,
      name: "London Team",
      slug: "london-team",
      timezone: "Europe/London",
    });
    const webProject = await makeProject(db, { orgId: org.id, workspaceId: web.id, key: "WEB" });
    const londonProject = await makeProject(db, { orgId: org.id, workspaceId: london.id, key: "LON" });
    const memberUser = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: webProject.id, userId: memberUser.id, role: "member" });
    await makeMember(db, { orgId: org.id, projectId: londonProject.id, userId: memberUser.id, role: "member" });

    const actor = await actorFor(db, memberUser.id);
    const now = new Date("2026-12-02T20:00:00Z");

    const view = await getTodayView(db, actor, now);

    expect(view).toHaveLength(2);
    const webSection = view.find((w) => w.workspace.slug === "web-team");
    const londonSection = view.find((w) => w.workspace.slug === "london-team");
    expect(webSection?.workspace.date).toBe("2026-12-03");
    expect(londonSection?.workspace.date).toBe("2026-12-02");
    expect(webSection?.projects).toHaveLength(1);
    expect(webSection?.projects[0]?.project.key).toBe("WEB");
    expect(londonSection?.projects[0]?.project.key).toBe("LON");
  });

  test("an archived project is left out, and shows again after unarchiveProject", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, { orgId: org.id });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "ABC" });
    const adminUser = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: adminUser.id, role: "admin" });
    const memberUser = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: memberUser.id, role: "member" });

    const memberActor = await actorFor(db, memberUser.id);
    const adminActor = await actorFor(db, adminUser.id);
    const now = new Date("2026-12-02T20:00:00Z");

    const before = await getTodayView(db, memberActor, now);
    expect(before).toHaveLength(1);
    expect(before[0]?.projects.map((p) => p.project.key)).toContain("ABC");

    await archiveProject(db, adminActor, { projectId: project.id });
    const archived = await getTodayView(db, memberActor, now);
    expect(archived).toHaveLength(0);

    await unarchiveProject(db, adminActor, { projectId: project.id });
    const restored = await getTodayView(db, memberActor, now);
    expect(restored).toHaveLength(1);
    expect(restored[0]?.projects.map((p) => p.project.key)).toContain("ABC");
  });

  test("a removed project membership is left out", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, { orgId: org.id });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "XYZ" });
    const adminUser = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, workspaceId: ws.id, userId: adminUser.id, role: "admin" });
    const memberUser = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: memberUser.id, role: "member" });

    const now = new Date("2026-12-02T20:00:00Z");
    const beforeActor = await actorFor(db, memberUser.id);
    const before = await getTodayView(db, beforeActor, now);
    expect(before).toHaveLength(1);

    const adminActor = await actorFor(db, adminUser.id);
    await removeProjectMember(db, adminActor, { projectId: project.id, userId: memberUser.id });

    const afterActor = await actorFor(db, memberUser.id);
    const after = await getTodayView(db, afterActor, now);
    expect(after).toHaveLength(0);
  });

  test("a user with no projects gets an empty array", async () => {
    const org = await makeOrg(db);
    const soloUser = await makeUser(db, { orgId: org.id });
    const actor = await actorFor(db, soloUser.id);

    const view = await getTodayView(db, actor, new Date("2026-12-02T20:00:00Z"));
    expect(view).toEqual([]);
  });

  test("an entry's work item with an open blocker reads blocked: true; once resolved it reads false", async () => {
    const org = await makeOrg(db);
    const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team", timezone: "Asia/Kolkata" });
    const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
    const memberUser = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: memberUser.id, role: "member" });
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: memberUser.id });

    const actor = await actorFor(db, memberUser.id);
    const now = new Date("2026-12-02T05:00:00Z");
    await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now });

    const beforeBlocker = await getTodayView(db, actor, now);
    expect(beforeBlocker[0]?.projects[0]?.entries[0]?.blocked).toBe(false);

    const blocker = await raiseBlocker(db, actor, { workItemId: item.id, description: "Blocked", now });
    const afterRaise = await getTodayView(db, actor, now);
    expect(afterRaise[0]?.projects[0]?.entries[0]?.blocked).toBe(true);

    await resolveBlocker(db, actor, { blockerId: blocker.id, now });
    const afterResolve = await getTodayView(db, actor, now);
    expect(afterResolve[0]?.projects[0]?.entries[0]?.blocked).toBe(false);
  });

  test("once today's EOD is in, the project keeps its plan and entries but offers no suggestions, and Yesterday is gone", async () => {
    const { org, project, memberUser, leftover, actor } = await setupWithSuggestion();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: memberUser.id });
    const now = new Date("2026-12-02T05:00:00Z"); // Wednesday 10:30 IST
    await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now });
    await submitPlan(db, actor, { projectId: project.id, now });

    const before = (await getTodayView(db, actor, now))[0]?.projects[0];
    expect(before?.suggestions.map((s) => s.id)).toEqual([leftover.id]);

    const [entry] = before!.entries;
    await submitEod(db, actor, { dayPlanId: before!.dayPlan!.id, rows: [{ entryId: entry.id, status: "done" }], now });

    const after = (await getTodayView(db, actor, now))[0]?.projects[0];
    expect(after?.dayPlan?.eodSubmittedAt).toEqual(now);
    expect(after?.entries.map((e) => e.status)).toEqual(["done"]);
    expect(after?.suggestions).toEqual([]);
  });

  test("a no-work day stays open: it still gets its suggestions", async () => {
    const { project, leftover, actor } = await setupWithSuggestion();
    const now = new Date("2026-12-02T05:00:00Z");
    await markNoWork(db, actor, { projectId: project.id, now });

    const view = (await getTodayView(db, actor, now))[0]?.projects[0];
    expect(view?.dayPlan?.noWork).toBe(true);
    expect(view?.suggestions.map((s) => s.id)).toEqual([leftover.id]);
  });

  test("a past day (user's call, 2026-12-08) reads that day's own plan and entries, with no suggestions or pending yesterday", async () => {
    const { org, project, memberUser, leftover, actor } = await setupWithSuggestion();
    // Another member's plan on the same day must never show.
    const other = await makeUser(db, { orgId: org.id });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: other.id, role: "member" });
    const othersItem = await makeWorkItem(db, { orgId: org.id, projectId: project.id, reporterId: other.id, assigneeId: other.id, title: "Not mine" });
    const othersPlan = await makeDayPlan(db, { orgId: org.id, userId: other.id, projectId: project.id, date: "2026-12-01", planSubmittedAt: new Date("2026-12-01T04:00:00Z") });
    await makeEntry(db, { orgId: org.id, dayPlanId: othersPlan.id, workItemId: othersItem.id, position: 0 });

    // Wednesday, before plan-due: today's view would offer the leftover and Tuesday's pending EOD.
    const now = new Date("2026-12-02T03:00:00Z");
    const view = await getTodayView(db, actor, now, { date: "2026-12-01" });

    expect(view[0].workspace).toMatchObject({ date: "2026-12-01", today: "2026-12-02" });
    const p = view[0].projects[0];
    expect(p.dayPlan).toMatchObject({ planSubmittedAt: new Date("2026-12-01T04:00:00Z"), eodSubmittedAt: null, lateEod: false });
    expect(p.entries.map((e) => e.workItemId)).toEqual([leftover.id]);
    expect(p.suggestions).toEqual([]);
    expect(p.yesterday).toBeNull();
    expect(memberUser.id).toBe(actor.userId);

    // The same call without a date is still today, with its suggestion and pending yesterday.
    const today = await getTodayView(db, actor, now);
    expect(today[0].workspace).toMatchObject({ date: "2026-12-02", today: "2026-12-02" });
    expect(today[0].projects[0].suggestions.map((s) => s.id)).toEqual([leftover.id]);
    expect(today[0].projects[0].yesterday?.date).toBe("2026-12-01");
  });

  test("a suggestion carries the tags its work item was given", async () => {
    const { leftover, actor } = await setupWithSuggestion();
    await setItemTags(db, actor, { workItemId: leftover.id, names: ["ui", "backend"] });

    const view = (await getTodayView(db, actor, new Date("2026-12-02T05:00:00Z")))[0]?.projects[0];
    expect(view?.suggestions[0]?.tags.map((t) => t.name)).toEqual(["backend", "ui"]);
  });
});
