import { CircleAlertIcon } from "lucide-react";
import Link from "next/link";
import { InkTag } from "@/components/ink-tag";
import { EOD_STATES, memberAnchor, needsAttention, PLAN_STATES, StateTag } from "@/components/board/member-states";
import { workItemLink } from "@/lib/links";
import type { BoardMemberRow } from "@/server/board/day";

// Desktop columns: attention mark · member · plan · EOD · the day's work · flags. Below lg the line
// stacks: mark and name, then the two stamps, then work and flags.
const ROW = "grid grid-cols-[1.25rem_minmax(0,1fr)] gap-x-3 lg:grid-cols-[1.25rem_minmax(8rem,1.1fr)_9.5rem_9.5rem_minmax(0,1.6fr)_minmax(0,1.4fr)] lg:items-center";
const HEAD = "text-[0.6875rem] font-bold tracking-[0.12em] text-muted-foreground uppercase [word-spacing:0.2em]";

function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

/**
 * The roster: the team on one sheet, a line per member, read top to bottom like a register. The
 * members needing attention come first (the caller orders them) and carry a red alert mark in the
 * leading column; each name jumps to that member's full sheet below.
 */
export function TeamRoster({ members, wsSlug, projectKey }: { members: BoardMemberRow[]; wsSlug: string; projectKey: string }) {
  return (
    <div className="flex flex-col">
      <div aria-hidden="true" className={`${ROW} hidden border-b py-2 lg:grid`}>
        <span />
        <span className={HEAD}>Member</span>
        <span className={HEAD}>Plan</span>
        <span className={HEAD}>EOD</span>
        <span className={HEAD}>Work</span>
        <span className={HEAD}>Flags</span>
      </div>
      <ul aria-label="Team at a glance" className="flex flex-col">
        {members.map((member) => {
          const attention = needsAttention(member);
          const overEstimate = member.entries.filter((e) => e.overEstimate).length;
          const halfDay = member.leavePart === "am" || member.leavePart === "pm";
          return (
            <li key={member.userId} className={`${ROW} gap-y-2 border-b py-2.5 text-sm`}>
              <span className="flex h-6 items-center">
                {attention && (
                  <>
                    <CircleAlertIcon aria-hidden="true" className="size-4 text-destructive" />
                    <span className="sr-only">Needs attention: </span>
                  </>
                )}
              </span>
              <span className="flex min-w-0 items-baseline gap-2">
                <a href={`#${memberAnchor(member.userId)}`} className="truncate font-semibold underline-offset-4 hover:underline">
                  {member.name}
                </a>
                {member.role === "lead" && <span className="text-xs text-muted-foreground">Lead</span>}
              </span>

              <span className="col-start-2 flex flex-wrap gap-1.5 lg:contents">
                <span className="lg:flex">
                  <StateTag {...PLAN_STATES[member.planState]} />
                </span>
                <span className="lg:flex">
                  {member.eodState ? <StateTag {...EOD_STATES[member.eodState]} /> : <span className="hidden text-muted-foreground lg:inline">—</span>}
                </span>
              </span>

              <span className="col-start-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 lg:contents">
                <span className="flex min-w-0 flex-wrap gap-x-2.5 gap-y-1">
                  {member.entries.length === 0 ? (
                    <span className="text-muted-foreground">No entries</span>
                  ) : (
                    member.entries.map((entry) => (
                      <Link
                        key={entry.id}
                        href={workItemLink(wsSlug, projectKey, entry.number)}
                        title={entry.title}
                        className="font-semibold text-indigo-ink tabular-nums underline-offset-4 hover:underline"
                      >
                        {projectKey}-{entry.number}
                      </Link>
                    ))
                  )}
                </span>
                <span className="flex flex-wrap gap-1.5">
                  {member.openBlockers.length > 0 && (
                    <InkTag tone="red">{plural(member.openBlockers.length, "open blocker", "open blockers")}</InkTag>
                  )}
                  {overEstimate > 0 && <InkTag tone="red">{plural(overEstimate, "item over estimate", "items over estimate")}</InkTag>}
                  {halfDay && <InkTag>Half-day leave ({member.leavePart!.toUpperCase()})</InkTag>}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
