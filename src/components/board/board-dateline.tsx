import { format, parseISO } from "date-fns";
import { MoonIcon } from "lucide-react";
import { InkTag } from "@/components/ink-tag";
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

/**
 * The Day tab's dateline: the board's day printed like the top of a register sheet. The date in
 * heavy condensed numerals (red when it isn't a working day), the weekday in English and Hindi, the
 * day's plan-due and EOD-due times with the next one marked, and one tally line of the day's counts.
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
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div className="flex items-end gap-4">
          <p
            aria-hidden="true"
            className={cn(
              "font-condensed -mb-1 text-[5.5rem] leading-[0.8] font-black tracking-[-0.02em] tabular-nums",
              offDay && "text-destructive",
            )}
          >
            {format(day, "d")}
          </p>
          <div className="flex flex-col gap-1">
            <span className="text-xs font-bold tracking-[0.16em] uppercase [word-spacing:0.2em]">{format(day, "MMMM yyyy")}</span>
            <div className="flex items-baseline gap-3">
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
        </div>

        <dl className="flex gap-8">
          <div className="flex flex-col gap-0.5">
            <dt className="flex items-center gap-1.5 text-[0.8125rem] text-muted-foreground">
              <SunriseMark className="size-4 shrink-0 text-foreground" />
              Plan due
              {next === "plan" && <InkTag tone="saffron">Next</InkTag>}
            </dt>
            <dd className="font-condensed text-[1.75rem] leading-none font-extrabold text-saffron-ink tabular-nums">
              {formatTime(calendar.planDue, calendar.timezone)}
            </dd>
          </div>
          <div className="flex flex-col gap-0.5">
            <dt className="flex items-center gap-1.5 text-[0.8125rem] text-muted-foreground">
              <MoonIcon aria-hidden="true" className="size-4 shrink-0 text-indigo-ink" strokeWidth={1.75} />
              EOD due
              {next === "eod" && <InkTag tone="indigo">Next</InkTag>}
            </dt>
            <dd className="font-condensed text-[1.75rem] leading-none font-extrabold text-indigo-ink tabular-nums">
              {formatTime(calendar.eodDue, calendar.timezone)}
            </dd>
          </div>
        </dl>
      </div>

      {/* One printed line: each count's numeral leads its label (dt stays first in the markup). */}
      <dl aria-label="Day's tally" className="flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t pt-3">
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
