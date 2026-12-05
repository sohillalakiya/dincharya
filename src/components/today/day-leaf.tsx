import { CheckIcon, Clock3Icon, MoonIcon } from "lucide-react";
import { format, parseISO } from "date-fns";
import { SunriseMark } from "@/components/logo";
import { LeafNow, LeafStamp } from "@/components/today/leaf-live";
import { formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { TodayProjectView, TodayView, TodayWorkspaceView } from "@/server/queries/today";

type Workspace = TodayWorkspaceView["workspace"];
type Tone = "muted" | "red" | "success";

const TONE_CLASS: Record<Tone, string> = {
  muted: "text-muted-foreground",
  red: "text-destructive font-semibold",
  success: "text-success font-semibold",
};

const WEEK_HEADS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const LEAVE_TEXT = { full: "full day", am: "morning", pm: "afternoon" } as const;

function hindiWeekday(date: string): string {
  return new Intl.DateTimeFormat("hi-IN", { weekday: "long", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
}

/** One project's plan state for the leaf, in the same words the project section uses. */
function planLine(p: TodayProjectView, ws: Workspace, now: Date): { text: string; tone: Tone; done?: boolean } {
  const dp = p.dayPlan;
  if (dp?.noWork) return { text: "No work today", tone: "muted" };
  if (dp?.planSubmittedAt) {
    const time = formatTime(dp.planSubmittedAt, ws.timezone);
    return dp.latePlan ? { text: `${time} · late`, tone: "red", done: true } : { text: `${time} · on time`, tone: "success", done: true };
  }
  if (!ws.isWorkingDay) return { text: "Not due", tone: "muted" };
  if (now > ws.planDue) return { text: "Late · not submitted", tone: "red" };
  return { text: `Due ${formatTime(ws.planDue, ws.timezone)}`, tone: "muted" };
}

/** One project's EOD state for the leaf. Yesterday's pending EOD comes first: it closes at plan-due. */
function eodLine(p: TodayProjectView, ws: Workspace, now: Date): { text: string; tone: Tone; done?: boolean } {
  const dp = p.dayPlan;
  if (p.yesterday?.eodPending) return { text: "Yesterday's pending", tone: "red" };
  if (dp?.noWork) return { text: "No work today", tone: "muted" };
  if (dp?.eodSubmittedAt) return { text: `Sent ${formatTime(dp.eodSubmittedAt, ws.timezone)}`, tone: "success", done: true };
  if (!ws.isWorkingDay) return { text: "Not due", tone: "muted" };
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
 */
export function DayLeaf({ view, now }: { view: TodayView; now: Date }) {
  const first = view[0].workspace;
  const date = parseISO(first.date);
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
      {/* The tear-off edge: two punched holes over a perforated rule. */}
      <div aria-hidden="true" className="flex h-5 items-center justify-center gap-28 border-b-2 border-dotted">
        <span className="size-2 rounded-full border-[1.5px] border-border" />
        <span className="size-2 rounded-full border-[1.5px] border-border" />
      </div>

      <div className="flex flex-col gap-4 px-5 pt-4 pb-5">
        <div className="grid grid-cols-[auto_1fr] items-end gap-x-5 gap-y-3 lg:grid-cols-1">
          <div className="col-span-2 flex justify-between text-xs font-bold tracking-[0.16em] uppercase lg:col-span-1">
            <span>{format(date, "MMMM")}</span>
            <span className="text-muted-foreground">{format(date, "yyyy")}</span>
          </div>

          <p
            aria-hidden="true"
            className={cn(
              "font-condensed -ml-1 text-[7rem] leading-[0.82] font-black tracking-[-0.02em] tabular-nums lg:text-[13.5rem]",
              offDay && "text-destructive",
            )}
          >
            {format(date, "d")}
          </p>

          <div className="flex flex-col gap-1 lg:border-b lg:border-rule-strong lg:pb-3">
            <div className="flex items-baseline justify-between gap-3">
              <span
                className={cn(
                  "font-semicondensed text-[1.75rem] leading-none font-extrabold tracking-[0.02em] uppercase",
                  offDay && "text-destructive",
                )}
              >
                {format(date, "EEEE")}
              </span>
              <span lang="hi" className="font-devanagari text-lg text-muted-foreground">
                {hindiWeekday(first.date)}
              </span>
            </div>
            {first.holidayName ? (
              <p className="text-sm font-semibold text-destructive">Holiday · {first.holidayName}</p>
            ) : (
              offDay && <p className="text-sm font-semibold text-destructive">Not a working day</p>
            )}
            {first.leave && <p className="text-sm font-semibold text-destructive">On leave · {LEAVE_TEXT[first.leave]}</p>}
          </div>
        </div>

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
          <div className="flex h-9 items-center gap-2.5">
            <Clock3Icon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" strokeWidth={1.75} />
            <dt className="flex-1 text-[0.8125rem] text-muted-foreground">Now</dt>
            <dd className="font-condensed text-2xl font-extrabold tabular-nums">
              <LeafNow initial={now.toISOString()} timeZone={first.timezone} />
            </dd>
          </div>
        </dl>

        <div className="flex flex-col gap-2 border-b pb-3">
          <ol className="grid grid-cols-7 text-center" aria-label="This week">
            {first.week.map((day, i) => {
              const today = day.date === first.date;
              return (
                <li key={day.date} className="flex flex-col items-center gap-1">
                  <span className={cn("text-[0.6875rem] font-semibold tracking-[0.06em] text-muted-foreground uppercase", !day.isWorkingDay && "text-destructive")}>
                    {WEEK_HEADS[i]}
                  </span>
                  <span
                    aria-current={today ? "date" : undefined}
                    className={cn(
                      "font-condensed grid size-8 place-items-center rounded-full text-lg font-extrabold tabular-nums",
                      !day.isWorkingDay && "text-destructive",
                      today && "border-[1.5px] border-rule-strong",
                    )}
                  >
                    {Number(day.date.slice(8))}
                  </span>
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
