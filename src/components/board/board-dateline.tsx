import { format, parseISO } from "date-fns";
import { MoonIcon } from "lucide-react";
import { BoardWeek } from "@/components/board/board-week";
import { InkTag } from "@/components/ink-tag";
import { LeafEdge } from "@/components/leaf-head";
import { SunriseMark } from "@/components/logo";
import { formatTime, hindiWeekday } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { BoardCalendar, BoardCounts } from "@/server/board/day";

// The day's tally, in the board's own words. `alert` counts need a lead's attention once above zero,
// so they print in red ink then; the rest stay quiet.
const TALLY: Array<{ key: keyof BoardCounts; label: string; alert?: boolean }> = [
  { key: "plansSubmitted", label: "Plans submitted" },
  { key: "noPlan", label: "No plan", alert: true },
  { key: "eodsSubmitted", label: "EODs submitted" },
  { key: "missingEod", label: "Missing EOD", alert: true },
  { key: "onLeave", label: "On leave" },
  { key: "openBlockers", label: "Open blockers", alert: true },
  { key: "overEstimate", label: "Over estimate", alert: true },
];

/** Which due time comes next today, if any: the one a lead is waiting on. */
function nextDue(calendar: BoardCalendar): "plan" | "eod" | null {
  if (!calendar.isToday || !calendar.isWorkingDay) return null;
  if (!calendar.pastPlanDue) return "plan";
  if (!calendar.pastEodDue) return "eod";
  return null;
}

/** One printed due time: its mark, its label (with "Next" when it is the one being waited on), the time in its ink. */
function DueRow({ mark, label, time, ink, next }: { mark: React.ReactNode; label: string; time: string; ink: string; next?: React.ReactNode }) {
  return (
    <div className="flex h-9 items-center gap-2.5">
      {mark}
      <dt className="flex flex-1 items-center gap-1.5 text-[0.8125rem] whitespace-nowrap text-muted-foreground">
        {label}
        {next}
      </dt>
      <dd className={cn("font-condensed text-[1.75rem] leading-none font-extrabold whitespace-nowrap tabular-nums", ink)}>{time}</dd>
    </div>
  );
}

/**
 * The Day tab's dateline: the board's day printed as a leaf of the wall calendar laid across the
 * page, the same leaf Today prints at the desk (tear-off edge, punched holes, month and year in
 * tracked capitals) but read sideways: the date in heavy condensed numerals (red when it isn't a
 * working day) beside the weekday in English and Hindi, the week strip (each day steps the board to
 * that date), then the day's plan-due and EOD-due times with the next one marked. Under the leaf,
 * one tally line of the day's counts, closed by the 2px ink rule.
 */
export function BoardDateline({ date, calendar, counts }: { date: string; calendar: BoardCalendar; counts: BoardCounts }) {
  const day = parseISO(date);
  const offDay = !calendar.isWorkingDay;
  const next = nextDue(calendar);

  return (
    <section
      aria-label={`Day sheet for ${format(day, "EEEE, d MMMM yyyy")}`}
      className="flex flex-col gap-4 border-b-2 border-rule-strong pb-4"
    >
      <div className="rounded-[0.25rem] border bg-card text-card-foreground">
        <LeafEdge className="sm:gap-64 lg:gap-[28rem]" />

        <div className="flex flex-col gap-3 px-4 pt-3 pb-4 sm:px-5">
          <div className="flex justify-between text-xs font-bold tracking-[0.16em] uppercase">
            <span>{format(day, "MMMM")}</span>
            <span className="text-muted-foreground">{format(day, "yyyy")}</span>
          </div>

          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-end gap-x-4 gap-y-4 xl:grid-cols-[auto_minmax(0,1fr)_auto_auto] xl:gap-x-8">
            <p
              aria-hidden="true"
              className={cn(
                "font-condensed -mb-1 -ml-1 text-[7rem] leading-[0.8] font-black tracking-[-0.02em] tabular-nums sm:text-[8rem] xl:text-[9.5rem]",
                offDay && "text-destructive",
              )}
            >
              {format(day, "d")}
            </p>

            <div className="flex flex-col gap-1 border-b border-rule-strong pb-2">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span
                  className={cn(
                    "font-semicondensed text-[1.75rem] leading-none font-extrabold tracking-[0.02em] uppercase",
                    offDay && "text-destructive",
                  )}
                >
                  {format(day, "EEEE")}
                </span>
                <span lang="hi" className="font-devanagari text-base text-muted-foreground">
                  {hindiWeekday(date)}
                </span>
              </div>
              {calendar.holidayName ? (
                <p className="text-sm font-semibold text-destructive">Holiday · {calendar.holidayName}</p>
              ) : (
                offDay && <p className="text-sm font-semibold text-destructive">Not a working day</p>
              )}
            </div>

            {/* The week and the due times: under the date on smaller screens, its own columns from xl. */}
            <div className="col-span-2 flex flex-col gap-3 border-t pt-3 md:flex-row md:items-end md:justify-between md:gap-8 xl:contents">
              <div className="xl:flex xl:items-end xl:self-stretch xl:border-l xl:pl-8">
                <BoardWeek date={date} week={calendar.week} />
              </div>

              <dl className="grid gap-x-6 border-t pt-1 sm:grid-cols-2 md:grid-cols-1 md:border-t-0 md:border-l md:pt-0 md:pl-8 xl:content-end xl:self-stretch">
              <DueRow
                mark={<SunriseMark className="size-5 shrink-0 text-foreground" />}
                label="Plan due"
                next={next === "plan" && <InkTag tone="saffron">Next</InkTag>}
                time={formatTime(calendar.planDue, calendar.timezone)}
                ink="text-saffron-ink"
              />
              <DueRow
                mark={<MoonIcon aria-hidden="true" className="size-5 shrink-0 text-indigo-ink" strokeWidth={1.75} />}
                label="EOD due"
                next={next === "eod" && <InkTag tone="indigo">Next</InkTag>}
                time={formatTime(calendar.eodDue, calendar.timezone)}
                ink="text-indigo-ink"
              />
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* One printed line: each count's numeral leads its label (dt stays first in the markup). */}
      <dl aria-label="Day's tally" className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
        {TALLY.map(({ key, label, alert }) => {
          const flagged = alert && counts[key] > 0;
          return (
            <div key={key} className="flex items-baseline gap-1.5">
              <dt className={cn("order-2 text-[0.8125rem]", flagged ? "font-semibold text-destructive" : "text-muted-foreground")}>
                {label}
              </dt>
              <dd
                className={cn(
                  "font-condensed order-1 text-[1.5rem] leading-none font-extrabold tabular-nums",
                  flagged ? "text-destructive" : counts[key] === 0 && "text-muted-foreground",
                )}
              >
                {counts[key]}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
