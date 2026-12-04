import Link from "next/link";
import { ItemPicker } from "@/components/today/item-picker";
import { NewItemDialog } from "@/components/today/new-item-dialog";
import { YesterdayEod } from "@/components/today/yesterday-eod";
import type { TodayView } from "@/server/queries/today";

function formatTime(d: Date): string {
  return d.toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" });
}

/**
 * The Today view: one section per workspace (its local date, and plan/EOD due times), each listing
 * the actor's projects there. Per-project plan/EOD entries and suggestions are the interactive
 * `ItemPicker` (Task 5.4); the workspace/date/due-time header here stays read-only. Task 5.5's
 * "+ New work item" form (`NewItemDialog`) renders as a plain sibling next to `ItemPicker` inside
 * each project `<li>`, rather than reworking `ItemPicker`'s own internals.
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
            {projects.map(({ project, dayPlan, entries, suggestions, yesterday }) => (
              <li key={project.id} className="rounded border p-3">
                <div className="flex items-center justify-between">
                  <Link href={`/w/${workspace.slug}/p/${project.key}/work-items`} className="font-medium hover:underline">
                    {project.name} ({project.key})
                  </Link>
                  <span className="text-xs text-muted-foreground">
                    {dayPlan === null ? "No plan yet" : dayPlan.noWork ? "No work today" : "Plan started"}
                  </span>
                </div>
                <ItemPicker
                  projectId={project.id}
                  date={workspace.date}
                  dayPlan={dayPlan}
                  entries={entries}
                  suggestions={suggestions}
                />
                <div className="mt-2">
                  <NewItemDialog projectId={project.id} />
                </div>
                {yesterday && <YesterdayEod yesterday={yesterday} />}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
