import { CalendarRangeIcon } from "lucide-react";
import { SummaryTable } from "@/components/board/summary-table";
import { Card, CardContent } from "@/components/ui/card";
import { formatDay } from "@/lib/format";
import { summaryRange, type SummaryRow } from "@/server/board/summary";
import type { WsClock } from "@/server/time";

/**
 * The project board's Summary tab (Task 7.5): the last-30-days range (noting when today isn't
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
    <Card className="gap-0 py-0">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b px-4 py-3 text-sm">
        <span className="flex items-center gap-1.5 font-medium">
          <CalendarRangeIcon aria-hidden="true" className="size-4 text-muted-foreground" />
          {formatDay(rangeStart)} – {formatDay(rangeEnd)}
        </span>
        {!includesToday && <span className="text-muted-foreground">Today is counted after {ws.eodDueTime}.</span>}
      </div>
      <CardContent className="px-0">
        <SummaryTable rows={rows} wsSlug={wsSlug} projectKey={projectKey} />
      </CardContent>
    </Card>
  );
}
