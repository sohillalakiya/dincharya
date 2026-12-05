import { format, parseISO } from "date-fns";
import { hindiWeekday } from "@/lib/format";
import { cn } from "@/lib/utils";

/** The leaf's tear-off edge: two punched holes over a perforated rule. A wide leaf spaces the holes via `className`. */
export function LeafEdge({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex h-5 items-center justify-center gap-28 border-b-2 border-dotted", className)}>
      <span className="size-2 rounded-full border-[1.5px] border-border" />
      <span className="size-2 rounded-full border-[1.5px] border-border" />
    </div>
  );
}

/**
 * The head of a calendar leaf as Today prints it: month and year in tracked capitals, the day in heavy
 * condensed numerals, and the weekday in English and Hindi over the ink rule. On a phone the numeral
 * sits beside the weekday; from `lg` it stands alone at full size. `offDay` prints the day and weekday
 * in calendar red; `children` are lines under the weekday (a holiday, leave). Shared by Today and the
 * sign-in leaf so the two never drift.
 */
export function LeafHead({
  date,
  offDay = false,
  className,
  children,
  ...props
}: { date: string; offDay?: boolean; className?: string; children?: React.ReactNode } & React.ComponentProps<"div">) {
  const day = parseISO(date);
  return (
    <div className={cn("grid grid-cols-[auto_1fr] items-end gap-x-5 gap-y-3 lg:grid-cols-1", className)} {...props}>
      <div className="col-span-2 flex justify-between text-xs font-bold tracking-[0.16em] uppercase lg:col-span-1">
        <span>{format(day, "MMMM")}</span>
        <span className="text-muted-foreground">{format(day, "yyyy")}</span>
      </div>

      <p
        aria-hidden="true"
        className={cn(
          "font-condensed -ml-1 text-[7rem] leading-[0.82] font-black tracking-[-0.02em] tabular-nums lg:text-[13.5rem]",
          offDay && "text-destructive",
        )}
      >
        {format(day, "d")}
      </p>

      <div className="flex flex-col gap-1 lg:border-b lg:border-rule-strong lg:pb-3">
        <div className="flex items-baseline justify-between gap-3">
          <span
            className={cn(
              "font-semicondensed text-[1.75rem] leading-none font-extrabold tracking-[0.02em] uppercase",
              offDay && "text-destructive",
            )}
          >
            {format(day, "EEEE")}
          </span>
          <span lang="hi" className="font-devanagari text-lg text-muted-foreground">
            {hindiWeekday(date)}
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
