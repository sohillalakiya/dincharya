import { MoonIcon } from "lucide-react";
import { SunriseMark } from "@/components/logo";
import { cn } from "@/lib/utils";

const DAYS: Array<{ value: number; label: string }> = [
  { value: 1, label: "Mon" },
  { value: 2, label: "Tue" },
  { value: 3, label: "Wed" },
  { value: 4, label: "Thu" },
  { value: 5, label: "Fri" },
  { value: 6, label: "Sat" },
  { value: 7, label: "Sun" },
];

/**
 * The working week, printed like the leaf's week strip: seven days in tracked capitals, each a real
 * checkbox. A day left unticked is an off-day, so its name turns calendar red, as off-days read on the
 * wall calendar. Pass `defaultValue` for an uncontrolled field (submitted as `name`), or
 * `value` with `onToggle` for a controlled one.
 */
export function WorkingDaysField({
  name,
  defaultValue,
  value,
  onToggle,
}: {
  name?: string;
  defaultValue?: number[];
  value?: number[];
  onToggle?: (day: number) => void;
}) {
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-2 text-sm font-medium">Working days</legend>
      {/* Seven columns that never wrap, between two hairlines, like the leaf's week strip: the day's
          name in tracked capitals over its checkbox. An unticked day is an off-day, so its name turns
          calendar red (ink only). */}
      <div className="grid grid-cols-7 border-y py-2 text-center">
        {DAYS.map((day) => (
          <label
            key={day.value}
            className={cn(
              "flex cursor-pointer flex-col items-center gap-1.5 rounded-sm py-1 select-none",
              "has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
              "[&:not(:has(:checked))]:text-destructive",
            )}
          >
            <span className="text-[0.6875rem] font-semibold tracking-[0.06em] uppercase">{day.label}</span>
            <input
              type="checkbox"
              name={name}
              value={day.value}
              {...(value !== undefined
                ? { checked: value.includes(day.value), onChange: () => onToggle?.(day.value) }
                : { defaultChecked: defaultValue?.includes(day.value) })}
              className="size-4 accent-primary"
            />
          </label>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">Unticked days are off-days.</p>
    </fieldset>
  );
}

/** The label text of a due-time field, led by the leaf's mark: the sunrise for the plan, the moon for the EOD. */
export function DueTimeLabel({ kind, children }: { kind: "plan" | "eod"; children: React.ReactNode }) {
  return (
    <span className="inline-flex h-[1.125rem] items-center gap-2">
      {kind === "plan" ? (
        <SunriseMark className="size-[1.125rem] shrink-0 text-foreground" />
      ) : (
        <MoonIcon aria-hidden="true" className="size-[1.125rem] shrink-0 p-px text-indigo-ink" strokeWidth={1.75} />
      )}
      {children}
    </span>
  );
}
