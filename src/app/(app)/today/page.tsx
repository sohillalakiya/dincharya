import { format, parseISO } from "date-fns";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { parseDateParam } from "@/lib/paging";
import { cn } from "@/lib/utils";
import { DayLeaf } from "@/components/today/day-leaf";
import { LiveClock } from "@/components/today/leaf-live";
import { PastDaySections } from "@/components/today/past-day-sections";
import { TodaySections } from "@/components/today/today-sections";
import { db } from "@/server/db";
import { getTodayView } from "@/server/queries/today";
import { requireActor } from "@/server/session";

// requireActor() reads headers() on every request, so this page can't be prerendered.
export const instant = false;

/**
 * Today: the calendar leaf on the left (the day, its due times and each project's plan and EOD
 * state), the project sections on the right. On narrow screens the leaf folds into a band on top.
 *
 * `?date=yyyy-MM-dd` opens an earlier day, read-only (user's call, 2026-12-08). Today's date, a
 * future one or a bad one goes back to plain `/today`; "today" is the leaf's (first) workspace's.
 */
export default async function TodayPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const actor = await requireActor();
  const now = new Date();
  const asked = sp.date === undefined ? undefined : parseDateParam(sp.date);
  if (sp.date !== undefined && !asked) redirect("/today");
  const view = await getTodayView(db, actor, now, asked ? { date: asked } : {});
  // Only an earlier day is shown this way; the view reports the real local date as `today`.
  if (asked && !(view[0] && asked < view[0].workspace.today)) redirect("/today");
  const firstDate = view[0]?.workspace.date;
  const past = !!view[0] && view[0].workspace.date < view[0].workspace.today;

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
            <h1 className="text-3xl font-extrabold tracking-[-0.015em]">{past ? "Your day" : "Today"}</h1>
            {firstDate && <p className="text-[0.9375rem] text-muted-foreground">{format(parseISO(firstDate), "EEEE, d MMMM yyyy")}</p>}
            {!past && view[0] && <LiveClock initial={now.toISOString()} timeZone={view[0].workspace.timezone} />}
            {past && (
              <Link href="/today" className="ml-auto flex items-center gap-1 text-sm font-medium underline-offset-4 hover:underline">
                Back to today
                <ArrowRightIcon aria-hidden="true" className="size-4" />
              </Link>
            )}
          </div>
          <p className="text-sm text-muted-foreground">
            {past
              ? "What you planned and reported that day. Past days can't be changed."
              : "Pick what you will work on for each project in the morning, and send your end-of-day update before you finish."}
          </p>
        </header>
        {past ? <PastDaySections view={view} actorId={actor.userId} /> : <TodaySections view={view} now={now} actorId={actor.userId} />}
      </div>
    </div>
  );
}
