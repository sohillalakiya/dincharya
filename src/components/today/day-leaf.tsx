import { CheckIcon, ChevronLeftIcon, ChevronRightIcon, Clock3Icon, MoonIcon } from "lucide-react";
import { addDays, format, parseISO } from "date-fns";
import Link from "next/link";
import { SunriseMark } from "@/components/logo";
import { LeafNow, LeafStamp } from "@/components/today/leaf-live";
import { LeafEdge, LeafHead } from "@/components/leaf-head";
import { formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { TodayProjectView, TodayView, TodayWorkspaceView } from "@/server/queries/today";

type Workspace = TodayWorkspaceView["workspace"];
type Tone = "muted" | "red" | "success";

export const TONE_CLASS: Record<Tone, string> = {
  muted: "text-muted-foreground",
  red: "text-destructive font-semibold",
  success: "text-success font-semibold",
};

const WEEK_HEADS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const LEAVE_TEXT = { full: "full day", am: "morning", pm: "afternoon" } as const;

/** `/today` for today itself, `/today?date=…` for an earlier day (user's call, 2026-12-08). */
export function dayHref(date: string, today: string): string {
  return date === today ? "/today" : `/today?date=${date}`;
}

function shiftDay(date: string, days: number): string {
  return format(addDays(parseISO(date), days), "yyyy-MM-dd");
}

type Line = { text: string; tone: Tone; done?: boolean };

/**
 * A past day's plan and EOD, read from the record rather than the clock: what was sent and when,
 * or "Missed" (user's call, 2026-12-08). Shared with the read-only day on the right.
 */
export function pastPlanLine(p: Pick<TodayProjectView, "dayPlan">, ws: Workspace): Line {
  const dp = p.dayPlan;
  if (dp?.noWork) return { text: "No work", tone: "muted" };
  if (dp?.planSubmittedAt) {
    const time = formatTime(dp.planSubmittedAt, ws.timezone);
    return dp.latePlan ? { text: `${time} · late`, tone: "red", done: true } : { text: `${time} · on time`, tone: "success", done: true };
  }
  if (!ws.isWorkingDay) return { text: "Not due", tone: "muted" };
  if (ws.leave === "full") return { text: "On leave", tone: "muted" };
  return { text: "Missed", tone: "red" };
}

/** A sent EOD, on any day: "Sent 18:10", or "Sent 19:40 · late" after EOD-due (D2, user's call 2026-12-10). */
function sentEodLine(sentAt: Date, late: boolean, ws: Workspace): Line {
  const time = formatTime(sentAt, ws.timezone);
  return late ? { text: `Sent ${time} · late`, tone: "red", done: true } : { text: `Sent ${time}`, tone: "success", done: true };
}

export function pastEodLine(p: Pick<TodayProjectView, "dayPlan">, ws: Workspace): Line {
  const dp = p.dayPlan;
  if (dp?.noWork) return { text: "No work", tone: "muted" };
  if (dp?.eodSubmittedAt) return sentEodLine(dp.eodSubmittedAt, dp.lateEod, ws);
  if (!ws.isWorkingDay) return { text: "Not due", tone: "muted" };
  if (ws.leave === "full") return { text: "On leave", tone: "muted" };
  // An EOD is owed only for a plan that was sent.
  return dp?.planSubmittedAt ? { text: "Missed", tone: "red" } : { text: "Not sent", tone: "muted" };
}

/** One project's plan state for the leaf, in the same words the project section uses. */
function planLine(p: TodayProjectView, ws: Workspace, now: Date): Line {
  if (ws.date < ws.today) return pastPlanLine(p, ws);
  const dp = p.dayPlan;
  if (dp?.noWork) return { text: "No work today", tone: "muted" };
  if (dp?.planSubmittedAt) {
    const time = formatTime(dp.planSubmittedAt, ws.timezone);
    return dp.latePlan ? { text: `${time} · late`, tone: "red", done: true } : { text: `${time} · on time`, tone: "success", done: true };
  }
  if (!ws.isWorkingDay) return { text: "Not due", tone: "muted" };
  // Full-day leave excuses the day's plan, as the Board reads it; half-day leave does not.
  if (ws.leave === "full") return { text: "On leave", tone: "muted" };
  if (now > ws.planDue) return { text: "Late · not submitted", tone: "red" };
  return { text: `Due ${formatTime(ws.planDue, ws.timezone)}`, tone: "muted" };
}

/** One project's EOD state for the leaf. Yesterday's pending EOD comes first: it closes at plan-due. */
export function eodLine(p: TodayProjectView, ws: Workspace, now: Date): Line {
  if (ws.date < ws.today) return pastEodLine(p, ws);
  const dp = p.dayPlan;
  if (p.yesterday) return { text: "Yesterday's pending", tone: "red" };
  if (dp?.noWork) return { text: "No work today", tone: "muted" };
  if (dp?.eodSubmittedAt) return sentEodLine(dp.eodSubmittedAt, dp.lateEod, ws);
  if (!ws.isWorkingDay) return { text: "Not due", tone: "muted" };
  if (ws.leave === "full") return { text: "On leave", tone: "muted" };
  if (dp?.planSubmittedAt && now > ws.eodDue) return { text: "Overdue", tone: "red" };
  return { text: `Due ${formatTime(ws.eodDue, ws.timezone)}`, tone: "muted" };
}

function StatusRows({ title, rows }: { title: string; rows: { key: string; label: string; line: ReturnType<typeof planLine> }[] }) {
  return (
    <div className="flex flex-col gap-1">
      <h3 className="text-[0.6875rem] font-bold tracking-[0.12em] text-muted-foreground uppercase">{title}</h3>
      <ul className="flex flex-col">
        {rows.map(({ key, label, line }) => (
          <li key={key} className="flex min-h-7 items-center justify-between gap-3 text-[0.8125rem]">
            <span className="min-w-0 truncate">{label}</span>
            <LeafStamp value={line.text} className={cn("flex shrink-0 items-center gap-1 tabular-nums", TONE_CLASS[line.tone])}>
              {line.done && <CheckIcon aria-hidden="true" className="size-3.5" />}
              {line.text}
            </LeafStamp>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The calendar leaf: the day printed the way an office wall calendar prints it. The date, the
 * weekday in English and Hindi, the day's due times, the week with off-days in red, and each
 * project's plan and EOD state. The first workspace sets the date; when workspaces keep different
 * dates or due times, each one's times print on their own rows.
 *
 * Earlier days open from the leaf (user's call, 2026-12-08): Previous / Next day under the date, and
 * each week day up to today is a link. A past day drops the "Now" row and reads its record.
 */
export function DayLeaf({ view, now }: { view: TodayView; now: Date }) {
  const first = view[0].workspace;
  const date = parseISO(first.date);
  const past = first.date < first.today;
  const offDay = !first.isWorkingDay;
  const sameClock = view.every(
    ({ workspace: ws }) =>
      ws.date === first.date &&
      formatTime(ws.planDue, ws.timezone) === formatTime(first.planDue, first.timezone) &&
      formatTime(ws.eodDue, ws.timezone) === formatTime(first.eodDue, first.timezone),
  );
  const projects = view.flatMap(({ workspace, projects }) => projects.map((p) => ({ p, ws: workspace })));
  const label = (p: TodayProjectView) => (projects.length > 1 ? p.project.name : `${p.project.name} (${p.project.key})`);

  return (
    <section
      aria-label={`Calendar for ${format(date, "EEEE, d MMMM yyyy")}`}
      className="rounded-[0.25rem] border bg-card text-card-foreground"
    >
      <LeafEdge />

      <div className="flex flex-col gap-4 px-5 pt-4 pb-5">
        <LeafHead date={first.date} offDay={offDay}>
          {first.holidayName ? (
            <p className="text-sm font-semibold text-destructive">Holiday · {first.holidayName}</p>
          ) : (
            offDay && <p className="text-sm font-semibold text-destructive">Not a working day</p>
          )}
          {first.leave && <p className="text-sm font-semibold text-destructive">On leave · {LEAVE_TEXT[first.leave]}</p>}
        </LeafHead>

        <nav aria-label="Other days" className="-mt-1 flex items-center justify-between gap-2 text-[0.8125rem]">
          <Link
            href={dayHref(shiftDay(first.date, -1), first.today)}
            className="flex items-center gap-0.5 font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            <ChevronLeftIcon aria-hidden="true" className="size-4" />
            Previous day
          </Link>
          {past && (
            <Link
              href={dayHref(shiftDay(first.date, 1), first.today)}
              className="flex items-center gap-0.5 font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Next day
              <ChevronRightIcon aria-hidden="true" className="size-4" />
            </Link>
          )}
        </nav>

        <dl className="flex flex-col border-b pb-3">
          {(sameClock ? [first] : view.map((v) => v.workspace)).map((ws) => (
            <div key={ws.id} className="flex flex-col">
              {!sameClock && <p className="pt-2 text-xs font-semibold text-muted-foreground">{ws.name}</p>}
              <div className="flex h-9 items-center gap-2.5">
                <SunriseMark className="size-5 shrink-0 text-foreground" />
                <dt className="flex-1 text-[0.8125rem] text-muted-foreground">Plan due</dt>
                <dd className="font-condensed text-2xl font-extrabold text-saffron-ink tabular-nums">
                  {formatTime(ws.planDue, ws.timezone)}
                </dd>
              </div>
              <div className="flex h-9 items-center gap-2.5">
                <MoonIcon aria-hidden="true" className="size-5 shrink-0 text-indigo-ink" strokeWidth={1.75} />
                <dt className="flex-1 text-[0.8125rem] text-muted-foreground">EOD due</dt>
                <dd className="font-condensed text-2xl font-extrabold text-indigo-ink tabular-nums">
                  {formatTime(ws.eodDue, ws.timezone)}
                </dd>
              </div>
            </div>
          ))}
          {!past && (
            <div className="flex h-9 items-center gap-2.5">
              <Clock3Icon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" strokeWidth={1.75} />
              <dt className="flex-1 text-[0.8125rem] text-muted-foreground">Now</dt>
              <dd className="font-condensed text-2xl font-extrabold tabular-nums">
                <LeafNow initial={now.toISOString()} timeZone={first.timezone} />
              </dd>
            </div>
          )}
        </dl>

        <div className="flex flex-col gap-2 border-b pb-3">
          <ol className="grid grid-cols-7 text-center" aria-label={past ? "That week" : "This week"}>
            {first.week.map((day, i) => {
              const selected = day.date === first.date;
              const isToday = day.date === first.today;
              const dayClass = cn(
                "font-condensed grid size-8 place-items-center rounded-full text-lg font-extrabold tabular-nums",
                !day.isWorkingDay && "text-destructive",
                selected && "border-[1.5px] border-rule-strong",
                // Today, when another day is open: a quiet mark to find the way back.
                isToday && !selected && "bg-muted",
              );
              return (
                <li key={day.date} className="flex flex-col items-center gap-1">
                  <span className={cn("text-[0.6875rem] font-semibold tracking-[0.06em] text-muted-foreground uppercase", !day.isWorkingDay && "text-destructive")}>
                    {WEEK_HEADS[i]}
                  </span>
                  {day.date > first.today || selected ? (
                    <span aria-current={selected ? "date" : undefined} className={dayClass}>
                      {Number(day.date.slice(8))}
                    </span>
                  ) : (
                    <Link
                      href={dayHref(day.date, first.today)}
                      aria-label={isToday ? "Today" : format(parseISO(day.date), "EEEE d MMMM")}
                      className={cn(dayClass, "transition-colors hover:bg-muted")}
                    >
                      {Number(day.date.slice(8))}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
          {first.week.some((day) => day.holidayName) && (
            <ul className="flex flex-col gap-0.5 text-xs text-destructive">
              {first.week
                .filter((day) => day.holidayName)
                .map((day) => (
                  <li key={day.date}>
                    <span className="font-semibold tabular-nums">{format(parseISO(day.date), "EEE d")}</span> · {day.holidayName}
                  </li>
                ))}
            </ul>
          )}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:gap-8 lg:flex-col lg:gap-3">
          <StatusRows
            title="Plan"
            rows={projects.map(({ p, ws }) => ({ key: p.project.id, label: label(p), line: planLine(p, ws, now) }))}
          />
          <StatusRows
            title="EOD"
            rows={projects.map(({ p, ws }) => ({ key: p.project.id, label: label(p), line: eodLine(p, ws, now) }))}
          />
        </div>
      </div>
    </section>
  );
}
