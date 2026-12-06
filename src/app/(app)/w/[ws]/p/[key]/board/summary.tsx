import { format, parseISO } from "date-fns";
import { SummaryTable } from "@/components/board/summary-table";
import { summaryRange, type SummaryRow } from "@/server/board/summary";
import type { WsClock } from "@/server/time";

/** "a", "a or b", "a, b or c": the tags a filter matches any of. */
function anyOf(names: string[]): string {
  if (names.length <= 1) return names.join("");
  return `${names.slice(0, -1).join(", ")} or ${names[names.length - 1]}`;
}

/**
 * The project board's Summary tab (Task 7.5): the last-30-days range (noting when today isn't
 * counted yet) plus the sortable per-member metrics table. `rows` is already visibility- and
 * member-filtered, and its per-item columns tag-filtered, by `getBoardSummary`. With a tag filter,
 * a line under the range says which columns the tags narrow, since the plan and EOD columns still
 * count every day.
 */
export function BoardSummary({
  rows,
  ws,
  now,
  wsSlug,
  projectKey,
  tagIds,
  tagNames,
  filtered,
}: {
  rows: SummaryRow[];
  ws: WsClock;
  now: Date;
  wsSlug: string;
  projectKey: string;
  tagIds: string[];
  tagNames: string[];
  filtered: boolean;
}) {
  const { rangeStart, rangeEnd, includesToday } = summaryRange(ws, now);

  return (
    <section className="flex flex-col gap-4">
      {/* The range printed like a register's cover: both ends in the condensed numerals of the day sheet. */}
      <div className="flex flex-col gap-1">
        <div className="flex flex-wrap items-end gap-x-5 gap-y-1">
          <p className="font-condensed text-[2.5rem] leading-none font-extrabold tabular-nums">
            <time dateTime={rangeStart}>{format(parseISO(rangeStart), "d MMM")}</time>
            <span className="px-2 text-muted-foreground">–</span>
            <time dateTime={rangeEnd}>{format(parseISO(rangeEnd), "d MMM yyyy")}</time>
          </p>
          {!includesToday && <p className="pb-1 text-sm text-muted-foreground">Today is counted after {ws.eodDueTime}.</p>}
        </div>
        {tagNames.length > 0 && (
          <p className="max-w-prose text-sm text-muted-foreground">
            Entries, work items completed, overruns and blockers raised count only work tagged{" "}
            <span className="font-medium text-foreground">{anyOf(tagNames)}</span>. Plan and EOD columns count every day.
          </p>
        )}
      </div>
      <SummaryTable rows={rows} wsSlug={wsSlug} projectKey={projectKey} tagIds={tagIds} emptyText={filtered ? "No members match these filters." : undefined} />
    </section>
  );
}
