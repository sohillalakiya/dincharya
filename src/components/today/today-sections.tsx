import { ArrowRightIcon, CheckIcon } from "lucide-react";
import Link from "next/link";
import { InkTag } from "@/components/ink-tag";
import { DayClosed } from "@/components/today/day-closed";
import { ItemPicker } from "@/components/today/item-picker";
import { YesterdayEod } from "@/components/today/yesterday-eod";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { formatDay, formatTime } from "@/lib/format";
import { ASSIGNEE_MINE, workItemsLink } from "@/lib/links";
import { isEodClosed, type DayPlanSummary, type TodayView, type TodayWorkspaceView } from "@/server/queries/today";

/**
 * The project's state for today, printed at the right of its heading. "Overdue" compares the due
 * instants `getTodayView` already computed with `now`, so it needs no timezone logic of its own; a
 * non-working day, or a day of full leave, is never overdue.
 */
function ProjectStatus({
  dayPlan,
  workspace,
  now,
}: {
  dayPlan: DayPlanSummary | null;
  workspace: TodayWorkspaceView["workspace"];
  now: Date;
}) {
  if (dayPlan?.noWork) return <InkTag>No work today</InkTag>;

  const planSubmitted = !!dayPlan?.planSubmittedAt;
  // Full-day leave excuses the day, as the Board reads it; half-day leave does not.
  const due = workspace.isWorkingDay && workspace.leave !== "full";
  return (
    <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1.5 text-[0.8125rem] text-muted-foreground">
      {planSubmitted ? (
        <span className="flex items-center gap-1.5">
          <CheckIcon aria-hidden="true" className="size-4 text-success" />
          <span>Plan submitted</span>
          <span className="tabular-nums">{formatTime(dayPlan.planSubmittedAt!, workspace.timezone)}</span>
          {!dayPlan.latePlan && <InkTag tone="success">On time</InkTag>}
        </span>
      ) : due && now > workspace.planDue ? (
        <span className="flex items-center gap-2">
          Plan not submitted · was due {formatTime(workspace.planDue, workspace.timezone)}
          <InkTag tone="red">Plan overdue</InkTag>
        </span>
      ) : (
        <span>Plan not submitted</span>
      )}
      {dayPlan?.latePlan && <InkTag tone="red">Late</InkTag>}
      {dayPlan?.eodSubmittedAt ? (
        <span className="flex items-center gap-1.5">
          <CheckIcon aria-hidden="true" className="size-4 text-success" />
          <span>EOD submitted</span>
          <span className="tabular-nums">{formatTime(dayPlan.eodSubmittedAt, workspace.timezone)}</span>
          {dayPlan.lateEod && <InkTag tone="red">Late</InkTag>}
        </span>
      ) : (
        planSubmitted && due && now > workspace.eodDue && <InkTag tone="red">EOD overdue</InkTag>
      )}
    </div>
  );
}

/**
 * The project sections of Today: one group per workspace, each project headed by its key in the
 * leaf's heavy narrow numerals over a 2px ink rule, then its plan, entries and EOD as one table.
 * The date and due times live on the calendar leaf; a workspace whose date differs from the leaf's
 * prints its own beside its name, and one that is off when the leaf's day isn't says so there.
 * A project whose EOD is in shows only `DayClosed`, linking to `actorId`'s row on its board.
 */
export function TodaySections({ view, now, actorId }: { view: TodayView; now: Date; actorId: string }) {
  if (view.length === 0) {
    return (
      <Empty className="border">
        <EmptyHeader>
          <EmptyTitle>No projects yet</EmptyTitle>
          <EmptyDescription>
            You have not been added to any project yet. Once a workspace admin adds you, your daily plan shows up here.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  const leaf = view[0].workspace;

  return (
    <div className="flex flex-col gap-12">
      {view.map(({ workspace, projects }) => (
        <section key={workspace.id} aria-labelledby={`ws-${workspace.id}`} className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 id={`ws-${workspace.id}`} className="text-[0.9375rem] font-semibold text-muted-foreground">
              {workspace.name}
            </h2>
            {workspace.date !== leaf.date && <span className="text-sm text-muted-foreground">{formatDay(workspace.date)}</span>}
            {/* The leaf prints the first workspace's day; another workspace that is off when the leaf
                isn't (its own schedule or holiday) says so here. */}
            {!workspace.isWorkingDay &&
              (workspace.date !== leaf.date || leaf.isWorkingDay || workspace.holidayName !== leaf.holidayName) && (
                <InkTag tone="red">{workspace.holidayName ? `Holiday · ${workspace.holidayName}` : "Not a working day"}</InkTag>
              )}
            <span aria-hidden="true" className="h-px min-w-8 flex-1 bg-border" />
          </div>

          <ul className="flex flex-col gap-12">
            {projects.map(({ project, dayPlan, entries, suggestions, myOpenItems, assignedToMe, assignedByMe, members, yesterday }) => (
              <li key={project.id} className="flex flex-col">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b-2 border-rule-strong pb-2.5">
                  <span aria-hidden="true" className="font-condensed text-[2.5rem] leading-[0.9] font-black tracking-[0.01em]">
                    {project.key}
                  </span>
                  <h3 className="mr-auto text-lg leading-tight font-bold">
                    <Link
                      href={`/w/${workspace.slug}/p/${project.key}/board`}
                      aria-label={`${project.name} (${project.key})`}
                      className="underline-offset-4 hover:underline"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <ProjectStatus dayPlan={dayPlan} workspace={workspace} now={now} />
                  {/* To the project's full list, narrowed to the member's own and unassigned items (user's call, 2026-12-08). */}
                  <Link
                    href={workItemsLink(workspace.slug, project.key, ASSIGNEE_MINE)}
                    aria-label={`All work items in ${project.name}`}
                    className="flex items-center gap-1 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    All work items
                    <ArrowRightIcon aria-hidden="true" className="size-4" />
                  </Link>
                </div>
                <div className="flex flex-col gap-6 pt-4">
                  {/* First, because yesterday's EOD is only open until today's plan-due. */}
                  {yesterday && <YesterdayEod yesterday={yesterday} projectKey={project.key} />}
                  {isEodClosed(dayPlan) ? (
                    <DayClosed
                      entries={entries}
                      boardHref={`/w/${workspace.slug}/p/${project.key}/board?${new URLSearchParams({ date: workspace.date, member: actorId })}`}
                    />
                  ) : (
                    <ItemPicker
                      projectId={project.id}
                      workspaceId={workspace.id}
                      projectKey={project.key}
                      date={workspace.date}
                      dayPlan={dayPlan}
                      entries={entries}
                      suggestions={suggestions}
                      myOpenItems={myOpenItems}
                      assignedToMe={assignedToMe}
                      assignedByMe={assignedByMe}
                      members={members}
                      actorId={actorId}
                      wsSlug={workspace.slug}
                      workItemsHref={workItemsLink(workspace.slug, project.key, ASSIGNEE_MINE)}
                    />
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
