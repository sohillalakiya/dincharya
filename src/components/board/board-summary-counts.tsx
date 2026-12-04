import type { BoardCounts } from "@/server/board/day";

const COUNT_LABELS: Array<{ key: keyof BoardCounts; label: string }> = [
  { key: "plansSubmitted", label: "Plans submitted" },
  { key: "noPlan", label: "No plan" },
  { key: "eodsSubmitted", label: "EODs submitted" },
  { key: "missingEod", label: "Missing EOD" },
  { key: "onLeave", label: "On leave" },
  { key: "openBlockers", label: "Open blockers" },
  { key: "overEstimate", label: "Over estimate" },
];

/** The Day tab's summary row: counts of members/work items for the chosen date (screens.md's "Summary"). */
export function BoardSummaryCounts({ counts }: { counts: BoardCounts }) {
  return (
    <dl className="flex flex-wrap gap-6 text-sm">
      {COUNT_LABELS.map(({ key, label }) => (
        <div key={key} className="flex flex-col">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="text-lg font-semibold">{counts[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
