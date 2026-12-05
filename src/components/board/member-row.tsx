import { OctagonAlertIcon } from "lucide-react";
import Link from "next/link";
import { BoardBlockerList } from "@/components/board/board-blocker-list";
import { BoardLeaveActions } from "@/components/board/leave-actions";
import { Badge } from "@/components/ui/badge";
import { TagBadge } from "@/components/work-items/work-item-badges";
import { workItemLink } from "@/lib/links";
import { cn } from "@/lib/utils";
import type { BoardEntry, BoardMemberRow } from "@/server/board/day";

type Tone = "good" | "warn" | "bad" | "neutral";

const TONE_CLASS: Record<Tone, string> = {
  good: "bg-success/10 text-success",
  warn: "bg-saffron-wash text-saffron-ink",
  bad: "border-destructive bg-transparent text-destructive",
  neutral: "bg-secondary text-secondary-foreground",
};

// Each badge names what it is about ("Plan ...", "EOD ..."), since both can read "submitted" or "late".
const PLAN_STATES: Record<BoardMemberRow["planState"], { label: string; tone: Tone }> = {
  submitted: { label: "Plan submitted", tone: "good" },
  late: { label: "Plan late", tone: "warn" },
  no_plan: { label: "No plan", tone: "bad" },
  no_work: { label: "No work today", tone: "neutral" },
  on_leave_full: { label: "On leave", tone: "neutral" },
  on_leave_half: { label: "On leave", tone: "neutral" },
  not_yet_due: { label: "Plan not yet due", tone: "neutral" },
  not_working_day: { label: "Not a working day", tone: "neutral" },
};

const EOD_STATES: Record<Exclude<BoardMemberRow["eodState"], null>, { label: string; tone: Tone }> = {
  submitted: { label: "EOD submitted", tone: "good" },
  late: { label: "EOD late", tone: "warn" },
  missing_eod: { label: "Missing EOD", tone: "bad" },
  not_yet_due: { label: "EOD not yet due", tone: "neutral" },
};

const ENTRY_STATUSES: Record<string, { label: string; tone: Tone }> = {
  planned: { label: "Planned", tone: "neutral" },
  done: { label: "Done", tone: "good" },
  partial: { label: "Partial", tone: "warn" },
  not_done: { label: "Not done", tone: "bad" },
};

function StateBadge({ label, tone }: { label: string; tone: Tone }) {
  return <Badge className={TONE_CLASS[tone]}>{label}</Badge>;
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function EntryItem({ entry, wsSlug, projectKey }: { entry: BoardEntry; wsSlug: string; projectKey: string }) {
  const status = ENTRY_STATUSES[entry.status] ?? { label: entry.status, tone: "neutral" as const };
  const href = workItemLink(wsSlug, projectKey, entry.number);
  return (
    <li className="flex flex-col gap-2 rounded-lg border border-border bg-background p-3 text-sm">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <Link href={href} className="font-mono text-xs text-muted-foreground hover:text-foreground hover:underline">
          {projectKey}-{entry.number}
        </Link>
        <Link href={href} className="font-medium hover:underline">
          {entry.title}
        </Link>
        <Badge variant="outline">{capitalize(entry.type)}</Badge>
        <Badge variant="outline" className={cn(entry.priority === "high" && "border-destructive/30 text-destructive")}>
          {capitalize(entry.priority)}
        </Badge>
        {entry.tags.map((t) => (
          <TagBadge key={t.id} name={t.name} color={t.color} />
        ))}
        {entry.overEstimate && (
          <Badge variant="outline" className="border-destructive text-destructive">
            Over estimate ({entry.daysWorked}/{entry.estimateDays}d)
          </Badge>
        )}
      </div>
      {entry.todayNote && <p className="whitespace-pre-wrap text-foreground/90">{entry.todayNote}</p>}
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <StateBadge {...status} />
        <span>{entry.itemCompleted ? "Marked complete" : "Not completed"}</span>
      </div>
      {entry.eodNote && (
        <p className="rounded-md bg-muted/60 px-2.5 py-1.5 whitespace-pre-wrap">
          <span className="font-medium text-muted-foreground">EOD: </span>
          {entry.eodNote}
        </p>
      )}
    </li>
  );
}

/**
 * One member's card on the Day tab: plan/EOD state, a half-day leave badge, their entries for the
 * date and their (project-wide) open blockers. The half-day badge is rendered from `leavePart`
 * directly rather than `planState`, since `planState` collapses half-day leave into `no_plan` once
 * plan-due has passed (see `BoardMemberRow.leavePart`'s doc comment in `server/board/day.ts`).
 * The root keeps the `rounded-lg border border-border p-4` classes: board.spec.ts and leave.spec.ts
 * have located member rows by them (prefer `data-testid="member-row"`).
 */
export function MemberRow({
  member,
  wsSlug,
  projectKey,
  date,
  canManageLeave,
  timezone,
  resolvableIds,
}: {
  member: BoardMemberRow;
  wsSlug: string;
  projectKey: string;
  date: string;
  canManageLeave: boolean;
  timezone: string;
  /** Blockers whose Resolve shows for this actor. */
  resolvableIds: string[];
}) {
  return (
    <div data-testid="member-row" className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="text-base font-semibold">{member.name}</span>
          <Badge variant="outline" className="text-muted-foreground">
            {member.role === "lead" ? "Lead" : "Member"}
          </Badge>
          <StateBadge {...PLAN_STATES[member.planState]} />
          {member.eodState && <StateBadge {...EOD_STATES[member.eodState]} />}
          {(member.leavePart === "am" || member.leavePart === "pm") && (
            <StateBadge label={`Half-day leave (${member.leavePart.toUpperCase()})`} tone="neutral" />
          )}
        </div>
        {canManageLeave && <BoardLeaveActions key={date} userId={member.userId} defaultDate={date} leaveId={member.leaveId} />}
      </div>

      {member.entries.length === 0 ? (
        <p className="text-sm text-muted-foreground">No entries.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {member.entries.map((entry) => (
            <EntryItem key={entry.id} entry={entry} wsSlug={wsSlug} projectKey={projectKey} />
          ))}
        </ul>
      )}

      {member.openBlockers.length > 0 && (
        <div className="flex flex-col gap-2 border-t pt-3">
          <h3 className="flex items-center gap-1.5 text-sm font-medium">
            <OctagonAlertIcon aria-hidden="true" className="size-4 text-destructive" />
            Open blockers
            <Badge variant="outline" className="border-destructive text-destructive">{member.openBlockers.length}</Badge>
          </h3>
          <BoardBlockerList blockers={member.openBlockers} wsSlug={wsSlug} projectKey={projectKey} timezone={timezone} resolvableIds={resolvableIds} />
        </div>
      )}
    </div>
  );
}
