import { and, asc, desc, eq, inArray, isNotNull, isNull } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { effectiveEntryStatus, effectiveEodNote, loadHolidaySet } from "@/lib/day-lock";
import { isOverEstimate } from "@/lib/estimate";
import { boardLink } from "@/lib/links";
import type {
  DigestMember,
  DigestOpenBlocker,
  DigestOverEstimateItem,
  DigestUnfinishedEntry,
  EodDigestPayload,
  PlanMissingPayload,
  PlanReminderPayload,
  ScheduledContext,
} from "@/lib/notifications";
import { type createDb, db as defaultDb } from "@/server/db";
import {
  blockers,
  checkRuns,
  dayPlans,
  planEntries,
  projects,
  user,
  workItemNotes,
  workItems,
  workspaces,
} from "@/server/db/schema";
import { logError, logInfo } from "@/server/log";
import { leadRecipients, notify, type Tx } from "@/server/notify";
import { sharedWorkItem } from "@/server/work-item-visibility";
import { getDaysWorked } from "@/server/queries/work-items";
import { isLocked, isPastDue, isWorkingDay, localDate, previousWorkingDay, type WsClock } from "@/server/time";
import { buildDigest } from "./digest";
import { getEligibleMembers } from "./eligible";
import { pruneMcpRateLimits } from "@/server/mcp/rate-limit";
import { pruneMcpWriteLog } from "@/server/services/mcp-activity";
import { pruneUnusedOAuthClients } from "@/server/services/oauth-grants";

type Db = ReturnType<typeof createDb>;

export type CheckKind = "plan_missing" | "eod_digest";

/** One check that was due in this run. `sent` counts the notification rows written; 0 when it already ran or had nothing to report. */
export type TickCheck = { projectKey: string; date: string; kind: CheckKind; sent: number };

export type TickSummary = {
  ranAt: string;
  workspaces: Array<{ slug: string; checks: TickCheck[]; error?: string }>;
};

type WorkspaceRow = typeof workspaces.$inferSelect;
type ProjectRow = { id: string; orgId: string; key: string; name: string };

/**
 * Claims one check for a project and day: `INSERT ... ON CONFLICT DO NOTHING RETURNING id` on the
 * unique (project_id, date, kind). True when this call inserted the row, so it, and only it, may send
 * the check's notifications. Called inside the transaction that writes them, so a failure later in
 * that transaction rolls the claim back too and the next run retries.
 *
 * Deviation from the plan's literal signature: `orgId` is added, because `check_runs.org_id` is
 * `NOT NULL` (same precedent as `notify`'s own `orgId`).
 */
export async function claimCheck(
  tx: Tx,
  { orgId, projectId, date, kind }: { orgId: string; projectId: string; date: string; kind: CheckKind },
): Promise<boolean> {
  const rows = await tx
    .insert(checkRuns)
    .values({ orgId, projectId, date, kind })
    .onConflictDoNothing({ target: [checkRuns.projectId, checkRuns.date, checkRuns.kind] })
    .returning({ id: checkRuns.id });
  return rows.length > 0;
}

/**
 * The scheduled check (see docs/architecture/scheduler.md). For each workspace, in its own timezone,
 * for the previous working day and today (when today is a working day, not a holiday), and for each
 * active (not archived) project:
 * - after plan-due: one `plan_missing` to each lead (or the WS admins when the project has no lead)
 *   listing the eligible members with no submitted plan, and, for today only, one `plan_reminder` to
 *   each of those members;
 * - after EOD-due: one `eod_digest` to each lead, unless the digest is empty.
 *
 * Each check is claimed once per project and day in `check_runs`, in the same transaction as its
 * notifications, so repeated or concurrent runs send nothing twice. A failing workspace is logged
 * and reported with `error`, and the other workspaces still run.
 */
export async function runDueChecks(now: Date, db: Db = defaultDb): Promise<TickSummary> {
  const wsRows = await db.select().from(workspaces).orderBy(asc(workspaces.createdAt), asc(workspaces.id));
  const summary: TickSummary = { ranAt: now.toISOString(), workspaces: [] };

  for (const ws of wsRows) {
    const checks: TickCheck[] = [];
    try {
      await runWorkspace(db, ws, now, checks);
      summary.workspaces.push({ slug: ws.slug, checks });
    } catch (error) {
      logError(`tick:${ws.id}`, error, { workspace: ws.slug });
      summary.workspaces.push({ slug: ws.slug, checks, error: error instanceof Error ? error.message : String(error) });
    }
  }

  // Housekeeping for the AI assistant endpoint (`ISSUES.md` M1, M2, M3): old rate-limit windows, write
  // log rows, and self-registered OAuth apps nobody allowed. A failure here is logged and never fails the tick: it isn't a workspace's check.
  try {
    const [windows, logRows, apps] = await Promise.all([pruneMcpRateLimits(db, now), pruneMcpWriteLog(db, now), pruneUnusedOAuthClients(db, now)]);
    if (windows + logRows + apps > 0) logInfo("tick pruned mcp rows", { windows, logRows, apps });
  } catch (error) {
    logError("tick:mcp-prune", error);
  }

  logInfo("tick finished", {
    ranAt: summary.ranAt,
    sent: summary.workspaces.reduce((n, w) => n + w.checks.reduce((m, c) => m + c.sent, 0), 0),
    failedWorkspaces: summary.workspaces.filter((w) => w.error).map((w) => w.slug),
  });
  return summary;
}

/** Throws a `RangeError` naming the zone when `timezone` is not an IANA zone the runtime knows. */
function assertValidTimezone(timezone: string): void {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: timezone });
  } catch {
    throw new RangeError(`Invalid timezone: ${timezone}`);
  }
}

async function runWorkspace(db: Db, ws: WorkspaceRow, now: Date, checks: TickCheck[]): Promise<void> {
  assertValidTimezone(ws.timezone);
  const clock: WsClock = ws;
  // No working days at all would make `previousWorkingDay` loop forever; such a workspace has nothing due.
  if (ws.workingDays.length === 0) return;

  const holidays = await loadHolidaySet(db, ws.id);
  const today = localDate(clock, now);
  const days = [{ date: previousWorkingDay(clock, today, holidays), isToday: false }];
  if (isWorkingDay(clock, today, holidays)) days.push({ date: today, isToday: true });

  const projectRows: ProjectRow[] = await db
    .select({ id: projects.id, orgId: projects.orgId, key: projects.key, name: projects.name })
    .from(projects)
    .where(and(eq(projects.workspaceId, ws.id), isNull(projects.archivedAt)))
    .orderBy(asc(projects.key));

  for (const { date, isToday } of days) {
    const pastPlanDue = isPastDue(clock, "plan", now, date);
    const pastEodDue = isPastDue(clock, "eod", now, date);
    for (const project of projectRows) {
      const ctx: ScheduledContext = { projectId: project.id, projectKey: project.key, projectName: project.name, wsSlug: ws.slug, date };
      if (pastPlanDue) {
        const sent = await runPlanCheck(db, { clock, project, ctx, isToday });
        checks.push({ projectKey: project.key, date, kind: "plan_missing", sent });
      }
      if (pastEodDue) {
        const sent = await runEodCheck(db, { clock, holidays, project, ctx, now });
        checks.push({ projectKey: project.key, date, kind: "eod_digest", sent });
      }
    }
  }
}

async function alreadyRan(db: Db, projectId: string, date: string, kind: CheckKind): Promise<boolean> {
  const [row] = await db
    .select({ id: checkRuns.id })
    .from(checkRuns)
    .where(and(eq(checkRuns.projectId, projectId), eq(checkRuns.date, date), eq(checkRuns.kind, kind)));
  return row !== undefined;
}

/** The submitted day plans of a project on a date (a draft that was never submitted is no plan). */
async function submittedPlans(db: Db, projectId: string, date: string) {
  return db
    .select({ id: dayPlans.id, userId: dayPlans.userId, noWork: dayPlans.noWork, eodSubmittedAt: dayPlans.eodSubmittedAt })
    .from(dayPlans)
    .where(and(eq(dayPlans.projectId, projectId), eq(dayPlans.date, date), isNotNull(dayPlans.planSubmittedAt)));
}

const toMember = (m: { userId: string; name: string }): DigestMember => ({ userId: m.userId, name: m.name });

async function runPlanCheck(
  db: Db,
  { clock, project, ctx, isToday }: { clock: WsClock; project: ProjectRow; ctx: ScheduledContext; isToday: boolean },
): Promise<number> {
  const { date } = ctx;
  // Cheap early exit for the common case (the check already ran); the claim below is what guarantees once-only.
  if (await alreadyRan(db, project.id, date, "plan_missing")) return 0;

  const [eligible, plans] = await Promise.all([
    getEligibleMembers(db, { projectId: project.id, date, ws: clock }),
    submittedPlans(db, project.id, date),
  ]);
  const planned = new Set(plans.map((p) => p.userId));
  const missing = eligible.filter((m) => !planned.has(m.userId)).map(toMember);

  return db.transaction(async (tx) => {
    if (!(await claimCheck(tx, { orgId: project.orgId, projectId: project.id, date, kind: "plan_missing" }))) return 0;
    if (missing.length === 0) return 0;

    const leads = [...new Set(await leadRecipients(tx, project.orgId, project.id))];
    const payload: PlanMissingPayload = { ...ctx, members: missing };
    await notify(tx, {
      orgId: project.orgId,
      recipientIds: leads,
      type: "plan_missing",
      payload,
      link: boardLink(ctx.wsSlug, ctx.projectKey, date),
    });
    let sent = leads.length;

    // A reminder to plan a day that is already over is useless, so catch-up runs send none.
    if (isToday) {
      const reminder: PlanReminderPayload = ctx;
      await notify(tx, {
        orgId: project.orgId,
        recipientIds: missing.map((m) => m.userId),
        type: "plan_reminder",
        payload: reminder,
        link: "/today",
      });
      sent += missing.length;
    }
    return sent;
  });
}

async function runEodCheck(
  db: Db,
  {
    clock,
    holidays,
    project,
    ctx,
    now,
  }: { clock: WsClock; holidays: Set<string>; project: ProjectRow; ctx: ScheduledContext; now: Date },
): Promise<number> {
  const { date } = ctx;
  if (await alreadyRan(db, project.id, date, "eod_digest")) return 0;

  const [eligible, plans, openBlockers, overEstimate] = await Promise.all([
    getEligibleMembers(db, { projectId: project.id, date, ws: clock }),
    submittedPlans(db, project.id, date),
    loadOpenBlockers(db, project.id),
    loadOverEstimate(db, project.id),
  ]);

  const planByUser = new Map(plans.map((p) => [p.userId, p]));
  const noPlan = eligible.filter((m) => !planByUser.has(m.userId)).map(toMember);
  const missingEod = eligible
    .filter((m) => {
      const plan = planByUser.get(m.userId);
      return plan !== undefined && !plan.noWork && plan.eodSubmittedAt === null;
    })
    .map(toMember);

  const unfinished = await loadUnfinished(db, {
    eligible,
    planByUser,
    locked: isLocked(clock, date, holidays, now),
  });

  const digest = buildDigest({ noPlan, missingEod, unfinished, openBlockers, overEstimate });

  return db.transaction(async (tx) => {
    if (!(await claimCheck(tx, { orgId: project.orgId, projectId: project.id, date, kind: "eod_digest" }))) return 0;
    if (digest === null) return 0;

    const leads = [...new Set(await leadRecipients(tx, project.orgId, project.id))];
    const payload: EodDigestPayload = { ...ctx, ...digest };
    await notify(tx, {
      orgId: project.orgId,
      recipientIds: leads,
      type: "eod_digest",
      payload,
      link: boardLink(ctx.wsSlug, ctx.projectKey, date),
    });
    return leads.length;
  });
}

/**
 * Partial and Not-done entries of the eligible members' submitted plans, in member-name then plan
 * order. Statuses go through the day lock the same way the board reads them, so a catch-up digest
 * sent after the lock shows a still-`planned` entry as Not done with the note "no EOD".
 */
async function loadUnfinished(
  db: Db,
  {
    eligible,
    planByUser,
    locked,
  }: {
    eligible: Array<{ userId: string; name: string }>;
    planByUser: Map<string, { id: string; noWork: boolean }>;
    locked: boolean;
  },
): Promise<DigestUnfinishedEntry[]> {
  const planOwners = new Map<string, { userId: string; name: string }>();
  for (const m of eligible) {
    const plan = planByUser.get(m.userId);
    if (plan && !plan.noWork) planOwners.set(plan.id, m);
  }
  if (planOwners.size === 0) return [];

  const rows = await db
    .select({
      dayPlanId: planEntries.dayPlanId,
      status: planEntries.status,
      eodNote: planEntries.eodNote,
      position: planEntries.position,
      workItemId: workItems.id,
      number: workItems.number,
      title: workItems.title,
    })
    .from(planEntries)
    .innerJoin(workItems, eq(planEntries.workItemId, workItems.id))
    .where(and(inArray(planEntries.dayPlanId, [...planOwners.keys()]), isNull(workItems.deletedAt)))
    .orderBy(asc(planEntries.position));

  const result: DigestUnfinishedEntry[] = [];
  for (const row of rows) {
    const status = effectiveEntryStatus(row.status, locked);
    if (status !== "partial" && status !== "not_done") continue;
    const owner = planOwners.get(row.dayPlanId)!;
    result.push({
      userId: owner.userId,
      name: owner.name,
      workItemId: row.workItemId,
      number: row.number,
      title: row.title,
      status,
      eodNote: effectiveEodNote(row.status, row.eodNote, locked),
    });
  }
  // Stable sort keeps plan order within each member.
  return result.sort((a, b) => a.name.localeCompare(b.name));
}

/** Every open blocker in the project, whatever its date, newest first. */
async function loadOpenBlockers(db: Db, projectId: string): Promise<DigestOpenBlocker[]> {
  const raiser = alias(user, "raiser");
  const rows = await db
    .select({
      blockerId: blockers.id,
      workItemId: workItems.id,
      number: workItems.number,
      title: workItems.title,
      description: blockers.description,
      raisedByName: raiser.name,
      raisedOn: blockers.raisedOn,
    })
    .from(blockers)
    .innerJoin(workItems, eq(blockers.workItemId, workItems.id))
    .innerJoin(raiser, eq(blockers.raisedBy, raiser.id))
    .where(and(eq(workItems.projectId, projectId), isNull(blockers.resolvedAt), isNull(workItems.deletedAt)))
    .orderBy(desc(blockers.raisedAt));
  return rows;
}

/**
 * Work items of the project that are over estimate and still being worked on (`open` or
 * `in_progress`), with their latest overrun reason. Done and cancelled items are left out (agent's
 * call): they need no follow-up, and would otherwise put the same item in every digest forever.
 */
async function loadOverEstimate(db: Db, projectId: string): Promise<DigestOverEstimateItem[]> {
  const items = await db
    .select({
      workItemId: workItems.id,
      number: workItems.number,
      title: workItems.title,
      estimateDays: workItems.estimateDays,
      originalEstimateDays: workItems.originalEstimateDays,
    })
    .from(workItems)
    .where(
      and(eq(workItems.projectId, projectId), isNull(workItems.deletedAt), inArray(workItems.status, ["open", "in_progress"]), sharedWorkItem),
    )
    .orderBy(asc(workItems.number));
  if (items.length === 0) return [];

  const daysWorked = await getDaysWorked(
    db,
    items.map((i) => i.workItemId),
  );
  const over = items.filter((i) => isOverEstimate(daysWorked.get(i.workItemId) ?? 0, i.estimateDays));
  if (over.length === 0) return [];

  const notes = await db
    .select({ workItemId: workItemNotes.workItemId, body: workItemNotes.body })
    .from(workItemNotes)
    .where(
      and(
        inArray(
          workItemNotes.workItemId,
          over.map((i) => i.workItemId),
        ),
        eq(workItemNotes.kind, "overrun"),
        isNull(workItemNotes.deletedAt),
      ),
    )
    .orderBy(desc(workItemNotes.createdAt));
  const latestReason = new Map<string, string>();
  for (const n of notes) if (!latestReason.has(n.workItemId)) latestReason.set(n.workItemId, n.body);

  return over.map((i) => ({
    ...i,
    daysWorked: daysWorked.get(i.workItemId) ?? 0,
    latestOverrunReason: latestReason.get(i.workItemId) ?? null,
  }));
}
