import { InkTag } from "@/components/ink-tag";
import type { BoardMemberRow } from "@/server/board/day";

type Tone = "plain" | "red" | "success" | "saffron";
type State = { label: string; tone: Tone };

// Each label names what it is about ("Plan ...", "EOD ..."), since both can read "submitted" or "late".
// Red is ink for what is late or missing; green for what is in; saffron for caution that is not lateness.
export const PLAN_STATES: Record<BoardMemberRow["planState"], State> = {
  submitted: { label: "Plan submitted", tone: "success" },
  late: { label: "Plan late", tone: "red" },
  no_plan: { label: "No plan", tone: "red" },
  no_work: { label: "No work today", tone: "plain" },
  on_leave_full: { label: "On leave", tone: "plain" },
  on_leave_half: { label: "On leave", tone: "plain" },
  not_yet_due: { label: "Plan not yet due", tone: "plain" },
  not_working_day: { label: "Not a working day", tone: "plain" },
};

export const EOD_STATES: Record<Exclude<BoardMemberRow["eodState"], null>, State> = {
  submitted: { label: "EOD submitted", tone: "success" },
  late: { label: "EOD late", tone: "red" },
  missing_eod: { label: "Missing EOD", tone: "red" },
  not_yet_due: { label: "EOD not yet due", tone: "plain" },
};

export const ENTRY_STATUSES: Record<string, State> = {
  planned: { label: "Planned", tone: "plain" },
  done: { label: "Done", tone: "success" },
  partial: { label: "Partial", tone: "saffron" },
  not_done: { label: "Not done", tone: "red" },
};

/** "Plan via assistant", "EOD via assistant" or both, or null when the member sent them in the app (`ISSUES.md` M3). */
export function assistantLabel(assistant: { plan: boolean; eod: boolean }): string | null {
  if (assistant.plan && assistant.eod) return "Plan & EOD via assistant";
  if (assistant.plan) return "Plan via assistant";
  if (assistant.eod) return "EOD via assistant";
  return null;
}

export function StateTag({ label, tone }: State) {
  return <InkTag tone={tone}>{label}</InkTag>;
}

/**
 * Whether a member's line needs a lead's attention now: something is missing (no plan after
 * plan-due, no EOD after EOD-due), blocked, or running over estimate. A plan or EOD that came in
 * late is already in, so it shows red but does not lift the line to the top.
 */
export function needsAttention(member: BoardMemberRow): boolean {
  return (
    member.planState === "no_plan" ||
    member.eodState === "missing_eod" ||
    member.openBlockers.length > 0 ||
    member.entries.some((e) => e.overEstimate)
  );
}

/** Members needing attention first, each group keeping its incoming (alphabetical) order. */
export function attentionFirst(members: BoardMemberRow[]): BoardMemberRow[] {
  return [...members.filter(needsAttention), ...members.filter((m) => !needsAttention(m))];
}

/** The anchor of a member's sheet, which the roster line links to. */
export function memberAnchor(userId: string): string {
  return `member-${userId}`;
}
