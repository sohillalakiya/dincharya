import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { workItems } from "@/server/db/schema";
import { addEntry } from "@/server/services/day-plans";
import { setItemTags } from "@/server/services/tags";
import { getSuggestions, searchPlannableItems } from "@/server/queries/plannable";
import type { WsClock } from "@/server/time";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import {
  makeDayPlan,
  makeEntry,
  makeMember,
  makeOrg,
  makeProject,
  makeUser,
  makeWorkItem,
  makeWorkspace,
} from "../helpers/factories";

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

async function setup() {
  const org = await makeOrg(db);
  const ws = await makeWorkspace(db, { orgId: org.id, slug: "web-team", workingDays: [1, 2, 3, 4, 5] });
  const project = await makeProject(db, { orgId: org.id, workspaceId: ws.id, key: "WEB" });
  const planner = await makeUser(db, { orgId: org.id, name: "Planner" });
  await makeMember(db, { orgId: org.id, projectId: project.id, userId: planner.id, role: "member" });
  const clock: WsClock = ws;
  return { org, ws, project, planner, actor: await actorFor(db, planner.id), clock };
}

describe("getSuggestions", () => {
  // Monday 2026-12-07; `previousWorkingDay` skips the weekend back to Friday 2026-12-04.
  const MONDAY = "2026-12-07";
  const FRIDAY = "2026-12-04";

  test("Friday's in_progress items planned (and submitted) show as Monday's suggestions", async () => {
    const { org, project, planner, actor, clock } = await setup();
    const item = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: planner.id,
      assigneeId: planner.id,
      status: "in_progress",
      number: 3,
      title: "Fix footer links",
    });
    const fridayPlan = await makeDayPlan(db, {
      orgId: org.id,
      userId: planner.id,
      projectId: project.id,
      date: FRIDAY,
      planSubmittedAt: new Date("2026-12-04T05:00:00Z"),
    });
    await makeEntry(db, { orgId: org.id, dayPlanId: fridayPlan.id, workItemId: item.id, position: 0 });

    const suggestions = await getSuggestions(db, actor, {
      projectId: project.id,
      date: MONDAY,
      ws: clock,
      holidays: new Set<string>(),
    });

    expect(suggestions).toEqual([{ id: item.id, number: 3, title: "Fix footer links", type: "task", tags: [] }]);
  });

  test("an item marked done since Friday is not suggested", async () => {
    const { org, project, planner, actor, clock } = await setup();
    const item = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: planner.id,
      assigneeId: planner.id,
      status: "in_progress",
    });
    const fridayPlan = await makeDayPlan(db, {
      orgId: org.id,
      userId: planner.id,
      projectId: project.id,
      date: FRIDAY,
      planSubmittedAt: new Date("2026-12-04T05:00:00Z"),
    });
    await makeEntry(db, { orgId: org.id, dayPlanId: fridayPlan.id, workItemId: item.id, position: 0 });
    await db.update(workItems).set({ status: "done" }).where(eq(workItems.id, item.id));

    const suggestions = await getSuggestions(db, actor, {
      projectId: project.id,
      date: MONDAY,
      ws: clock,
      holidays: new Set<string>(),
    });

    expect(suggestions).toEqual([]);
  });

  test("an item already in today's plan is not suggested again", async () => {
    const { org, project, planner, actor, clock } = await setup();
    const item = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: planner.id,
      assigneeId: planner.id,
      status: "in_progress",
    });
    const fridayPlan = await makeDayPlan(db, {
      orgId: org.id,
      userId: planner.id,
      projectId: project.id,
      date: FRIDAY,
      planSubmittedAt: new Date("2026-12-04T05:00:00Z"),
    });
    await makeEntry(db, { orgId: org.id, dayPlanId: fridayPlan.id, workItemId: item.id, position: 0 });
    const mondayPlan = await makeDayPlan(db, { orgId: org.id, userId: planner.id, projectId: project.id, date: MONDAY });
    await makeEntry(db, { orgId: org.id, dayPlanId: mondayPlan.id, workItemId: item.id, position: 0 });

    const suggestions = await getSuggestions(db, actor, {
      projectId: project.id,
      date: MONDAY,
      ws: clock,
      holidays: new Set<string>(),
    });

    expect(suggestions).toEqual([]);
  });
});

describe("searchPlannableItems", () => {
  const DATE = "2026-12-07";

  test("WEB-3 and 3 both find WEB-3", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: planner.id,
      number: 3,
      title: "Fix footer links",
      status: "open",
    });

    const byKey = await searchPlannableItems(db, actor, { projectId: project.id, q: "WEB-3", date: DATE });
    const byNumber = await searchPlannableItems(db, actor, { projectId: project.id, q: "3", date: DATE });

    expect(byKey.map((r) => r.id)).toEqual([item.id]);
    expect(byNumber.map((r) => r.id)).toEqual([item.id]);
  });

  test("never returns another member's item or a cancelled one", async () => {
    const { org, project, planner, actor } = await setup();
    const other = await makeUser(db, { orgId: org.id, name: "Other" });
    await makeMember(db, { orgId: org.id, projectId: project.id, userId: other.id, role: "member" });
    const othersItem = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: planner.id,
      assigneeId: other.id,
      title: "Secret task",
      status: "open",
    });
    const cancelledItem = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: planner.id,
      title: "Old cancelled task",
      status: "cancelled",
    });

    const byOthersTitle = await searchPlannableItems(db, actor, { projectId: project.id, q: "Secret", date: DATE });
    const byCancelledTitle = await searchPlannableItems(db, actor, { projectId: project.id, q: "cancelled", date: DATE });

    expect(byOthersTitle.map((r) => r.id)).not.toContain(othersItem.id);
    expect(byCancelledTitle.map((r) => r.id)).not.toContain(cancelledItem.id);
  });

  test("matches a tag name case-insensitively", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: planner.id,
      title: "Some item",
      status: "open",
    });
    await setItemTags(db, actor, { workItemId: item.id, names: ["Frontend"] });

    const results = await searchPlannableItems(db, actor, { projectId: project.id, q: "FRONT", date: DATE });

    expect(results.map((r) => r.id)).toEqual([item.id]);
  });

  test("excludes an item already in today's plan", async () => {
    const { org, project, planner, actor } = await setup();
    const item = await makeWorkItem(db, {
      orgId: org.id,
      projectId: project.id,
      reporterId: planner.id,
      title: "Already planned",
      status: "open",
    });
    await addEntry(db, actor, { projectId: project.id, workItemId: item.id, now: new Date("2026-12-07T04:00:00Z") });

    const results = await searchPlannableItems(db, actor, { projectId: project.id, q: "Already", date: DATE });

    expect(results.map((r) => r.id)).not.toContain(item.id);
  });
});
