import { SummaryTable } from "@/components/board/summary-table";
import { summaryRange, type SummaryRow } from "@/server/board/summary";
import type { WsClock } from "@/server/time";

/**
 * The project board's Summary tab (Task 7.5): the last-30-days header (noting when today isn't
 * counted yet) plus the sortable per-member metrics table. `rows` is already visibility-filtered by
 * `getBoardSummary` (Task 7.4) — rendered as-is, no client-side filtering needed.
 */
export function BoardSummary({
  rows,
  ws,
  now,
  wsSlug,
  projectKey,
}: {
  rows: SummaryRow[];
  ws: WsClock;
  now: Date;
  wsSlug: string;
  projectKey: string;
}) {
  const { rangeStart, rangeEnd, includesToday } = summaryRange(ws, now);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">
          {rangeStart} – {rangeEnd}
        </p>
        {!includesToday && <p className="text-sm text-muted-foreground">Today is counted after {ws.eodDueTime}.</p>}
      </div>
      <SummaryTable rows={rows} wsSlug={wsSlug} projectKey={projectKey} />
    </div>
  );
}
