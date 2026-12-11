import { ArrowRightIcon, CheckIcon } from "lucide-react";
import Link from "next/link";
import { ENTRY_STATUSES, StateTag } from "@/components/board/member-states";
import { InkTag } from "@/components/ink-tag";
import { pastEodLine, pastPlanLine, TONE_CLASS } from "@/components/today/day-leaf";
import { TagBadge } from "@/components/work-items/work-item-badges";
import { formatDay } from "@/lib/format";
import { workItemLink } from "@/lib/links";
import { cn } from "@/lib/utils";
import type { EntryView, TodayView, TodayWorkspaceView } from "@/server/queries/today";

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function StateLine({ label, line }: { label: string; line: ReturnType<typeof pastPlanLine> }) {
  return (
    <span className="flex items-center gap-1.5">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn("flex items-center gap-1 tabular-nums", TONE_CLASS[line.tone])}>
        {line.done && <CheckIcon aria-hidden="true" className="size-3.5" />}
        {line.text}
      </span>
    </span>
  );
}

/** One entry of a past day as a ruled line: code, the work with its plan and EOD notes, then how it went. */
function PastEntry({ entry, wsSlug, projectKey }: { entry: EntryView; wsSlug: string; projectKey: string }) {
  const href = workItemLink(wsSlug, projectKey, entry.number);
  const status = ENTRY_STATUSES[entry.status] ?? { label: entry.status, tone: "plain" as const };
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
          {entry.tags.map((t) => (
            <TagBadge key={t.id} name={t.name} color={t.color} />
          ))}
        </div>
        {entry.todayNote && <p className="whitespace-pre-wrap text-muted-foreground">{entry.todayNote}</p>}
        {entry.eodNote && (
          <p className="whitespace-pre-wrap">
            <span className="font-semibold text-indigo-ink">EOD: </span>
            {entry.eodNote}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-start gap-1.5 sm:justify-end">
        <StateTag {...status} />
        {entry.itemCompleted && <InkTag tone="success">Item completed</InkTag>}
      </div>
    </li>
  );
}

/**
 * A past day on `/today?date=…` (user's call, 2026-12-08): the actor's own plan and EOD for each of
 * their projects, read-only. One group per workspace and a heading per project, as on Today; then the
 * plan and EOD state, the entries with their notes and EOD status, and a link to the same day on the board.
 */
export function PastDaySections({ view, actorId }: { view: TodayView; actorId: string }) {
  const leaf = view[0]?.workspace;
  return (
    <div className="flex flex-col gap-12">
      {view.map(({ workspace, projects }: TodayWorkspaceView) => (
        <section key={workspace.id} aria-labelledby={`ws-${workspace.id}`} className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 id={`ws-${workspace.id}`} className="text-[0.9375rem] font-semibold text-muted-foreground">
              {workspace.name}
            </h2>
            {workspace.date !== leaf?.date && <span className="text-sm text-muted-foreground">{formatDay(workspace.date)}</span>}
            {!workspace.isWorkingDay && (
              <InkTag tone="red">{workspace.holidayName ? `Holiday · ${workspace.holidayName}` : "Not a working day"}</InkTag>
            )}
            <span aria-hidden="true" className="h-px min-w-8 flex-1 bg-border" />
          </div>

          <ul className="flex flex-col gap-12">
            {projects.map(({ project, dayPlan, entries }) => (
              <li key={project.id} className="flex flex-col">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b-2 border-rule-strong pb-2.5">
                  <span aria-hidden="true" className="font-condensed text-[2.5rem] leading-[0.9] font-black tracking-[0.01em]">
                    {project.key}
                  </span>
                  <h3 className="mr-auto text-lg leading-tight font-bold">
                    {project.name} <span className="sr-only">({project.key})</span>
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem]">
                    <StateLine label="Plan" line={pastPlanLine({ dayPlan }, workspace)} />
                    <StateLine label="EOD" line={pastEodLine({ dayPlan }, workspace)} />
                  </div>
                </div>
                {entries.length > 0 ? (
                  <ul className="flex flex-col">
                    {entries.map((entry) => (
                      <PastEntry key={entry.id} entry={entry} wsSlug={workspace.slug} projectKey={project.key} />
                    ))}
                  </ul>
                ) : (
                  <p className="border-b border-dashed py-4 text-sm text-muted-foreground">
                    {dayPlan?.noWork ? "No work on this project that day." : "No plan for this day."}
                  </p>
                )}
                <Link
                  href={`/w/${workspace.slug}/p/${project.key}/board?${new URLSearchParams({ date: workspace.date, member: actorId })}`}
                  className="flex w-fit items-center gap-1 self-end pt-3 text-sm font-medium underline-offset-4 hover:underline"
                >
                  View on the board
                  <ArrowRightIcon aria-hidden="true" className="size-4" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
