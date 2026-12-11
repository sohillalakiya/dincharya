import Link from "next/link";
import { BoardBlockerList } from "@/components/board/board-blocker-list";
import { BoardLeaveActions } from "@/components/board/leave-actions";
import { assistantLabel, ENTRY_STATUSES, EOD_STATES, memberAnchor, PLAN_STATES, StateTag } from "@/components/board/member-states";
import { InkTag } from "@/components/ink-tag";
import { TagBadge } from "@/components/work-items/work-item-badges";
import { workItemLink } from "@/lib/links";
import type { BoardEntry, BoardMemberRow } from "@/server/board/day";

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** One entry as a ruled line: code, then the work with its note and EOD note, then how it went. */
function EntryItem({ entry, wsSlug, projectKey }: { entry: BoardEntry; wsSlug: string; projectKey: string }) {
  const status = ENTRY_STATUSES[entry.status] ?? { label: entry.status, tone: "plain" as const };
  const href = workItemLink(wsSlug, projectKey, entry.number);
  return (
    <li className="grid gap-x-4 gap-y-1.5 border-b py-3 text-sm sm:grid-cols-[4.5rem_minmax(0,1fr)_auto]">
      <Link href={href} className="w-fit pt-px font-semibold text-indigo-ink tabular-nums underline-offset-4 hover:underline">
        {projectKey}-{entry.number}
      </Link>
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <Link href={href} className="font-semibold underline-offset-4 hover:underline">
            {entry.title}
          </Link>
          <InkTag>{capitalize(entry.type)}</InkTag>
          <InkTag tone={entry.priority === "high" ? "red" : "plain"}>{capitalize(entry.priority)}</InkTag>
          {entry.tags.map((t) => (
            <TagBadge key={t.id} name={t.name} color={t.color} />
          ))}
          {entry.overEstimate && (
            <InkTag tone="red">
              Over estimate ({entry.daysWorked}/{entry.estimateDays}d)
            </InkTag>
          )}
        </div>
        {entry.todayNote && <p className="whitespace-pre-wrap text-muted-foreground">{entry.todayNote}</p>}
        {entry.eodNote && (
          <p className="whitespace-pre-wrap">
            <span className="font-semibold text-indigo-ink">EOD: </span>
            {entry.eodNote}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground sm:flex-col sm:items-end">
        <StateTag {...status} />
        <span>{entry.itemCompleted ? "Marked complete" : "Not completed"}</span>
      </div>
    </li>
  );
}

/**
 * One member's sheet on the Day tab, below the roster: their name and stamps over a 2px ink rule,
 * Record leave for those who manage it, then their entries as ruled lines and any open blockers.
 * The roster's line for this member links here by `memberAnchor`.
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
  const nameId = `${memberAnchor(member.userId)}-name`;
  return (
    <article id={memberAnchor(member.userId)} aria-labelledby={nameId} data-testid="member-row" className="flex scroll-mt-28 flex-col">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-rule-strong pb-2.5">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <h3 id={nameId} className="text-lg leading-tight font-bold">
            {member.name}
          </h3>
          <span className="text-xs text-muted-foreground">{member.role === "lead" ? "Lead" : "Member"}</span>
          <StateTag {...PLAN_STATES[member.planState]} />
          {member.eodState && <StateTag {...EOD_STATES[member.eodState]} />}
          {assistantLabel(member.assistant) && (
            <span className="text-xs text-muted-foreground">{assistantLabel(member.assistant)}</span>
          )}
          {(member.leavePart === "am" || member.leavePart === "pm") && (
            <InkTag>Half-day leave ({member.leavePart.toUpperCase()})</InkTag>
          )}
        </div>
        {canManageLeave && <BoardLeaveActions key={date} userId={member.userId} defaultDate={date} leaveId={member.leaveId} />}
      </div>

      {member.entries.length === 0 ? (
        <p className="border-b border-dashed py-4 text-sm text-muted-foreground">No entries.</p>
      ) : (
        <ul className="flex flex-col">
          {member.entries.map((entry) => (
            <EntryItem key={entry.id} entry={entry} wsSlug={wsSlug} projectKey={projectKey} />
          ))}
        </ul>
      )}

      {member.openBlockers.length > 0 && (
        <div className="flex flex-col gap-2 pt-4">
          <h4 className="flex items-center gap-1.5 text-sm font-semibold">
            Open blockers
            <InkTag tone="red">{member.openBlockers.length}</InkTag>
          </h4>
          <BoardBlockerList blockers={member.openBlockers} wsSlug={wsSlug} projectKey={projectKey} timezone={timezone} resolvableIds={resolvableIds} />
        </div>
      )}
    </article>
  );
}
