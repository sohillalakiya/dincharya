import { SummaryTable } from "@/components/board/summary-table";
import type { SummaryRow } from "@/server/board/summary";
import { isPastDue, localDate, type WsClock } from "@/server/time";

/** `date` shifted by `days` calendar days — display-only range math (no timezone, like `summary.ts`'s own `addDays`). */
function shiftDate(date: string, days: number): string {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day) + days * 86_400_000).toISOString().slice(0, 10);
}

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
  const today = localDate(ws, now);
  const includesToday = isPastDue(ws, "eod", now, today);
  const rangeEnd = includesToday ? today : shiftDate(today, -1);
  const rangeStart = shiftDate(today, -29);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-sm text-muted-foreground">
          {rangeStart} – {rangeEnd}
        </p>
        {!includesToday && <p className="text-sm text-muted-foreground">Today is counted after 19:00.</p>}
      </div>
      <SummaryTable rows={rows} wsSlug={wsSlug} projectKey={projectKey} />
    </div>
  );
}
