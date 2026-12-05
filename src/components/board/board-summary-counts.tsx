import { cn } from "@/lib/utils";
import type { BoardCounts } from "@/server/board/day";

// `alert` counts need a lead's attention when they are above zero, so they are tinted then.
const COUNT_LABELS: Array<{ key: keyof BoardCounts; label: string; alert?: boolean }> = [
  { key: "plansSubmitted", label: "Plans submitted" },
  { key: "noPlan", label: "No plan", alert: true },
  { key: "eodsSubmitted", label: "EODs submitted" },
  { key: "missingEod", label: "Missing EOD", alert: true },
  { key: "onLeave", label: "On leave" },
  { key: "openBlockers", label: "Open blockers", alert: true },
  { key: "overEstimate", label: "Over estimate", alert: true },
];

/** The Day tab's summary row: counts of members/work items for the chosen date (screens.md's "Summary"), one small card each. */
export function BoardSummaryCounts({ counts }: { counts: BoardCounts }) {
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
      {COUNT_LABELS.map(({ key, label, alert }) => {
        const flagged = alert && counts[key] > 0;
        return (
          <div
            key={key}
            className={cn(
              "flex flex-col gap-1 rounded-xl bg-card px-3 py-2.5 ring-1 ring-foreground/10",
              flagged && "bg-destructive/5 ring-destructive/20",
            )}
          >
            <dt className="text-xs font-medium text-muted-foreground">{label}</dt>
            <dd className={cn("text-2xl font-semibold tabular-nums", flagged && "text-destructive")}>{counts[key]}</dd>
          </div>
        );
      })}
    </dl>
  );
}
