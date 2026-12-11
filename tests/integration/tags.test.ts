import { eq } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { TAG_COLORS } from "@/lib/tags";
import { db } from "@/server/db";
import { tags, workItems, workItemTags } from "@/server/db/schema";
import { listWorkItems } from "@/server/queries/work-items";
import { deleteTag, listTagUsage, recolorTag, renameTag, searchTags, setItemTags } from "@/server/services/tags";
import { actorFor } from "../helpers/actors";
import { resetDb } from "../helpers/db";
import { makeMember, makeOrg, makeProject, makeUser, makeWorkItem, makeWorkspace } from "../helpers/factories";

/**
 * Two projects (DEV, QA) in "Web Team", plus an unrelated "Ops" workspace, to exercise workspace
 * scoping: `wsAdmin` administers Web Team only, `superAdmin` can reach every workspace (so the
 * `searchTags` scoping test isolates data scoping from authz), `lead` leads DEV but isn't a WS admin,
 * `reporter` is a plain member of both DEV and QA.
 */
async function setup() {
  const org = await makeOrg(db);
  const web = await makeWorkspace(db, { orgId: org.id, slug: "web-team" });
  const webDev = await makeProject(db, { orgId: org.id, workspaceId: web.id, key: "DEV" });
  const webQa = await makeProject(db, { orgId: org.id, workspaceId: web.id, key: "QA" });
  const ops = await makeWorkspace(db, { orgId: org.id, slug: "ops" });

  const wsAdmin = await makeUser(db, { orgId: org.id, name: "WS Admin" });
  await makeMember(db, { orgId: org.id, workspaceId: web.id, userId: wsAdmin.id, role: "admin" });

  const superAdmin = await makeUser(db, { orgId: org.id, name: "Super Admin", isSuperAdmin: true });

  const lead = await makeUser(db, { orgId: org.id, name: "Lead" });
  await makeMember(db, { orgId: org.id, workspaceId: web.id, userId: lead.id, role: "member" });
  await makeMember(db, { orgId: org.id, projectId: webDev.id, userId: lead.id, role: "lead" });

  const reporter = await makeUser(db, { orgId: org.id, name: "Reporter" });
  await makeMember(db, { orgId: org.id, workspaceId: web.id, userId: reporter.id, role: "member" });
  await makeMember(db, { orgId: org.id, projectId: webDev.id, userId: reporter.id, role: "member" });
  await makeMember(db, { orgId: org.id, projectId: webQa.id, userId: reporter.id, role: "member" });

  return { org, web, webDev, webQa, ops, wsAdmin, superAdmin, lead, reporter };
}

beforeEach(async () => {
  await resetDb();
});

afterAll(async () => {
  await db.$client.end();
});

describe("setItemTags", () => {
  test("typing an existing name in a different case reuses the tag (1 work_item_tags row, no duplicate tag)", async () => {
    const { org, web, webDev, reporter } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: webDev.id, reporterId: reporter.id });
    const [existing] = await db
      .insert(tags)
      .values({ orgId: org.id, workspaceId: web.id, name: "frontend", color: TAG_COLORS[0] })
      .returning();

    await setItemTags(db, await actorFor(db, reporter.id), { workItemId: item.id, names: ["Frontend"] });

    const rows = await db.select().from(workItemTags).where(eq(workItemTags.workItemId, item.id));
    expect(rows).toHaveLength(1);
    expect(rows[0].tagId).toBe(existing.id);

    const allTags = await db.select().from(tags).where(eq(tags.workspaceId, web.id));
    expect(allTags).toHaveLength(1);
  });

  test("tags created on the fly take the workspace's least-used preset color, not all the first one (user's call, 2026-12-08)", async () => {
    const { org, web, webDev, reporter } = await setup();
    await db.insert(tags).values({ orgId: org.id, workspaceId: web.id, name: "existing", color: TAG_COLORS[0] });
    const item = await makeWorkItem(db, { orgId: org.id, projectId: webDev.id, reporterId: reporter.id });

    await setItemTags(db, await actorFor(db, reporter.id), { workItemId: item.id, names: ["alpha", "beta"] });

    const created = await db.select({ name: tags.name, color: tags.color }).from(tags).where(eq(tags.workspaceId, web.id));
    const colorOf = (name: string) => created.find((t) => t.name === name)?.color;
    expect(colorOf("existing")).toBe(TAG_COLORS[0]);
    expect(new Set([colorOf("alpha"), colorOf("beta")])).toEqual(new Set([TAG_COLORS[1], TAG_COLORS[2]]));
  });

  test("11 distinct names give VALIDATION", async () => {
    const { org, webDev, reporter } = await setup();
    const item = await makeWorkItem(db, { orgId: org.id, projectId: webDev.id, reporterId: reporter.id });
    const names = Array.from({ length: 11 }, (_, i) => `tag-${i}`);

    await expect(
      setItemTags(db, await actorFor(db, reporter.id), { workItemId: item.id, names }),
    ).rejects.toMatchObject({ code: "VALIDATION" });
  });
});

describe("searchTags", () => {
  test("a tag made in Web Team is returned there, and not when searching Ops", async () => {
    const { org, web, ops, superAdmin } = await setup();
    const [tag] = await db
      .insert(tags)
      .values({ orgId: org.id, workspaceId: web.id, name: "frontend", color: TAG_COLORS[0] })
      .returning();

    const webResults = await searchTags(db, await actorFor(db, superAdmin.id), web.id, "front");
    expect(webResults.map((t) => t.id)).toEqual([tag.id]);

    const opsResults = await searchTags(db, await actorFor(db, superAdmin.id), ops.id, "front");
    expect(opsResults).toEqual([]);
  });
});

describe("rename/recolor scoping and permissions", () => {
  test("recolorTag with a tag id from another workspace gives NOT_FOUND (R6's cross-workspace guard)", async () => {
    const { org, ops, wsAdmin } = await setup();
    const [opsTag] = await db
      .insert(tags)
      .values({ orgId: org.id, workspaceId: ops.id, name: "infra", color: TAG_COLORS[0] })
      .returning();

    // wsAdmin administers Web Team only, not Ops.
    await expect(
      recolorTag(db, await actorFor(db, wsAdmin.id), { tagId: opsTag.id, color: TAG_COLORS[1] }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });

  test("renaming to an existing name gives CONFLICT", async () => {
    const { org, web, wsAdmin } = await setup();
    await db.insert(tags).values({ orgId: org.id, workspaceId: web.id, name: "frontend", color: TAG_COLORS[0] }).returning();
    const [backend] = await db
      .insert(tags)
      .values({ orgId: org.id, workspaceId: web.id, name: "backend", color: TAG_COLORS[0] })
      .returning();

    await expect(
      renameTag(db, await actorFor(db, wsAdmin.id), { tagId: backend.id, name: "Frontend" }),
    ).rejects.toMatchObject({ code: "CONFLICT" });
  });

  test("a lead renaming a tag gets NOT_FOUND (leads have no tag.manage grant)", async () => {
    const { org, web, lead } = await setup();
    const [tag] = await db
      .insert(tags)
      .values({ orgId: org.id, workspaceId: web.id, name: "frontend", color: TAG_COLORS[0] })
      .returning();

    await expect(
      renameTag(db, await actorFor(db, lead.id), { tagId: tag.id, name: "renamed" }),
    ).rejects.toMatchObject({ code: "NOT_FOUND" });
  });
});

describe("deleteTag", () => {
  test("removes all its work_item_tags rows", async () => {
    const { org, web, webDev, webQa, wsAdmin, reporter } = await setup();
    const item1 = await makeWorkItem(db, { orgId: org.id, projectId: webDev.id, reporterId: reporter.id, number: 1 });
    const item2 = await makeWorkItem(db, { orgId: org.id, projectId: webQa.id, reporterId: reporter.id, number: 1 });
    const [tag] = await db
      .insert(tags)
      .values({ orgId: org.id, workspaceId: web.id, name: "shared", color: TAG_COLORS[0] })
      .returning();
    await db.insert(workItemTags).values([
      { orgId: org.id, workItemId: item1.id, tagId: tag.id },
      { orgId: org.id, workItemId: item2.id, tagId: tag.id },
    ]);

    await deleteTag(db, await actorFor(db, wsAdmin.id), { tagId: tag.id });

    expect(await db.select().from(workItemTags).where(eq(workItemTags.tagId, tag.id))).toHaveLength(0);
    expect(await db.select().from(tags).where(eq(tags.id, tag.id))).toHaveLength(0);
  });
});

describe("listWorkItems tag filter (regression)", () => {
  test("two tag ids returns items with either tag", async () => {
    const { org, web, webDev, reporter } = await setup();
    const itemA = await makeWorkItem(db, { orgId: org.id, projectId: webDev.id, reporterId: reporter.id, number: 1 });
    const itemB = await makeWorkItem(db, { orgId: org.id, projectId: webDev.id, reporterId: reporter.id, number: 2 });
    const itemC = await makeWorkItem(db, { orgId: org.id, projectId: webDev.id, reporterId: reporter.id, number: 3 });

    const [tag1] = await db.insert(tags).values({ orgId: org.id, workspaceId: web.id, name: "one", color: TAG_COLORS[0] }).returning();
    const [tag2] = await db.insert(tags).values({ orgId: org.id, workspaceId: web.id, name: "two", color: TAG_COLORS[0] }).returning();
    await db.insert(workItemTags).values([
      { orgId: org.id, workItemId: itemA.id, tagId: tag1.id },
      { orgId: org.id, workItemId: itemB.id, tagId: tag2.id },
    ]);

    const rows = await listWorkItems(db, await actorFor(db, reporter.id), webDev.id, { tagIds: [tag1.id, tag2.id] });
    expect(rows.map((r) => r.id).sort()).toEqual([itemA.id, itemB.id].sort());
    expect(rows.some((r) => r.id === itemC.id)).toBe(false);
  });
});

describe("listTagUsage (the Tags tab)", () => {
  test("counts the live work items using each tag, not deleted ones (ISSUES.md B5)", async () => {
    const { org, web, webDev, reporter } = await setup();
    const actor = await actorFor(db, reporter.id);
    const kept = await makeWorkItem(db, { orgId: org.id, projectId: webDev.id, reporterId: reporter.id, number: 1 });
    const deleted = await makeWorkItem(db, { orgId: org.id, projectId: webDev.id, reporterId: reporter.id, number: 2 });
    await setItemTags(db, actor, { workItemId: kept.id, names: ["frontend"] });
    await setItemTags(db, actor, { workItemId: deleted.id, names: ["frontend", "legacy"] });
    await db.update(workItems).set({ deletedAt: new Date() }).where(eq(workItems.id, deleted.id));

    const rows = await listTagUsage(db, web.id);
    expect(rows.map((r) => [r.name, r.itemCount])).toEqual([
      ["frontend", 1],
      ["legacy", 0],
    ]);
  });
});
