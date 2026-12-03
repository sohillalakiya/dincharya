import Link from "next/link";
import type { TodayView } from "@/server/queries/today";

function formatTime(d: Date): string {
  return d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

/**
 * Read-only rendering of the Today view: one section per workspace (its local date, and whether
 * plan/EOD are due today), each listing the actor's projects there. Per-project plan/EOD entry and
 * suggestion UI is interactive and lands in Tasks 5.2-5.5; this task only shows the day's status.
 */
export function TodaySections({ view }: { view: TodayView }) {
  if (view.length === 0) {
    return <p className="mt-4 text-muted-foreground">You have not been added to any project yet.</p>;
  }

  return (
    <div className="mt-4 flex flex-col gap-6">
      {view.map(({ workspace, projects }) => (
        <section key={workspace.id} className="rounded-lg border p-4">
          <header className="mb-3 flex items-baseline justify-between">
            <h2 className="text-lg font-semibold">{workspace.name}</h2>
            <p className="text-sm text-muted-foreground">
              {workspace.date}
              {!workspace.isWorkingDay && <span className="ml-2">(not a working day)</span>}
            </p>
          </header>
          <p className="mb-3 text-xs text-muted-foreground">
            Plan due {formatTime(workspace.planDue)} &middot; EOD due {formatTime(workspace.eodDue)}
          </p>

          <ul className="flex flex-col gap-3">
            {projects.map(({ project, dayPlan, entries }) => (
              <li key={project.id} className="rounded border p-3">
                <div className="flex items-center justify-between">
                  <Link href={`/w/${workspace.slug}/p/${project.key}/work-items`} className="font-medium hover:underline">
                    {project.name} ({project.key})
                  </Link>
                  <span className="text-xs text-muted-foreground">
                    {dayPlan === null ? "No plan yet" : dayPlan.noWork ? "No work today" : "Plan started"}
                  </span>
                </div>
                {entries.length === 0 ? (
                  <p className="mt-2 text-sm text-muted-foreground">No plan entries yet.</p>
                ) : (
                  <ul className="mt-2 flex flex-col gap-1">
                    {entries.map((entry) => (
                      <li key={entry.id} className="text-sm">
                        {entry.title}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
