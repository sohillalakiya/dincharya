import { format, parseISO } from "date-fns";
import { SummaryTable } from "@/components/board/summary-table";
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
    <section className="flex flex-col gap-4">
      {/* The range printed like a register's cover: both ends in the condensed numerals of the day sheet. */}
      <div className="flex flex-wrap items-end gap-x-5 gap-y-1">
        <p className="font-condensed text-[2.5rem] leading-none font-extrabold tabular-nums">
          <time dateTime={rangeStart}>{format(parseISO(rangeStart), "d MMM")}</time>
          <span className="px-2 text-muted-foreground">–</span>
          <time dateTime={rangeEnd}>{format(parseISO(rangeEnd), "d MMM yyyy")}</time>
        </p>
        {!includesToday && <p className="pb-1 text-sm text-muted-foreground">Today is counted after {ws.eodDueTime}.</p>}
      </div>
      <SummaryTable rows={rows} wsSlug={wsSlug} projectKey={projectKey} />
    </section>
  );
}
