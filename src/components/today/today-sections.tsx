import { CalendarDaysIcon, CheckIcon, ClockIcon, FolderKanbanIcon } from "lucide-react";
import Link from "next/link";
import { ItemPicker } from "@/components/today/item-picker";
import { YesterdayEod } from "@/components/today/yesterday-eod";
import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { formatDay } from "@/lib/format";
import type { DayPlanSummary, TodayView, TodayWorkspaceView } from "@/server/queries/today";

function formatTime(d: Date): string {
  return d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
}

/**
 * The project's state for today at a glance. "Overdue" compares the due instants `getTodayView`
 * already computed with `now`, so it needs no timezone logic of its own; a non-working day is never
 * overdue.
 */
function ProjectStatusBadges({
  dayPlan,
  workspace,
  now,
}: {
  dayPlan: DayPlanSummary | null;
  workspace: TodayWorkspaceView["workspace"];
  now: Date;
}) {
  if (dayPlan?.noWork) return <Badge variant="secondary">No work today</Badge>;

  const planSubmitted = !!dayPlan?.planSubmittedAt;
  return (
    <>
      {planSubmitted ? (
        <Badge variant="secondary">
          <CheckIcon aria-hidden="true" className="text-emerald-600" />
          Plan submitted
        </Badge>
      ) : workspace.isWorkingDay && now > workspace.planDue ? (
        <Badge variant="destructive">Plan overdue</Badge>
      ) : (
        <Badge variant="outline">Plan not submitted</Badge>
      )}
      {dayPlan?.latePlan && <Badge variant="destructive">Late</Badge>}
      {dayPlan?.eodSubmittedAt ? (
        <Badge variant="secondary">
          <CheckIcon aria-hidden="true" className="text-emerald-600" />
          EOD submitted
        </Badge>
      ) : (
        planSubmitted && workspace.isWorkingDay && now > workspace.eodDue && <Badge variant="destructive">EOD overdue</Badge>
      )}
    </>
  );
}

/**
 * The Today view: one section per workspace (its local date, and plan/EOD due times), each listing
 * the actor's projects there as cards. Per-project plan/EOD entries, suggestions and "+ New work
 * item" are the interactive `ItemPicker`; the workspace/date/due-time header here stays read-only.
 */
export function TodaySections({ view, now }: { view: TodayView; now: Date }) {
  if (view.length === 0) {
    return (
      <Empty className="border bg-card">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FolderKanbanIcon />
          </EmptyMedia>
          <EmptyTitle>No projects yet</EmptyTitle>
          <EmptyDescription>
            You have not been added to any project yet. Once a workspace admin adds you, your daily plan shows up here.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="flex flex-col gap-10">
      {view.map(({ workspace, projects }) => (
        <section key={workspace.id} aria-labelledby={`ws-${workspace.id}`} className="flex flex-col gap-4">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div className="flex flex-col gap-1">
              <h2 id={`ws-${workspace.id}`} className="text-lg font-semibold tracking-tight">
                {workspace.name}
              </h2>
              <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <CalendarDaysIcon aria-hidden="true" className="size-4" />
                <span>{formatDay(workspace.date)}</span>
                {!workspace.isWorkingDay && <Badge variant="outline">Not a working day</Badge>}
              </p>
            </div>
            <dl className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
              <div className="flex items-center gap-1.5">
                <ClockIcon aria-hidden="true" className="size-4 text-muted-foreground" />
                <dt className="text-muted-foreground">Plan due by</dt>
                <dd className="font-medium tabular-nums">{formatTime(workspace.planDue)}</dd>
              </div>
              <div className="flex items-center gap-1.5">
                <ClockIcon aria-hidden="true" className="size-4 text-muted-foreground" />
                <dt className="text-muted-foreground">EOD due by</dt>
                <dd className="font-medium tabular-nums">{formatTime(workspace.eodDue)}</dd>
              </div>
            </dl>
          </div>

          <ul className="flex flex-col gap-4">
            {projects.map(({ project, dayPlan, entries, suggestions, yesterday }) => (
              <li key={project.id}>
                <Card>
                  <CardHeader className="border-b">
                    <CardTitle>
                      <h3 className="text-base font-semibold">
                        <Link href={`/w/${workspace.slug}/p/${project.key}/work-items`} className="hover:underline">
                          {project.name} <span className="font-normal text-muted-foreground">({project.key})</span>
                        </Link>
                      </h3>
                    </CardTitle>
                    <CardAction className="flex flex-wrap justify-end gap-1.5">
                      <ProjectStatusBadges dayPlan={dayPlan} workspace={workspace} now={now} />
                    </CardAction>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-6">
                    {/* First, because yesterday's EOD is only open until today's plan-due. */}
                    {yesterday && <YesterdayEod yesterday={yesterday} />}
                    <ItemPicker
                      projectId={project.id}
                      date={workspace.date}
                      dayPlan={dayPlan}
                      entries={entries}
                      suggestions={suggestions}
                    />
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
