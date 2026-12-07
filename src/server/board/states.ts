/**
 * Pure state-derivation rules for the project board (Task 7.1 of sprint 7): given one member's
 * `day_plans` row (or the lack of one) for one date, work out the plan and EOD state to show.
 * No database import here — the caller (the board day query, Task 7.2) loads the row, the leave
 * part, and the working-day/due-time booleans, and passes them in.
 */

import type { Actor } from "@/server/session";

/**
 * Whether the actor sees every member on this project's board (Day and Summary tabs) and can manage
 * their leave: the Super Admin, a workspace admin, or this project's lead. A plain member sees only
 * their own row, their own work items and blockers (project-board functionality.md, "Visibility").
 */
export function canSeeWholeBoard(actor: Actor, project: { id: string; workspaceId: string }): boolean {
  return actor.isSuperAdmin || actor.workspaceRoles[project.workspaceId] === "admin" || actor.projectRoles[project.id] === "lead";
}

/** The leave part covering a date, from `leaves.part`, or `null` when the member is not on leave. */
export type LeavePart = "full" | "am" | "pm" | null;

/**
 * The subset of a `day_plans` row these functions read. A full row (or `undefined`/`null`, when
 * no row exists for that user/project/date) can be passed straight in as `plan` — no mapping
 * needed.
 */
export type DayPlanSnapshot = {
  noWork: boolean;
  planSubmittedAt: Date | null;
  eodSubmittedAt: Date | null;
  latePlan: boolean;
  lateEod: boolean;
};

export type PlanState =
  | "submitted"
  | "late"
  | "no_plan"
  | "no_work"
  | "on_leave_full"
  | "on_leave_half"
  | "not_yet_due"
  | "not_working_day";

export type PlanStateInput = {
  plan: Pick<DayPlanSnapshot, "noWork" | "planSubmittedAt" | "latePlan"> | null | undefined;
  leavePart: LeavePart;
  isWorkingDay: boolean;
  pastPlanDue: boolean;
};

/**
 * The plan state to show for one member on one date.
 *
 * Precedence, highest first:
 * 1. `no_work` — "no work today" marks both plan and EOD submitted, so it's checked before the
 *    submitted-plan case even though it also has a `planSubmittedAt`.
 * 2. An actual submission (`planSubmittedAt` set) always wins — `late` or `submitted` — over
 *    leave, working-day and due-time, since real data outranks a derived default (e.g. someone
 *    who plans despite being marked on full-day leave still shows as having planned). On a
 *    non-working day it is never `late`: nothing is due, so a `latePlan` saved anyway (before
 *    submitting checked the working day, or before the day became a holiday) is ignored.
 * 3. `not_working_day` — holidays and non-working days (via `isWorkingDay`) have no plan-due
 *    concept at all, so this beats leave and due time.
 * 4. `on_leave_full` — full-day leave wins over "no plan", before or after plan-due.
 * 5. Before plan-due with still no plan: `on_leave_half` for a half-day (am/pm) leave, else
 *    `not_yet_due` (matching `eodState`'s not-yet-due rule).
 * 6. After plan-due with still no plan: `no_plan` — including half-day leave, which shows a
 *    half-day mark in the UI from `leavePart` directly rather than from this state.
 */
export function planState(input: PlanStateInput): PlanState {
  const { plan, leavePart, isWorkingDay, pastPlanDue } = input;

  if (plan?.noWork) return "no_work";
  if (plan?.planSubmittedAt) return plan.latePlan && isWorkingDay ? "late" : "submitted";
  if (!isWorkingDay) return "not_working_day";
  if (leavePart === "full") return "on_leave_full";
  if (!pastPlanDue) return leavePart === "am" || leavePart === "pm" ? "on_leave_half" : "not_yet_due";
  return "no_plan";
}

export type EodState = "submitted" | "late" | "missing_eod" | "not_yet_due" | null;

export type EodStateInput = {
  plan: Pick<DayPlanSnapshot, "noWork" | "planSubmittedAt" | "eodSubmittedAt" | "lateEod"> | null | undefined;
  isWorkingDay: boolean;
  pastEodDue: boolean;
};

/**
 * The EOD state to show for one member on one date. `null` means "no EOD state to show": either
 * there is no submitted plan to close out, or the plan is "no work today" (which never needs an
 * EOD update — see `src/server/db/schema/daily.ts`'s `noWork` column).
 *
 * Otherwise: `late`/`submitted` once an EOD update is in, else `not_yet_due` before EOD-due or
 * `missing_eod` after it. On a non-working day no EOD is due: an update that is in shows as
 * `submitted` (never `late`), and one that isn't shows nothing rather than `missing_eod`.
 */
export function eodState(input: EodStateInput): EodState {
  const { plan, isWorkingDay, pastEodDue } = input;

  if (!plan?.planSubmittedAt || plan.noWork) return null;
  if (plan.eodSubmittedAt) return plan.lateEod && isWorkingDay ? "late" : "submitted";
  if (!isWorkingDay) return null;
  return pastEodDue ? "missing_eod" : "not_yet_due";
}
