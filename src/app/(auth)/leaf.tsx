import { TZDate } from "@date-fns/tz";
import { format, parseISO } from "date-fns";
import { connection } from "next/server";
import { Logo } from "@/components/logo";
import { LeafEdge, LeafHead } from "@/components/leaf-head";
import { DEFAULT_TIMEZONE } from "@/lib/timezones";
import { cn } from "@/lib/utils";

// Logged out there is no workspace to ask, so the leaf prints the date in the default workspace zone
// (the one new workspaces get), not the server's UTC clock.
const PLACEHOLDER = "2026-01-01";

/** Today's leaf for the sign-in screens. Reads the clock per request, so it sits in a Suspense hole. */
export async function TodayLeaf() {
  await connection();
  return <SignInLeaf date={format(new TZDate(new Date(), DEFAULT_TIMEZONE), "yyyy-MM-dd")} />;
}

/**
 * The calendar leaf as Today prints it (tear-off edge, month and year, the day numeral, the weekday in
 * English and Hindi), with the name printed at its foot the way an office calendar carries the firm's
 * name. No due times and no off-day red: logged out, nothing is known about the reader's schedule.
 * Without a `date` it is the same leaf with the print hidden, the Suspense fallback that holds its size.
 */
export function SignInLeaf({ date }: { date?: string }) {
  const day = parseISO(date ?? PLACEHOLDER);

  return (
    <section
      aria-label={date ? `Today, ${format(day, "EEEE, d MMMM yyyy")}` : "Today"}
      className="rounded-[0.25rem] border bg-card text-card-foreground lg:flex lg:flex-col"
    >
      <LeafEdge />

      {/* Beside the form (lg) the leaf runs the form's full height: its top level with the heading,
          its foot (the name) level with the button. */}
      <div className="flex flex-col gap-4 px-5 pt-4 pb-5 lg:flex-1">
        <LeafHead aria-hidden="true" date={date ?? PLACEHOLDER} className={cn(!date && "invisible")} />

        <div className="flex items-center justify-between gap-3 border-t pt-4 lg:mt-auto lg:border-t-0 lg:pt-1">
          <Logo className="text-xl" />
          <span lang="hi" className="font-devanagari translate-y-0.5 text-xl font-medium text-muted-foreground">
            दिनचर्या
          </span>
        </div>
      </div>
    </section>
  );
}
