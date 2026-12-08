import { format, parseISO } from "date-fns";
import { cn } from "@/lib/utils";
import { DayLeaf } from "@/components/today/day-leaf";
import { TodaySections } from "@/components/today/today-sections";
import { db } from "@/server/db";
import { getTodayView } from "@/server/queries/today";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

/**
 * Today: the calendar leaf on the left (the day, its due times and each project's plan and EOD
 * state), the project sections on the right. On narrow screens the leaf folds into a band on top.
 */
export default async function TodayPage() {
  const actor = await requireActor();
  const now = new Date();
  const view = await getTodayView(db, actor, now);
  const firstDate = view[0]?.workspace.date;

  return (
    <div className="mx-auto grid w-full max-w-[90rem] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[18.75rem_minmax(0,1fr)] lg:gap-10 lg:py-8">
      {view.length > 0 && (
        <aside className="lg:sticky lg:top-[5.5rem] lg:self-start">
          <DayLeaf view={view} now={now} />
        </aside>
      )}
      <div className={cn("flex min-w-0 flex-col gap-7", view.length > 0 ? "lg:col-start-2" : "lg:col-span-2")}>
        <header className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h1 className="text-3xl font-extrabold tracking-[-0.015em]">Today</h1>
            {firstDate && <p className="text-[0.9375rem] text-muted-foreground">{format(parseISO(firstDate), "EEEE, d MMMM yyyy")}</p>}
          </div>
          <p className="text-sm text-muted-foreground">
            Pick what you will work on for each project in the morning, and send your end-of-day update before you finish.
          </p>
        </header>
        <TodaySections view={view} now={now} actorId={actor.userId} />
      </div>
    </div>
  );
}
