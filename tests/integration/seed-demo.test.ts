import { and, eq, isNull } from "drizzle-orm";
import { afterAll, beforeEach, describe, expect, test } from "vitest";
import { db } from "@/server/db";
import { checkRuns, holidays, leaves, notifications, projectMembers, projects, user, workspaces } from "@/server/db/schema";
import { seedDemo } from "@/server/seed-demo";
import { localDate } from "@/server/time";
import { resetDb } from "../helpers/db";

const DEMO_EMAILS = [
  "admin@demo.test",
  "wsadmin@demo.test",
  "lead@demo.test",
  "asha@demo.test",
  "ravi@demo.test",
  "new@demo.test",
];

describe("seedDemo", () => {
  beforeEach(async () => {
    await resetDb();
  });

  afterAll(async () => {
    await db.$client.end();
  });

  test("running it twice on an empty database does not fail or duplicate users", async () => {
    await expect(seedDemo(db)).resolves.not.toThrow();
    await expect(seedDemo(db)).resolves.not.toThrow();

    for (const email of DEMO_EMAILS) {
      const rows = await db.select().from(user).where(eq(user.email, email));
      expect(rows).toHaveLength(1);
    }
  });

  test("seeds mustChangePassword correctly and creates both workspaces", async () => {
    await seedDemo(db);

    const [superAdmin] = await db.select().from(user).where(eq(user.email, "admin@demo.test"));
    expect(superAdmin.mustChangePassword).toBe(false);

    const [wendy] = await db.select().from(user).where(eq(user.email, "wsadmin@demo.test"));
    expect(wendy.mustChangePassword).toBe(false);

    const [nina] = await db.select().from(user).where(eq(user.email, "new@demo.test"));
    expect(nina.mustChangePassword).toBe(true);

    const slugs = (await db.select({ slug: workspaces.slug }).from(workspaces)).map((w) => w.slug).sort();
    expect(slugs).toEqual(["ops", "web-team"]);
  });

  test("seeds projects WEB, OPS and archived OLD with the right members and leads", async () => {
    await seedDemo(db);

    const [webTeam] = await db.select().from(workspaces).where(eq(workspaces.slug, "web-team"));
    const [ops] = await db.select().from(workspaces).where(eq(workspaces.slug, "ops"));

    const [web] = await db.select().from(projects).where(eq(projects.key, "WEB"));
    const [opsProject] = await db.select().from(projects).where(eq(projects.key, "OPS"));
    const [old] = await db.select().from(projects).where(eq(projects.key, "OLD"));

    expect(web.workspaceId).toBe(webTeam.id);
    expect(web.archivedAt).toBeNull();
    expect(opsProject.workspaceId).toBe(ops.id);
    expect(opsProject.archivedAt).toBeNull();
    expect(old.workspaceId).toBe(webTeam.id);
    expect(old.archivedAt).not.toBeNull();

    const emailById = new Map(
      (await db.select({ id: user.id, email: user.email }).from(user)).map((u) => [u.id, u.email]),
    );

    const webMembers = await db
      .select({ userId: projectMembers.userId, role: projectMembers.role })
      .from(projectMembers)
      .where(and(eq(projectMembers.projectId, web.id), isNull(projectMembers.removedAt)));
    const webRoles = Object.fromEntries(webMembers.map((m) => [emailById.get(m.userId), m.role]));
    expect(webRoles).toEqual({
      "lead@demo.test": "lead",
      "asha@demo.test": "member",
      "ravi@demo.test": "member",
      "new@demo.test": "member",
    });

    const opsMembers = await db
      .select({ userId: projectMembers.userId, role: projectMembers.role })
      .from(projectMembers)
      .where(and(eq(projectMembers.projectId, opsProject.id), isNull(projectMembers.removedAt)));
    const opsRoles = Object.fromEntries(opsMembers.map((m) => [emailById.get(m.userId), m.role]));
    expect(opsRoles).toEqual({ "ravi@demo.test": "lead" });
  });

  test("running it twice does not duplicate projects or memberships", async () => {
    await seedDemo(db);

    const [oldBeforeSecondRun] = await db.select().from(projects).where(eq(projects.key, "OLD"));

    await expect(seedDemo(db)).resolves.not.toThrow();

    const webRows = await db.select().from(projects).where(eq(projects.key, "WEB"));
    expect(webRows).toHaveLength(1);

    const webMembers = await db
      .select()
      .from(projectMembers)
      .where(and(eq(projectMembers.projectId, webRows[0].id), isNull(projectMembers.removedAt)));
    expect(webMembers).toHaveLength(4);

    const opsRows = await db.select().from(projects).where(eq(projects.key, "OPS"));
    expect(opsRows).toHaveLength(1);

    const opsMembers = await db
      .select()
      .from(projectMembers)
      .where(and(eq(projectMembers.projectId, opsRows[0].id), isNull(projectMembers.removedAt)));
    expect(opsMembers).toHaveLength(1);

    const oldRows = await db.select().from(projects).where(eq(projects.key, "OLD"));
    expect(oldRows).toHaveLength(1);
    expect(oldRows[0].archivedAt).not.toBeNull();
    expect(oldRows[0].archivedAt).toEqual(oldBeforeSecondRun.archivedAt);
  });

  test("seeds a future holiday and Asha's own upcoming leave, once, not duplicated on a second run", async () => {
    await seedDemo(db);
    await seedDemo(db);

    const today = localDate({ timezone: "Asia/Kolkata", workingDays: [1, 2, 3, 4, 5], planDueTime: "10:30", eodDueTime: "19:00" }, new Date());

    const [webTeam] = await db.select().from(workspaces).where(eq(workspaces.slug, "web-team"));
    const [asha] = await db.select().from(user).where(eq(user.email, "asha@demo.test"));

    const futureHolidays = await db
      .select()
      .from(holidays)
      .where(and(eq(holidays.workspaceId, webTeam.id), eq(holidays.name, "Public holiday (placeholder)")));
    expect(futureHolidays).toHaveLength(1);
    expect(futureHolidays[0].date > today).toBe(true);

    const ashaLeaves = await db.select().from(leaves).where(eq(leaves.userId, asha.id));
    const upcoming = ashaLeaves.filter((l) => l.date > today);
    expect(upcoming).toHaveLength(1);
    expect(upcoming[0].part).toBe("full");
  });

  test("runs the previous working day's scheduled checks once, so Leo's bell has a digest, and leaves today's for pnpm tick", async () => {
    await seedDemo(db);
    const today = localDate({ timezone: "Asia/Kolkata", workingDays: [1, 2, 3, 4, 5], planDueTime: "10:30", eodDueTime: "19:00" }, new Date());
    const [leo] = await db.select().from(user).where(eq(user.email, "lead@demo.test"));
    const leoDigests = await db
      .select()
      .from(notifications)
      .where(and(eq(notifications.recipientId, leo.id), eq(notifications.type, "eod_digest")));
    expect(leoDigests.length).toBeGreaterThanOrEqual(1);
    const runs = await db.select().from(checkRuns);
    expect(runs.length).toBeGreaterThan(0);
    expect(runs.every((r) => r.date < today)).toBe(true);

    const before = (await db.select().from(notifications)).length;
    await seedDemo(db);
    expect((await db.select().from(notifications)).length).toBe(before);
  });
});
