import { and, eq, inArray, ne } from "drizzle-orm";
import { addProjectMember, addWorkspaceMember } from "./services/memberships";
import { createProject, archiveProject } from "./services/projects";
import { raiseBlocker } from "./services/blockers";
import { createWorkItem, changeStatus } from "./services/work-items";
import { setItemTags } from "./services/tags";
import { createWsAdmin } from "./services/users";
import { createWorkspace } from "./services/workspaces";
import { getWorkspaceBySlug } from "./queries/workspaces";
import { auth } from "./auth";
import type { createDb } from "./db";
import {
  dayPlans,
  holidays as holidaysTable,
  leaves as leavesTable,
  organizations,
  planEntries,
  projectMembers,
  projects,
  user,
  workItems,
} from "./db/schema";
import { AppError } from "./result";
import { loadActor, type Actor } from "./session";
import { seed } from "./seed";
import { runDueChecks } from "./scheduler/run-due-checks";
import { dueAt, isWorkingDay, localDate, previousWorkingDay } from "./time";

type Db = ReturnType<typeof createDb>;

const DEMO_PASSWORD = "Demo-pass-123";
const ORG_NAME = "Demo Co";

// Same defaults `resolveSchedule` in services/workspaces.ts falls back to; the demo Web Team
// workspace is created with no schedule overrides, so this is its actual schedule.
const WEB_TEAM_SCHEDULE = {
  timezone: "Asia/Kolkata",
  workingDays: [1, 2, 3, 4, 5],
  planDueTime: "10:30",
  eodDueTime: "19:00",
};

/** `date` (a `yyyy-MM-dd` string) shifted by `days` calendar days — same UTC-based math `summary.ts`'s own private `addDays` uses. */
function addDaysLocal(date: string, days: number): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day) + days * 86_400_000).toISOString().slice(0, 10);
}

/** The next Monday strictly after `date` (a `yyyy-MM-dd` string, UTC-based like every `date` column). */
function nextMonday(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  let t = Date.UTC(year, month - 1, day);
  do {
    t += 86_400_000;
  } while (new Date(t).getUTCDay() !== 1);
  return new Date(t).toISOString().slice(0, 10);
}

/**
 * A deterministic mix for the 30-day history loop, varied per date and per member (`salt`): mostly
 * `"normal"` (on-time plan + EOD), with a `"late"` plan, a `"missingEod"`, or no plan at all
 * (`"skip"`) sprinkled in — matches this task's "most working days... a few late plans... some
 * missing EODs". Deterministic (no `Math.random`) so re-running the seed idempotency check produces
 * the same shape every time it does run.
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

const PARTIAL_EOD_NOTE = "Got partway through; picking it back up next working day.";

const SUPER_ADMIN_EMAIL = "admin@demo.test";
const WENDY_EMAIL = "wsadmin@demo.test";
const LEO_EMAIL = "lead@demo.test";
const ASHA_EMAIL = "asha@demo.test";
const RAVI_EMAIL = "ravi@demo.test";
const NINA_EMAIL = "new@demo.test";

export interface SeedDemoResult {
  orgCreated: boolean;
  superAdminCreated: boolean;
  workspacesCreated: string[];
  usersCreated: string[];
}

/** Creates the workspace, or — on a duplicate slug (a second run) — looks up the existing one. */
async function ensureWorkspace(db: Db, actor: Actor, input: { name: string; slug: string }) {
  try {
    const ws = await createWorkspace(db, actor, input);
    return { ws, created: true };
  } catch (error) {
    if (error instanceof AppError && error.code === "CONFLICT") {
      return { ws: await getWorkspaceBySlug(db, actor, input.slug), created: false };
    }
    throw error;
  }
}

/** Creates a project, or — on a duplicate key in the workspace (a second run) — looks up the existing one. */
async function ensureProject(db: Db, actor: Actor, input: { workspaceId: string; name: string; key: string }) {
  try {
    const project = await createProject(db, actor, input);
    return { project, created: true };
  } catch (error) {
    if (error instanceof AppError && error.code === "CONFLICT") {
      const [existing] = await db
        .select()
        .from(projects)
        .where(and(eq(projects.workspaceId, input.workspaceId), eq(projects.key, input.key)));
      if (!existing) throw error;
      return { project: existing, created: false };
    }
    throw error;
  }
}

/**
 * A plain user with no workspace/project membership: just an account that can sign in. Mirrors
 * `seed()`/`createWsAdmin`'s own new-user branch (trusted server call, no `headers`, no Better-Auth
 * `role`), but checks by email first since `createUser` itself throws on a duplicate rather than
 * being a no-op.
 */
async function ensurePlainUser(
  db: Db,
  orgId: string,
  { email, name, mustChangePassword }: { email: string; name: string; mustChangePassword: boolean },
): Promise<{ userId: string; created: boolean }> {
  const normalizedEmail = email.toLowerCase();
  const [existing] = await db.select({ id: user.id }).from(user).where(eq(user.email, normalizedEmail));
  if (existing) return { userId: existing.id, created: false };

  const created = await auth.api.createUser({
    body: {
      email: normalizedEmail,
      password: DEMO_PASSWORD,
      name,
      data: { orgId, isSuperAdmin: false, mustChangePassword },
    },
  });
  return { userId: created.user.id, created: true };
}

/**
 * Loads the demo org, Super Admin, workspaces (Web Team, Ops), people, and projects from the sprint
 * README's demo-data table. Idempotent: running it twice on an empty database doesn't fail or
 * duplicate users, projects, or memberships. Project WEB (Web Team) has Leo as lead and Asha, Ravi,
 * Nina as members; project OPS (Ops) has Ravi as lead (so Ravi ends up in both workspaces); project
 * OLD (Web Team) is archived and has no members.
 */
export async function seedDemo(db: Db): Promise<SeedDemoResult> {
  const { orgCreated, superAdminCreated } = await seed(db, {
    orgName: ORG_NAME,
    superAdminEmail: SUPER_ADMIN_EMAIL,
    superAdminPassword: DEMO_PASSWORD,
  });

  const [demoOrg] = await db.select().from(organizations).limit(1);
  const [superAdmin] = await db.select().from(user).where(eq(user.email, SUPER_ADMIN_EMAIL));
  const adminActor = await loadActor(db, superAdmin.id);
  if (!adminActor) throw new Error("Could not load the seeded Super Admin's actor");

  const [webTeam, ops] = await Promise.all([
    ensureWorkspace(db, adminActor, { name: "Web Team", slug: "web-team" }),
    ensureWorkspace(db, adminActor, { name: "Ops", slug: "ops" }),
  ]);

  await createWsAdmin(db, adminActor, {
    workspaceId: webTeam.ws.id,
    name: "Wendy",
    email: WENDY_EMAIL,
    tempPassword: DEMO_PASSWORD,
  });

  const usersCreated: string[] = [];
  const [leo, asha, ravi, nina] = await Promise.all([
    ensurePlainUser(db, demoOrg.id, { email: LEO_EMAIL, name: "Leo", mustChangePassword: false }),
    ensurePlainUser(db, demoOrg.id, { email: ASHA_EMAIL, name: "Asha", mustChangePassword: false }),
    ensurePlainUser(db, demoOrg.id, { email: RAVI_EMAIL, name: "Ravi", mustChangePassword: false }),
    ensurePlainUser(db, demoOrg.id, { email: NINA_EMAIL, name: "Nina", mustChangePassword: true }),
  ]);
  for (const [email, { created }] of [
    [LEO_EMAIL, leo],
    [ASHA_EMAIL, asha],
    [RAVI_EMAIL, ravi],
    [NINA_EMAIL, nina],
  ] as const) {
    if (created) usersCreated.push(email);
  }

  await db.transaction((tx) => addWorkspaceMember(tx, { workspaceId: webTeam.ws.id, userId: nina.userId, role: "member" }));

  const [webProject, opsProject, oldProject] = await Promise.all([
    ensureProject(db, adminActor, { workspaceId: webTeam.ws.id, name: "Website", key: "WEB" }),
    ensureProject(db, adminActor, { workspaceId: ops.ws.id, name: "Operations", key: "OPS" }),
    ensureProject(db, adminActor, { workspaceId: webTeam.ws.id, name: "Old Project", key: "OLD" }),
  ]);

  await db.transaction(async (tx) => {
    await addProjectMember(tx, { projectId: webProject.project.id, userId: leo.userId, role: "lead" });
    await addProjectMember(tx, { projectId: webProject.project.id, userId: asha.userId, role: "member" });
    await addProjectMember(tx, { projectId: webProject.project.id, userId: ravi.userId, role: "member" });
    await addProjectMember(tx, { projectId: webProject.project.id, userId: nina.userId, role: "member" });
    await addProjectMember(tx, { projectId: opsProject.project.id, userId: ravi.userId, role: "lead" });
  });

  if (oldProject.project.archivedAt === null) {
    await archiveProject(db, adminActor, { projectId: oldProject.project.id });
  }

  // seed()/createWsAdmin both hardcode mustChangePassword: true for any user they create, which is
  // correct for real onboarding but wrong for the demo roster (only Nina should have to change hers).
  await db
    .update(user)
    .set({ mustChangePassword: false })
    .where(and(eq(user.orgId, demoOrg.id), ne(user.email, NINA_EMAIL)));

  // Idempotency guard (matches seedDemo's own documented guarantee): skip the whole block on a
  // second run rather than duplicating items.
  const [existingItem] = await db
    .select({ id: workItems.id })
    .from(workItems)
    .where(eq(workItems.projectId, webProject.project.id))
    .limit(1);

  if (!existingItem) {
    const leoActor = await loadActor(db, leo.userId);
    const ashaActor = await loadActor(db, asha.userId);
    if (!leoActor || !ashaActor) throw new Error("Could not load Leo's or Asha's actor");

    const filler1 = await createWorkItem(db, leoActor, {
      projectId: webProject.project.id,
      source: "list",
      type: "task",
      title: "Set up CI pipeline for web project",
      description: "Configure GitHub Actions to run lint, test and build on every push.",
      priority: "medium",
      estimateDays: 2,
      assigneeId: ravi.userId,
    });
    const filler2 = await createWorkItem(db, leoActor, {
      projectId: webProject.project.id,
      source: "list",
      type: "feature",
      title: "Add dark mode toggle",
      description: "Let users switch the app to a dark color scheme.",
      priority: "low",
      estimateDays: 3,
      assigneeId: nina.userId,
    });
    // #3: over-estimate item (WEB-3) — reported by and assigned to Asha.
    const web3 = await createWorkItem(db, ashaActor, {
      projectId: webProject.project.id,
      source: "list",
      type: "bug",
      title: "Checkout button unresponsive on Safari",
      description: "Clicking checkout does nothing on Safari/iOS; no console errors.",
      priority: "high",
      estimateDays: 1,
      assigneeId: asha.userId,
    });
    await createWorkItem(db, leoActor, {
      projectId: webProject.project.id,
      source: "list",
      type: "task",
      title: "Write onboarding docs for new hires",
      description: "Document local setup, seed data and the demo roster.",
      priority: "low",
      estimateDays: 1.5,
      assigneeId: leo.userId,
    });
    const filler5 = await createWorkItem(db, leoActor, {
      projectId: webProject.project.id,
      source: "list",
      type: "feature",
      title: "Add CSV export to reports page",
      description: "Let project leads export the reports table as CSV.",
      priority: "medium",
      estimateDays: 4,
      assigneeId: asha.userId,
    });
    const filler6 = await createWorkItem(db, leoActor, {
      projectId: webProject.project.id,
      source: "list",
      type: "improvement",
      title: "Speed up project dashboard load time",
      description: "Dashboard queries are slow with more than a few projects.",
      priority: "high",
      estimateDays: 2.5,
      assigneeId: ravi.userId,
    });
    await createWorkItem(db, leoActor, {
      projectId: webProject.project.id,
      source: "list",
      type: "research",
      title: "Evaluate websocket libraries for live updates",
      description: "Compare options for pushing live plan updates to the board.",
      priority: "low",
      estimateDays: 3,
    });
    const filler8 = await createWorkItem(db, leoActor, {
      projectId: webProject.project.id,
      source: "list",
      type: "support",
      title: "Investigate recurring login timeout reports",
      description: "A few users report their session expiring mid-task.",
      priority: "medium",
      estimateDays: 1,
      assigneeId: nina.userId,
    });

    await setItemTags(db, leoActor, { workItemId: filler1.id, names: ["frontend"] });
    await setItemTags(db, ashaActor, { workItemId: web3.id, names: ["frontend"] });
    await setItemTags(db, leoActor, { workItemId: filler5.id, names: ["api"] });
    await setItemTags(db, leoActor, { workItemId: filler6.id, names: ["client-x"] });

    // One done item, deliberately not WEB-3 so it doesn't interfere with the over-estimate scenario.
    await changeStatus(db, leoActor, { id: filler2.id, to: "done" });

    // Over-estimate setup for WEB-3: two submitted day plans on the two most recent working days,
    // each with one plan entry pointing at WEB-3 — getDaysWorked returns 2, isOverEstimate(2, 1) is true.
    //
    // day1 (the single most recent previous working day, the one `getSuggestions` reads) also gets a
    // WEB-5 plan entry and is EOD-submitted — Task 5.6's required end state: "Asha has a submitted
    // plan on the previous working day with WEB-3 and WEB-5 still in progress (EOD submitted, so
    // sprint 6's pending EOD section stays empty for her)". day2 keeps just WEB-3, unchanged, so
    // `getDaysWorked` still returns 2 for it.
    const holidays = new Set<string>();
    const today = localDate(WEB_TEAM_SCHEDULE, new Date());
    const day1 = previousWorkingDay(WEB_TEAM_SCHEDULE, today, holidays);
    const day2 = previousWorkingDay(WEB_TEAM_SCHEDULE, day1, holidays);
    for (const date of [day1, day2]) {
      const [plan] = await db
        .insert(dayPlans)
        .values({
          orgId: demoOrg.id,
          userId: asha.userId,
          projectId: webProject.project.id,
          date,
          noWork: false,
          planSubmittedAt: new Date(),
          ...(date === day1 ? { eodSubmittedAt: new Date() } : {}),
        })
        .returning({ id: dayPlans.id });
      await db.insert(planEntries).values({
        orgId: demoOrg.id,
        dayPlanId: plan.id,
        workItemId: web3.id,
        position: 0,
        status: "planned",
      });
      if (date === day1) {
        await db.insert(planEntries).values({
          orgId: demoOrg.id,
          dayPlanId: plan.id,
          workItemId: filler5.id,
          position: 1,
          status: "planned",
        });
      }
    }

    // WEB-3 and WEB-5 need to still be `in_progress` for `getSuggestions`'s "still in_progress"
    // condition; WEB-8 (below, Nina's yesterday item) is matched to the same status for consistency
    // — this seed predates `addEntry`/`submitPlan`, so nothing has ever transitioned any of them away
    // from the `open` status `createWorkItem` gave them above.
    await db
      .update(workItems)
      .set({ status: "in_progress", updatedAt: new Date() })
      .where(inArray(workItems.id, [web3.id, filler5.id, filler8.id]));

    // Task 6.5 (sprint 6): Nina has a submitted plan on the previous working day (`day1`, same date
    // Asha's over-estimate plans above use) with WEB-8 and no EOD — this is what Task 6.3's
    // "Yesterday's EOD" section shows as pending for her, per the sprint's manual test script step 8.
    const [ninaYesterdayPlan] = await db
      .insert(dayPlans)
      .values({
        orgId: demoOrg.id,
        userId: nina.userId,
        projectId: webProject.project.id,
        date: day1,
        noWork: false,
        planSubmittedAt: new Date(),
        // No `eodSubmittedAt`: this is deliberately left pending.
      })
      .returning({ id: dayPlans.id });
    await db.insert(planEntries).values({
      orgId: demoOrg.id,
      dayPlanId: ninaYesterdayPlan.id,
      workItemId: filler8.id,
      position: 0,
      status: "planned",
    });

    // Task 6.5 (sprint 6): one open blocker on WEB-5 raised by Asha — calls the real service (not a
    // raw insert) so this seed run also exercises `leadRecipients`/`notify` for free, same as
    // production. Left unresolved (manual test script step 7's "a `blocker_raised` row for Leo").
    await raiseBlocker(db, ashaActor, {
      workItemId: filler5.id,
      description: "Waiting on vendor API credentials for CSV export.",
      now: new Date(),
    });

    // Task 7.6: 30 calendar days of board/summary history for Leo, Asha and Ravi, a holiday, two
    // leave days for Ravi, and Nina's backdated join — all guarded by this same `!existingItem`
    // check so a second `pnpm db:seed:demo` run doesn't duplicate any of it.
    //
    // Deviation from this task's brief: it only calls out backdating Nina's `joinedAt` (she's the
    // "new joiner" scenario). But `addProjectMember` always sets `joinedAt: new Date()` for Leo,
    // Asha and Ravi too, and `isMemberOn` (src/lib/membership.ts, read by `getBoardSummary`'s
    // `computeMemberSummary`) excludes any date before a member's own `joinedAt`'s local date — so
    // without also backdating them, every history day below (all dated before "today") would be
    // invisible on their own Summary rows until 30 real days had passed since this seed first ran.
    // Backdating them here (well before the 30-day window) makes the seeded history actually show up.
    await db
      .update(projectMembers)
      .set({ joinedAt: new Date(Date.now() - 35 * 86_400_000) })
      .where(
        and(
          eq(projectMembers.projectId, webProject.project.id),
          inArray(projectMembers.userId, [leo.userId, asha.userId, ravi.userId]),
        ),
      );

    const historyItem = await createWorkItem(db, leoActor, {
      projectId: webProject.project.id,
      source: "list",
      type: "task",
      title: "Routine day-to-day work",
      description: "Catch-all item used to populate 30 days of board/summary history.",
      priority: "low",
      // High enough that `isOverEstimate` never trips for it, however many history days reuse it.
      estimateDays: 60,
    });

    const rangeStart = addDaysLocal(today, -29);
    const rangeEnd = addDaysLocal(today, -1);

    let holidayDate = addDaysLocal(today, -15);
    while (!isWorkingDay(WEB_TEAM_SCHEDULE, holidayDate, holidays)) holidayDate = addDaysLocal(holidayDate, 1);
    holidays.add(holidayDate);
    await db.insert(holidaysTable).values({
      orgId: demoOrg.id,
      workspaceId: webTeam.ws.id,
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
      .values([...raviLeaveDates].map((date) => ({ orgId: demoOrg.id, userId: ravi.userId, date, part: "full" as const })));

    // Task 8.4: a future holiday placeholder (the owner hasn't named the next national holidays
    // yet) and Asha's own upcoming leave, so the demo shows live leave-and-holidays data, not just
    // the past-dated history above.
    await db.insert(holidaysTable).values({
      orgId: demoOrg.id,
      workspaceId: webTeam.ws.id,
      date: addDaysLocal(today, 30),
      name: "Public holiday (placeholder)",
    });
    await db.insert(leavesTable).values({ orgId: demoOrg.id, userId: asha.userId, date: nextMonday(today), part: "full" });

    const historyMembers = [
      { userId: leo.userId, salt: 0, leaveDates: new Set<string>() },
      { userId: asha.userId, salt: 1, leaveDates: new Set<string>() },
      { userId: ravi.userId, salt: 2, leaveDates: raviLeaveDates },
    ];

    for (let d = rangeStart; d <= rangeEnd; d = addDaysLocal(d, 1)) {
      if (!isWorkingDay(WEB_TEAM_SCHEDULE, d, holidays)) continue;
      for (const m of historyMembers) {
        if (m.userId === asha.userId && (d === day1 || d === day2)) continue; // already seeded above
        if (m.leaveDates.has(d)) continue;
        const variant = historyVariant(d, m.salt);
        if (variant === "skip") continue;

        const [plan] = await db
          .insert(dayPlans)
          .values({
            orgId: demoOrg.id,
            userId: m.userId,
            projectId: webProject.project.id,
            date: d,
            noWork: false,
            planSubmittedAt: new Date(),
            latePlan: variant === "late",
            ...(variant === "missingEod" ? {} : { eodSubmittedAt: new Date() }),
          })
          .returning({ id: dayPlans.id });
        // A "planned" plan carries no completed/partial work; only a submitted EOD reports an
        // actual outcome, so `"missingEod"` dates stay `"planned"`.
        const entryStatus = variant === "missingEod" ? "planned" : entryStatusFor(d, m.salt);
        await db.insert(planEntries).values({
          orgId: demoOrg.id,
          dayPlanId: plan.id,
          workItemId: historyItem.id,
          position: 0,
          status: entryStatus,
          ...(entryStatus === "partial" ? { eodNote: PARTIAL_EOD_NOTE } : {}),
        });
      }
    }

    // Nina joined 10 days ago: she's already a project member (added above with `joinedAt: now`),
    // so backdate that same row rather than creating a second membership — no service override
    // parameter exists for this (see this task's controller notes).
    await db
      .update(projectMembers)
      .set({ joinedAt: new Date(Date.now() - 10 * 86_400_000) })
      .where(and(eq(projectMembers.projectId, webProject.project.id), eq(projectMembers.userId, nina.userId)));
  }

  // Task 9.5: the scheduler's catch-up for the previous working day, so the bell has scheduled
  // alerts to show (Leo gets that day's `plan_missing` and `eod_digest`). The clock is set a minute
  // before today's plan-due, so today's checks are left for `pnpm tick` in the manual test script.
  // Idempotent like everything else here: `check_runs` lets each check run once.
  const demoToday = localDate(WEB_TEAM_SCHEDULE, new Date());
  await runDueChecks(new Date(dueAt(WEB_TEAM_SCHEDULE, "plan", demoToday).getTime() - 60_000), db);

  return {
    orgCreated,
    superAdminCreated,
    workspacesCreated: [
      ...(webTeam.created ? ["web-team"] : []),
      ...(ops.created ? ["ops"] : []),
    ],
    usersCreated,
  };
}
