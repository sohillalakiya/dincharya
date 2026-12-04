import Link from "next/link";
import { BoardBlockerList } from "@/components/board/board-blocker-list";
import { BoardLeaveActions } from "@/components/board/leave-actions";
import { workItemLink } from "@/lib/links";
import type { BoardMemberRow } from "@/server/board/day";

const PLAN_STATE_LABELS: Record<BoardMemberRow["planState"], string> = {
  submitted: "Submitted",
  late: "Late",
  no_plan: "No plan",
  no_work: "No work today",
  on_leave_full: "On leave",
  on_leave_half: "On leave",
  not_yet_due: "Not yet due",
  not_working_day: "Not a working day",
};

const EOD_STATE_LABELS: Record<Exclude<BoardMemberRow["eodState"], null>, string> = {
  submitted: "Submitted",
  late: "Late",
  missing_eod: "Missing EOD",
  not_yet_due: "Not yet due",
};

/**
 * One member's row on the Day tab: plan/EOD state, a half-day leave badge, their entries for the
 * date and their (project-wide) open blockers. The half-day badge is rendered from `leavePart`
 * directly rather than `planState`, since `planState` collapses half-day leave into `no_plan` once
 * plan-due has passed (see `BoardMemberRow.leavePart`'s doc comment in `server/board/day.ts`).
 */
export function MemberRow({
  member,
  wsSlug,
  projectKey,
  date,
  canManageLeave,
}: {
  member: BoardMemberRow;
  wsSlug: string;
  projectKey: string;
  date: string;
  canManageLeave: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border p-4">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-medium">{member.name}</span>
        <span className="text-muted-foreground">({member.role})</span>
        <span className="rounded-full bg-muted px-2 py-0.5 text-xs">{PLAN_STATE_LABELS[member.planState]}</span>
        {member.eodState && <span className="rounded-full bg-muted px-2 py-0.5 text-xs">{EOD_STATE_LABELS[member.eodState]}</span>}
        {(member.leavePart === "am" || member.leavePart === "pm") && (
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs">Half-day leave ({member.leavePart.toUpperCase()})</span>
        )}
        {canManageLeave && <BoardLeaveActions key={date} userId={member.userId} defaultDate={date} leaveId={member.leaveId} />}
      </div>

      {member.entries.length === 0 ? (
        <p className="text-sm text-muted-foreground">No entries.</p>
      ) : (
        <ul className="flex flex-col gap-2">
          {member.entries.map((entry) => (
            <li key={entry.id} className="rounded-lg border border-border p-3 text-sm">
              <div className="flex flex-wrap items-center gap-2">
                <Link href={workItemLink(wsSlug, projectKey, entry.number)} className="font-mono hover:underline">
                  {projectKey}-{entry.number}
                </Link>
                <Link href={workItemLink(wsSlug, projectKey, entry.number)} className="hover:underline">
                  {entry.title}
                </Link>
                <span className="text-muted-foreground">{entry.type}</span>
                <span className="text-muted-foreground">{entry.priority}</span>
                {entry.tags.map((t) => (
                  <span key={t.id} style={{ backgroundColor: t.color }} className="rounded-full px-2 py-0.5 text-xs text-white">
                    {t.name}
                  </span>
                ))}
                {entry.overEstimate && (
                  <span className="rounded-full bg-destructive/10 px-2 py-0.5 text-xs text-destructive">
                    Over estimate ({entry.daysWorked}/{entry.estimateDays}d)
                  </span>
                )}
              </div>
              {entry.todayNote && <p className="mt-1 whitespace-pre-wrap">{entry.todayNote}</p>}
              <p className="mt-1 text-muted-foreground">Status: {entry.status}</p>
              {entry.eodNote && <p className="mt-1 whitespace-pre-wrap">EOD: {entry.eodNote}</p>}
              <p className="mt-1 text-muted-foreground">{entry.itemCompleted ? "Marked complete" : "Not completed"}</p>
            </li>
          ))}
        </ul>
      )}

      {member.openBlockers.length > 0 && (
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-medium">Open blockers</h3>
          <BoardBlockerList blockers={member.openBlockers} wsSlug={wsSlug} projectKey={projectKey} />
        </div>
      )}
    </div>
  );
}
