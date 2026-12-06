"use client";

import { format, parseISO } from "date-fns";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import type { WeekDay } from "@/server/queries/today";

const WEEK_HEADS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

/**
 * The dateline's week strip: Monday to Sunday of the board's date, printed like the leaf's (off-days
 * and holidays in red, the board's date ringed). Each day links to the board for that date, keeping
 * the other params (member, tags) the way `BoardFilters` and `BoardTabs` carry them, so a lead can step
 * through the week. Holiday names print under the strip.
 */
export function BoardWeek({ date, week }: { date: string; week: WeekDay[] }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function hrefFor(day: string) {
    const params = new URLSearchParams(searchParams.toString());
    params.set("date", day);
    return `${pathname}?${params.toString()}`;
  }

  const holidays = week.filter((day) => day.holidayName);

  return (
    <nav aria-label={`Week of ${format(parseISO(week[0].date), "d MMMM")}`} className="flex flex-col gap-2">
      <ol className="grid grid-cols-7 text-center md:grid-cols-[repeat(7,2.75rem)]">
        {week.map((day, i) => {
          const current = day.date === date;
          const offDay = !day.isWorkingDay;
          const name = format(parseISO(day.date), "EEEE d MMMM");
          return (
            <li key={day.date} className="flex justify-center">
              <Link
                href={hrefFor(day.date)}
                scroll={false}
                aria-current={current ? "date" : undefined}
                aria-label={day.holidayName ? `${name}, ${day.holidayName}` : offDay ? `${name}, not a working day` : name}
                className="group flex flex-col items-center gap-1 rounded-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span
                  className={cn(
                    "text-[0.6875rem] font-semibold tracking-[0.06em] text-muted-foreground uppercase",
                    offDay && "text-destructive",
                  )}
                >
                  {WEEK_HEADS[i]}
                </span>
                <span
                  className={cn(
                    "font-condensed grid size-9 place-items-center rounded-full text-lg font-extrabold tabular-nums transition-colors group-hover:bg-muted",
                    offDay && "text-destructive",
                    current && "border-[1.5px] border-rule-strong",
                  )}
                >
                  {Number(day.date.slice(8))}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      {holidays.length > 0 && (
        <ul className="flex flex-col gap-0.5 text-xs text-destructive">
          {holidays.map((day) => (
            <li key={day.date}>
              <span className="font-semibold tabular-nums">{format(parseISO(day.date), "EEE d")}</span> · {day.holidayName}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
