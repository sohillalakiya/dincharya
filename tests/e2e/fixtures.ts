import { and, eq, inArray } from "drizzle-orm";
import type { createDb } from "../../src/server/db";
import {
  dayPlans,
  holidays as holidaysTable,
  leaves as leavesTable,
  planEntries,
  projectMembers,
  projects,
  user,
  workItems,
  workspaces,
} from "../../src/server/db/schema";
import { addProjectMember } from "../../src/server/services/memberships";
import { createProject } from "../../src/server/services/projects";
import { createUser, createWsAdmin } from "../../src/server/services/users";
import { createWorkItem } from "../../src/server/services/work-items";
import { createWorkspace } from "../../src/server/services/workspaces";
import { loadActor } from "../../src/server/session";
import { isWorkingDay, localDate, previousWorkingDay } from "../../src/server/time";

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
export const NINA_EMAIL = "nina@e2e.test";
export const NINA_PASSWORD = "Nina-pass-123";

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

/** `date` (a `yyyy-MM-dd` string) shifted by `days` calendar days — same UTC-based math `summary.ts`'s own private `addDays` uses. */
function addDaysLocal(date: string, days: number): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day) + days * 86_400_000).toISOString().slice(0, 10);
}

/**
 * A deterministic mix for the 30-day history loop, varied per date and per member (`salt`): mostly
 * `"normal"` (on-time plan + EOD), with a `"late"` plan, a `"missingEod"`, or no plan at all
 * (`"skip"`) sprinkled in — same shape `src/server/seed-demo.ts`'s own (separate) copy of this
 * builds, matching this task's "most working days... a few late plans... some missing EODs".
 */
function historyVariant(date: string, salt: number): "normal" | "late" | "missingEod" | "skip" {
  const n = (date.split("-").reduce((sum, part) => sum + Number(part), 0) + salt) % 10;
  if (n === 0) return "skip";
  if (n === 1 || n === 2) return "late";
  if (n === 3) return "missingEod";
  return "normal";
}

/**
 * The entry status for a history date whose EOD was actually submitted (`"normal"`/`"late"`
 * variants) — a deterministic `"done"`/`"partial"` mix, keyed off the same date+salt sum
 * `historyVariant` already uses, just a different modulus. Not called for `"missingEod"` dates: no
 * EOD means nothing was reported, so those entries stay `"planned"`.
 */
function entryStatusFor(date: string, salt: number): "done" | "partial" {
  const n = (date.split("-").reduce((sum, part) => sum + Number(part), 0) + salt) % 3;
  return n === 0 ? "partial" : "done";
}

/** The note `board.spec.ts` asserts is visible on the Day tab for a `"partial"` history entry. */
export const PARTIAL_EOD_NOTE = "Got partway through; picking it back up next working day.";

/**
 * The first date in the 30-day history range — excluding Asha's pre-existing day1/day2 rows, which
 * this fixture never touches — whose generated entry for Asha (`salt: 1`) lands on `"partial"`
 * status (and so gets `PARTIAL_EOD_NOTE`). `board.spec.ts` uses this instead of hardcoding an offset,
 * since day1/day2 (and the holiday) shift depending on which weekday "today" is. Mirrors this file's
 * own day1/day2/holiday math exactly, so it finds the same date `setupBoardFixture` actually filled.
 */
export function findAshaPartialNoteDate(today: string): string {
  const day1 = previousWorkingDay(WEB_TEAM_SCHEDULE, today, new Set());
  const day2 = previousWorkingDay(WEB_TEAM_SCHEDULE, day1, new Set());

  const holidays = new Set<string>();
  let holidayDate = addDaysLocal(today, -15);
  while (!isWorkingDay(WEB_TEAM_SCHEDULE, holidayDate, holidays)) holidayDate = addDaysLocal(holidayDate, 1);
  holidays.add(holidayDate);

  for (let d = addDaysLocal(today, -29); d <= addDaysLocal(today, -1); d = addDaysLocal(d, 1)) {
    if (!isWorkingDay(WEB_TEAM_SCHEDULE, d, holidays)) continue;
    if (d === day1 || d === day2) continue;
    const variant = historyVariant(d, 1);
    if (variant === "skip" || variant === "missingEod") continue;
    if (entryStatusFor(d, 1) === "partial") return d;
  }
  throw new Error("No partial-status history date found for Asha in the 30-day range");
}

/**
 * Board/Summary e2e fixture (`board.spec.ts`), on top of `setupDailyPlanFixture`'s Web
 * Team/WEB/Asha/Leo/Ravi/WEB-3/WEB-5/WEB-7 — called last in `global-setup.ts` since it needs Ravi
 * already a WEB member. Adds:
 * - Nina: a new project member, `projectMembers.joinedAt` backdated to 10 days ago (`isMemberOn`,
 *   `src/lib/membership.ts`, reads `projectMembers`, not `workspaceMembers` — confirmed by reading
 *   `getBoardSummary`/`getBoardDay`, both of which join on `projectMembers.joinedAt`).
 * - 30 calendar days of history (mostly on-time plans, a few late, some missing EODs) for Leo, Asha
 *   and Ravi on WEB, via a single generic work item (not WEB-3/WEB-5/WEB-7) so their existing
 *   over-estimate/blocker/pending-EOD state is untouched.
 * - Collision handling: Asha already has `day_plans` rows for `previousWorkingDay(today)` and
 *   `previousWorkingDay` of that (from `setupWorkItemsFixture`/`setupDailyPlanFixture`, with
 *   WEB-3/WEB-5 entries `eod.spec.ts`/`work-items.spec.ts` depend on) — this fixture queries all
 *   three users' existing `day_plans` dates first (Leo/Ravi have none today, but this doesn't assume
 *   that) and skips generating history for a user on any date they already have a row, rather than
 *   inserting a duplicate or touching the existing one.
 * - One holiday, two leave days for Ravi.
 */
export async function setupBoardFixture(db: Db, superAdminEmail: string): Promise<void> {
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

  const [leo] = await db.select({ id: user.id }).from(user).where(eq(user.email, LEO_EMAIL));
  if (!leo) throw new Error("Leo not found — setupWorkItemsFixture must run first");
  const [asha] = await db.select({ id: user.id }).from(user).where(eq(user.email, ASHA_EMAIL));
  if (!asha) throw new Error("Asha not found — setupWorkItemsFixture must run first");
  const [ravi] = await db.select({ id: user.id }).from(user).where(eq(user.email, RAVI_EMAIL));
  if (!ravi) throw new Error("Ravi not found — setupDailyPlanFixture must run first");

  const leoActor = await loadActor(db, leo.id);
  if (!leoActor) throw new Error("Could not load Leo's actor");

  // Nina: a new WEB member, joined (per the fixture, not reality) 10 days before "now".
  const nina = await createUser(db, adminActor, { workspaceId: webWs.id, name: "Nina", email: NINA_EMAIL, tempPassword: NINA_PASSWORD });
  await db.update(user).set({ mustChangePassword: false }).where(eq(user.email, NINA_EMAIL));
  await db.transaction((tx) => addProjectMember(tx, { projectId: webProject.id, userId: nina.userId, role: "member" }));
  // addProjectMember always sets `joinedAt: new Date()`, with no override parameter — backdate the
  // same row directly rather than create a second membership (same raw-update precedent this file's
  // other fixtures already use for anything a service can't express).
  await db
    .update(projectMembers)
    .set({ joinedAt: new Date(Date.now() - 10 * 86_400_000) })
    .where(and(eq(projectMembers.projectId, webProject.id), eq(projectMembers.userId, nina.userId)));

  // Deviation from this task's brief: it only calls out backdating Nina's `joinedAt`. But every
  // other fixture here (`addProjectMember`) also sets `joinedAt: new Date()` for Leo, Asha and Ravi
  // — all created in this same global-setup run, so their `joinedAt`'s local date is "today".
  // `isMemberOn` (read by `getBoardSummary`'s `computeMemberSummary`) excludes any date before that,
  // which would make every history day below (all dated before "today") invisible on their own
  // Summary rows. Backdating them too, well before the 30-day window, is what makes `board.spec.ts`'s
  // own Summary assertions (and this history) actually show up.
  await db
    .update(projectMembers)
    .set({ joinedAt: new Date(Date.now() - 35 * 86_400_000) })
    .where(and(eq(projectMembers.projectId, webProject.id), inArray(projectMembers.userId, [leo.id, asha.id, ravi.id])));

  const historyItem = await createWorkItem(db, leoActor, {
    projectId: webProject.id,
    source: "list",
    type: "task",
    title: "Routine day-to-day work",
    description: "Catch-all item used to populate 30 days of board/summary history.",
    priority: "low",
    // High enough that `isOverEstimate` never trips for it, however many history days reuse it.
    estimateDays: 60,
  });

  const holidays = new Set<string>();
  const today = localDate(WEB_TEAM_SCHEDULE, new Date());
  const rangeStart = addDaysLocal(today, -29);
  const rangeEnd = addDaysLocal(today, -1);

  let holidayDate = addDaysLocal(today, -15);
  while (!isWorkingDay(WEB_TEAM_SCHEDULE, holidayDate, holidays)) holidayDate = addDaysLocal(holidayDate, 1);
  holidays.add(holidayDate);
  await db.insert(holidaysTable).values({
    orgId: adminActor.orgId,
    workspaceId: webWs.id,
    date: holidayDate,
    name: "Founders' Day",
  });

  const raviLeaveDates = new Set<string>();
  for (const offset of [-8, -22]) {
    let leaveDate = addDaysLocal(today, offset);
    while (!isWorkingDay(WEB_TEAM_SCHEDULE, leaveDate, holidays) || raviLeaveDates.has(leaveDate)) {
      leaveDate = addDaysLocal(leaveDate, 1);
    }
    raviLeaveDates.add(leaveDate);
  }
  await db
    .insert(leavesTable)
    .values([...raviLeaveDates].map((date) => ({ orgId: adminActor.orgId, userId: ravi.id, date, part: "full" as const })));

  // Collision risk (see this function's doc comment above): query all three users' existing
  // `day_plans` dates first and skip each on any of them, rather than assume only Asha has
  // pre-existing rows (true today, but not an assumption this fixture should hardcode).
  const existingRows = await db
    .select({ userId: dayPlans.userId, date: dayPlans.date })
    .from(dayPlans)
    .where(and(eq(dayPlans.projectId, webProject.id), inArray(dayPlans.userId, [leo.id, asha.id, ravi.id])));
  const existingDatesByUser = new Map<string, Set<string>>();
  for (const row of existingRows) {
    const set = existingDatesByUser.get(row.userId) ?? new Set<string>();
    set.add(row.date);
    existingDatesByUser.set(row.userId, set);
  }

  const historyMembers = [
    { userId: leo.id, salt: 0, existingDates: existingDatesByUser.get(leo.id) ?? new Set<string>(), leaveDates: new Set<string>() },
    { userId: asha.id, salt: 1, existingDates: existingDatesByUser.get(asha.id) ?? new Set<string>(), leaveDates: new Set<string>() },
    { userId: ravi.id, salt: 2, existingDates: existingDatesByUser.get(ravi.id) ?? new Set<string>(), leaveDates: raviLeaveDates },
  ];

  for (let d = rangeStart; d <= rangeEnd; d = addDaysLocal(d, 1)) {
    if (!isWorkingDay(WEB_TEAM_SCHEDULE, d, holidays)) continue;
    for (const m of historyMembers) {
      if (m.existingDates.has(d)) continue;
      if (m.leaveDates.has(d)) continue;
      const variant = historyVariant(d, m.salt);
      if (variant === "skip") continue;

      const [plan] = await db
        .insert(dayPlans)
        .values({
          orgId: adminActor.orgId,
          userId: m.userId,
          projectId: webProject.id,
          date: d,
          noWork: false,
          planSubmittedAt: new Date(),
          latePlan: variant === "late",
          ...(variant === "missingEod" ? {} : { eodSubmittedAt: new Date() }),
        })
        .returning({ id: dayPlans.id });
      // A "planned" plan carries no completed/partial work; only a submitted EOD reports an actual
      // outcome, so `"missingEod"` dates stay `"planned"`.
      const entryStatus = variant === "missingEod" ? "planned" : entryStatusFor(d, m.salt);
      await db.insert(planEntries).values({
        orgId: adminActor.orgId,
        dayPlanId: plan.id,
        workItemId: historyItem.id,
        position: 0,
        status: entryStatus,
        ...(entryStatus === "partial" ? { eodNote: PARTIAL_EOD_NOTE } : {}),
      });
    }
  }
}

export const DIGEST_TEAM_SLUG = "digest-team";
export const DIGEST_PROJECT_KEY = "DIG";
export const LATA_EMAIL = "lata@e2e.test";
export const LATA_PASSWORD = "Lata-pass-123";
export const ARUN_EMAIL = "arun@e2e.test";
export const ARUN_PASSWORD = "Arun-pass-123";
export const ROHAN_EMAIL = "rohan@e2e.test";
export const ROHAN_PASSWORD = "Rohan-pass-123";

/** Every day is a working day, and both due times are a minute past midnight, so both are past whenever the spec runs (except 00:00-00:02 IST). */
export const DIGEST_TEAM_SCHEDULE = {
  timezone: "Asia/Kolkata",
  workingDays: [1, 2, 3, 4, 5, 6, 7],
  planDueTime: "00:01",
  eodDueTime: "00:02",
};

/**
 * Digest e2e fixture (`digest.spec.ts`): workspace Digest Team / project DIG with lead Lata and
 * members Arun and Rohan, all new users. The sprint plan names Leo, Asha and Ravi here; separate
 * users and a separate workspace keep this spec from changing what the other specs see (Ravi's
 * workspace groups on /today, Asha's and Leo's plans in Web Team).
 * - Lata (lead): a "no work" plan today, so she is in neither "No plan" nor "Missing EOD".
 * - Arun: a submitted plan today with one entry and no EOD ("Missing EOD").
 * - Rohan: no plan ("No plan", and a `plan_reminder`).
 */
export async function setupDigestFixture(db: Db, superAdminEmail: string): Promise<void> {
  const [superAdmin] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.email, superAdminEmail.toLowerCase()));
  if (!superAdmin) throw new Error("Seeded Super Admin not found");
  const adminActor = await loadActor(db, superAdmin.id);
  if (!adminActor) throw new Error("Could not load the seeded Super Admin's actor");

  const ws = await createWorkspace(db, adminActor, { name: "Digest Team", slug: DIGEST_TEAM_SLUG, ...DIGEST_TEAM_SCHEDULE });
  const project = await createProject(db, adminActor, { workspaceId: ws.id, name: "Digest", key: DIGEST_PROJECT_KEY });

  const people = [
    { name: "Lata", email: LATA_EMAIL, password: LATA_PASSWORD, role: "lead" as const },
    { name: "Arun", email: ARUN_EMAIL, password: ARUN_PASSWORD, role: "member" as const },
    { name: "Rohan", email: ROHAN_EMAIL, password: ROHAN_PASSWORD, role: "member" as const },
  ];
  const ids: Record<string, string> = {};
  for (const p of people) {
    const created = await createUser(db, adminActor, { workspaceId: ws.id, name: p.name, email: p.email, tempPassword: p.password });
    await db.update(user).set({ mustChangePassword: false }).where(eq(user.email, p.email));
    await db.transaction((tx) => addProjectMember(tx, { projectId: project.id, userId: created.userId, role: p.role }));
    ids[p.name] = created.userId;
  }

  const arunActor = await loadActor(db, ids.Arun);
  if (!arunActor) throw new Error("Could not load Arun's actor");
  const item = await createWorkItem(db, arunActor, {
    projectId: project.id,
    source: "list",
    type: "task",
    title: "Write the release notes",
    description: "Release notes for this week's deploy.",
    priority: "medium",
    estimateDays: 2,
    assigneeId: ids.Arun,
  });

  const today = localDate(DIGEST_TEAM_SCHEDULE, new Date());
  const [arunPlan] = await db
    .insert(dayPlans)
    .values({ orgId: adminActor.orgId, userId: ids.Arun, projectId: project.id, date: today, planSubmittedAt: new Date() })
    .returning({ id: dayPlans.id });
  await db.insert(planEntries).values({ orgId: adminActor.orgId, dayPlanId: arunPlan.id, workItemId: item.id, position: 0 });
  await db
    .insert(dayPlans)
    .values({ orgId: adminActor.orgId, userId: ids.Lata, projectId: project.id, date: today, noWork: true, planSubmittedAt: new Date() });
}

export const PAGING_TEAM_SLUG = "paging-team";
export const PAGING_PROJECT_KEY = "PG";

/**
 * Work items paging e2e fixture (`work-items-paging.spec.ts`, user's call 2026-12-08): its own
 * workspace (Paging Team / PG, no members) so no other spec sees it, with 30 open items reported
 * by the Super Admin. PG-1 to PG-27 were created on 10 November 2026 and PG-28 to PG-30 on
 * 20 November (noon IST), so a created-date range picks out the last three.
 */
export async function setupPagingFixture(db: Db, superAdminEmail: string): Promise<void> {
  const [superAdmin] = await db
    .select({ id: user.id })
    .from(user)
    .where(eq(user.email, superAdminEmail.toLowerCase()));
  if (!superAdmin) throw new Error("Seeded Super Admin not found");
  const adminActor = await loadActor(db, superAdmin.id);
  if (!adminActor) throw new Error("Could not load the seeded Super Admin's actor");

  const ws = await createWorkspace(db, adminActor, { name: "Paging Team", slug: PAGING_TEAM_SLUG, ...DIGEST_TEAM_SCHEDULE });
  const project = await createProject(db, adminActor, { workspaceId: ws.id, name: "Paging", key: PAGING_PROJECT_KEY });

  await db.insert(workItems).values(
    Array.from({ length: 30 }, (_, i) => {
      const number = i + 1;
      const createdAt = new Date(number <= 27 ? "2026-11-10T06:30:00Z" : "2026-11-20T06:30:00Z");
      return {
        orgId: adminActor.orgId,
        projectId: project.id,
        number,
        type: "task" as const,
        title: `Paging item ${number}`,
        description: "Filler for the Work items pages.",
        priority: "medium" as const,
        reporterId: superAdmin.id,
        estimateDays: 1,
        originalEstimateDays: 1,
        createdAt,
        updatedAt: createdAt,
      };
    }),
  );
}
