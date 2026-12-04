import { and, eq, inArray } from "drizzle-orm";
import type { createDb } from "../../src/server/db";
import { dayPlans, planEntries, projects, user, workItems, workspaces } from "../../src/server/db/schema";
import { addProjectMember } from "../../src/server/services/memberships";
import { createProject } from "../../src/server/services/projects";
import { createUser, createWsAdmin } from "../../src/server/services/users";
import { createWorkItem } from "../../src/server/services/work-items";
import { createWorkspace } from "../../src/server/services/workspaces";
import { loadActor } from "../../src/server/session";
import { localDate, previousWorkingDay } from "../../src/server/time";

type Db = ReturnType<typeof createDb>;

export const WEB_TEAM_SLUG = "web-team";
export const WEB_PROJECT_KEY = "WEB";
export const WENDY_EMAIL = "wendy@e2e.test";
export const WENDY_PASSWORD = "Wendy-pass-123";
export const ASHA_EMAIL = "asha@e2e.test";
export const ASHA_PASSWORD = "Asha-pass-123";
export const LEO_EMAIL = "leo@e2e.test";
export const LEO_PASSWORD = "Leo-pass-123";
export const RAVI_EMAIL = "ravi@e2e.test";
export const RAVI_PASSWORD = "Ravi-pass-123";

// Same defaults `resolveSchedule` in services/workspaces.ts falls back to; Web Team is created with
// no schedule overrides in `setupWorkspaceAdminFixture`, so this is its actual schedule.
const WEB_TEAM_SCHEDULE = {
  timezone: "Asia/Kolkata",
  workingDays: [1, 2, 3, 4, 5],
  planDueTime: "10:30",
  eodDueTime: "19:00",
};

/**
 * Workspace Admin e2e fixture: workspace Web Team (slug `web-team`), Wendy as its WS admin (a known
 * password, `mustChangePassword` false so she can log straight in), and project WEB. Built through the
 * real services with the seeded Super Admin's actor, the same way `seed-demo.ts` builds its roster --
 * `seedDemo` itself can't run here because it looks up `admin@demo.test`, which `seed()` never creates
 * once a Super Admin already exists.
 */
export async function setupWorkspaceAdminFixture(db: Db, superAdminEmail: string): Promise<void> {
  const [superAdmin] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.email, superAdminEmail.toLowerCase()));
  if (!superAdmin) throw new Error("Seeded Super Admin not found");

  const adminActor = await loadActor(db, superAdmin.id);
  if (!adminActor) throw new Error("Could not load the seeded Super Admin's actor");

  const ws = await createWorkspace(db, adminActor, { name: "Web Team", slug: WEB_TEAM_SLUG });

  await createWsAdmin(db, adminActor, {
    workspaceId: ws.id,
    name: "Wendy",
    email: WENDY_EMAIL,
    tempPassword: WENDY_PASSWORD,
  });
  // createWsAdmin hardcodes mustChangePassword: true for any user it creates (correct for real
  // onboarding); Wendy needs to log straight in for this fixture, so clear it like seed-demo.ts does.
  await db.update(user).set({ mustChangePassword: false }).where(eq(user.email, WENDY_EMAIL));

  await createProject(db, adminActor, { workspaceId: ws.id, name: "Website", key: WEB_PROJECT_KEY });
}

/**
 * Work items e2e fixture, on top of `setupWorkspaceAdminFixture`'s Web Team/WEB: creates Asha (a
 * project member) and Leo (a project lead), known e2e passwords, `mustChangePassword` false. Then,
 * through the real `createWorkItem` service, 3 work items so the third one lands as WEB-3 — a bug
 * reported by and assigned to Asha, estimated 1 day — with 2 submitted day-plan entries on the two
 * most recent working days (same `previousWorkingDay`/`localDate` computation as `seed-demo.ts`'s own
 * over-estimate setup) so it shows as over estimate.
 */
export async function setupWorkItemsFixture(db: Db, superAdminEmail: string): Promise<void> {
  const [superAdmin] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.email, superAdminEmail.toLowerCase()));
  if (!superAdmin) throw new Error("Seeded Super Admin not found");

  const adminActor = await loadActor(db, superAdmin.id);
  if (!adminActor) throw new Error("Could not load the seeded Super Admin's actor");

  const [ws] = await db
    .select({ id: workspaces.id })
    .from(workspaces)
    .where(and(eq(workspaces.orgId, adminActor.orgId), eq(workspaces.slug, WEB_TEAM_SLUG)));
  if (!ws) throw new Error("Web Team workspace not found");

  const [project] = await db
    .select({ id: projects.id })
    .from(projects)
    .where(and(eq(projects.workspaceId, ws.id), eq(projects.key, WEB_PROJECT_KEY)));
  if (!project) throw new Error("WEB project not found");

  const asha = await createUser(db, adminActor, { workspaceId: ws.id, name: "Asha", email: ASHA_EMAIL, tempPassword: ASHA_PASSWORD });
  const leo = await createUser(db, adminActor, { workspaceId: ws.id, name: "Leo", email: LEO_EMAIL, tempPassword: LEO_PASSWORD });
  // createUser hardcodes mustChangePassword: true for any user it creates; both need to log straight in.
  await db.update(user).set({ mustChangePassword: false }).where(eq(user.email, ASHA_EMAIL));
  await db.update(user).set({ mustChangePassword: false }).where(eq(user.email, LEO_EMAIL));

  await db.transaction(async (tx) => {
    await addProjectMember(tx, { projectId: project.id, userId: asha.userId, role: "member" });
    await addProjectMember(tx, { projectId: project.id, userId: leo.userId, role: "lead" });
  });

  const ashaActor = await loadActor(db, asha.userId);
  if (!ashaActor) throw new Error("Could not load Asha's actor");

  for (const title of ["Filler item 1", "Filler item 2"]) {
    await createWorkItem(db, ashaActor, {
      projectId: project.id,
      source: "list",
      type: "task",
      title,
      description: "Filler item so the real one lands as WEB-3.",
      priority: "medium",
      estimateDays: 1,
    });
  }

  const web3 = await createWorkItem(db, ashaActor, {
    projectId: project.id,
    source: "list",
    type: "bug",
    title: "Existing bug already over estimate",
    description: "Seeded over-estimate item for the work-items e2e spec.",
    priority: "high",
    estimateDays: 1,
    assigneeId: asha.userId,
  });

  const holidays = new Set<string>();
  const today = localDate(WEB_TEAM_SCHEDULE, new Date());
  const day1 = previousWorkingDay(WEB_TEAM_SCHEDULE, today, holidays);
  const day2 = previousWorkingDay(WEB_TEAM_SCHEDULE, day1, holidays);
  for (const date of [day1, day2]) {
    const [plan] = await db
      .insert(dayPlans)
      .values({
        orgId: adminActor.orgId,
        userId: asha.userId,
        projectId: project.id,
        date,
        noWork: false,
        planSubmittedAt: new Date(),
      })
      .returning({ id: dayPlans.id });
    await db.insert(planEntries).values({
      orgId: adminActor.orgId,
      dayPlanId: plan.id,
      workItemId: web3.id,
      position: 0,
      status: "planned",
    });
  }
}

/**
 * Daily-plan e2e fixture (`daily-plan.spec.ts`), on top of `setupWorkItemsFixture`'s Web
 * Team/WEB/Asha/Leo/WEB-3: two filler items (so the real ones land as WEB-5 and WEB-7), WEB-5
 * (assigned to Asha, like `seed-demo.ts`'s own `filler5`) and WEB-7 (unassigned). Asha's day1
 * (`previousWorkingDay(today)`) plan — already created by `setupWorkItemsFixture` for WEB-3 — gets a
 * second plan entry for WEB-5 and is EOD-submitted, and both WEB-3 and WEB-5 are set `in_progress`:
 * same shape as `seed-demo.ts`'s extended over-estimate block, so `getSuggestions` offers both the
 * next morning. Also creates Ravi (member of WEB, like `seed-demo.ts`'s roster) and a second
 * workspace/project, Ops/OPS, with Ravi as its lead — so Ravi has two workspace groups on `/today`.
 */
export async function setupDailyPlanFixture(db: Db, superAdminEmail: string): Promise<void> {
  const [superAdmin] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.email, superAdminEmail.toLowerCase()));
  if (!superAdmin) throw new Error("Seeded Super Admin not found");

  const adminActor = await loadActor(db, superAdmin.id);
  if (!adminActor) throw new Error("Could not load the seeded Super Admin's actor");

  const [webWs] = await db
    .select({ id: workspaces.id })
    .from(workspaces)
    .where(and(eq(workspaces.orgId, adminActor.orgId), eq(workspaces.slug, WEB_TEAM_SLUG)));
  if (!webWs) throw new Error("Web Team workspace not found");

  const [webProject] = await db
    .select({ id: projects.id })
    .from(projects)
    .where(and(eq(projects.workspaceId, webWs.id), eq(projects.key, WEB_PROJECT_KEY)));
  if (!webProject) throw new Error("WEB project not found");

  const [asha] = await db.select({ id: user.id }).from(user).where(eq(user.email, ASHA_EMAIL));
  if (!asha) throw new Error("Asha not found — setupWorkItemsFixture must run first");
  const ashaActor = await loadActor(db, asha.id);
  if (!ashaActor) throw new Error("Could not load Asha's actor");

  const [web3] = await db
    .select({ id: workItems.id })
    .from(workItems)
    .where(and(eq(workItems.projectId, webProject.id), eq(workItems.number, 3)));
  if (!web3) throw new Error("WEB-3 not found — setupWorkItemsFixture must run first");

  await createWorkItem(db, ashaActor, {
    projectId: webProject.id,
    source: "list",
    type: "task",
    title: "Filler item 3",
    description: "Filler item so the real one lands as WEB-5.",
    priority: "medium",
    estimateDays: 1,
  });
  const web5 = await createWorkItem(db, ashaActor, {
    projectId: webProject.id,
    source: "list",
    type: "feature",
    title: "Add CSV export to reports page",
    description: "Let project leads export the reports table as CSV.",
    priority: "medium",
    estimateDays: 4,
    assigneeId: asha.id,
  });
  await createWorkItem(db, ashaActor, {
    projectId: webProject.id,
    source: "list",
    type: "improvement",
    title: "Filler item 4",
    description: "Filler item so the real one lands as WEB-7.",
    priority: "medium",
    estimateDays: 1,
  });
  await createWorkItem(db, ashaActor, {
    projectId: webProject.id,
    source: "list",
    type: "task",
    title: "Add unit tests for payment flow",
    description: "No tests cover the payment flow yet.",
    priority: "low",
    estimateDays: 2,
  });

  // day1 is the same previousWorkingDay `setupWorkItemsFixture` already created a day_plans row for
  // (with one plan entry for WEB-3) — add a second entry for WEB-5 to that same row, same
  // `previousWorkingDay`/`localDate` computation.
  const holidays = new Set<string>();
  const today = localDate(WEB_TEAM_SCHEDULE, new Date());
  const day1 = previousWorkingDay(WEB_TEAM_SCHEDULE, today, holidays);

  const [day1Plan] = await db
    .select({ id: dayPlans.id })
    .from(dayPlans)
    .where(and(eq(dayPlans.userId, asha.id), eq(dayPlans.projectId, webProject.id), eq(dayPlans.date, day1)));
  if (!day1Plan) throw new Error("Asha's day1 plan not found — setupWorkItemsFixture must run first");

  await db.insert(planEntries).values({
    orgId: adminActor.orgId,
    dayPlanId: day1Plan.id,
    workItemId: web5.id,
    position: 1,
    status: "planned",
  });
  await db.update(dayPlans).set({ eodSubmittedAt: new Date() }).where(eq(dayPlans.id, day1Plan.id));

  await db
    .update(workItems)
    .set({ status: "in_progress", updatedAt: new Date() })
    .where(inArray(workItems.id, [web3.id, web5.id]));

  // Ravi: a new user (member of WEB, same as seed-demo.ts's roster) who also leads a second
  // workspace/project (Ops/OPS) — so he has two workspace groups on /today.
  const ravi = await createUser(db, adminActor, {
    workspaceId: webWs.id,
    name: "Ravi",
    email: RAVI_EMAIL,
    tempPassword: RAVI_PASSWORD,
  });
  await db.update(user).set({ mustChangePassword: false }).where(eq(user.email, RAVI_EMAIL));

  const opsWs = await createWorkspace(db, adminActor, { name: "Ops", slug: "ops" });
  const opsProject = await createProject(db, adminActor, { workspaceId: opsWs.id, name: "Operations", key: "OPS" });

  await db.transaction(async (tx) => {
    await addProjectMember(tx, { projectId: webProject.id, userId: ravi.userId, role: "member" });
    await addProjectMember(tx, { projectId: opsProject.id, userId: ravi.userId, role: "lead" });
  });
}
