"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRightIcon, UsersIcon } from "lucide-react";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { boardLink } from "@/lib/links";
import { cn } from "@/lib/utils";
import type { SummaryRow } from "@/server/board/summary";

type SortKey = Exclude<keyof SummaryRow, "userId" | "lastPlanDate">;

// Each head is set on at most two lines (`label` split at `|`), so all fourteen columns fit a
// desktop width without a head breaking word by word; the visible text still reads as `label`.
const COLUMNS: Array<{ key: SortKey; label: string }> = [
  { key: "name", label: "Member" },
  { key: "expectedDays", label: "Expected|days" },
  { key: "plansOnTime", label: "Plans|on time" },
  { key: "onTimePercent", label: "On time|%" },
  { key: "latePlans", label: "Late|plans" },
  { key: "missingPlans", label: "Missing|plans" },
  { key: "lateEods", label: "Late|EODs" },
  { key: "missingEods", label: "Missing|EODs" },
  { key: "entriesDone", label: "Entries|done" },
  { key: "entriesPartial", label: "Entries|partial" },
  { key: "entriesNotDone", label: "Entries|not done" },
  { key: "workItemsCompleted", label: "Work items|completed" },
  { key: "overruns", label: "Overruns" },
  { key: "blockersRaised", label: "Blockers|raised" },
];

// Numbers right-aligned in fixed-width digits, so a column's values line up.
const NUM = "px-1.5 text-right tabular-nums last:pr-0";

/** `null` sorts before every number (same spirit as "-" rendering lowest in a naive read). */
function compare(a: string | number | null, b: string | number | null): number {
  if (a === null || b === null) return (a === null ? 0 : 1) - (b === null ? 0 : 1);
  if (typeof a === "string" && typeof b === "string") return a.localeCompare(b);
  return (a as number) - (b as number);
}

/**
 * Whether the scroll container is wider inside than out (`overflows`) and, if so, whether columns
 * are still hidden past its right edge (`moreRight`). Re-measured on resize and on scroll.
 */
function useSidewaysOverflow() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ overflows: false, moreRight: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    function measure() {
      if (!el) return;
      const hidden = el.scrollWidth - el.clientWidth;
      const overflows = hidden > 1;
      const moreRight = overflows && el.scrollLeft < hidden - 1;
      setState((prev) => (prev.overflows === overflows && prev.moreRight === moreRight ? prev : { overflows, moreRight }));
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, []);

  return { ref, ...state };
}

/**
 * The Summary tab's per-member metrics table (Task 7.5): one row per `SummaryRow`, every column
 * sortable client-side (the array is already small and fully fetched — no refetch on sort, same
 * "use client" + local state spirit as `work-items-list.tsx`'s table). A member's name links to the
 * Day tab at their most recent date with a day plan in range (`lastPlanDate`); when they have none,
 * the name renders as plain text since there's no date to link to.
 */
export function SummaryTable({ rows, wsSlug, projectKey }: { rows: SummaryRow[]; wsSlug: string; projectKey: string }) {
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [direction, setDirection] = useState<"asc" | "desc">("asc");
  const { ref: scrollRef, overflows, moreRight } = useSidewaysOverflow();

  const sorted = useMemo(() => {
    const copy = [...rows];
    copy.sort((a, b) => {
      const cmp = compare(a[sortKey], b[sortKey]);
      return direction === "asc" ? cmp : -cmp;
    });
    return copy;
  }, [rows, sortKey, direction]);

  function toggleSort(key: SortKey) {
    if (key === sortKey) setDirection(direction === "asc" ? "desc" : "asc");
    else {
      setSortKey(key);
      setDirection("asc");
    }
  }

  if (rows.length === 0) {
    return (
      <Empty className="rounded-none border-y p-8">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <UsersIcon />
          </EmptyMedia>
          <EmptyTitle className="font-normal text-muted-foreground">No members to show.</EmptyTitle>
        </EmptyHeader>
      </Empty>
    );
  }

  // A table of our own inside one scroll container (not `<Table>`, whose own horizontal-only wrapper
  // would capture the sticky header): the header row sticks while scrolling down, the member column
  // while scrolling sideways on small screens. Column heads wrap to two lines so all fourteen columns
  // fit a desktop width; where they still don't, a hint line and an ink hairline on the right edge
  // say more columns lie to the right, until the table is scrolled to its end.
  return (
    <div className="flex flex-col gap-2">
      {overflows && (
        <p
          aria-hidden="true"
          className={cn("flex items-center gap-1.5 text-xs text-muted-foreground", !moreRight && "invisible")}
        >
          <ArrowRightIcon className="size-3.5" />
          Scroll sideways for more columns
        </p>
      )}
      <div
        ref={scrollRef}
        className={cn(
          "relative max-h-[70vh] overflow-auto border-t-2 border-r border-t-rule-strong border-r-transparent",
          moreRight && "border-r-rule-strong",
        )}
      >
        <table data-slot="table" className="w-full caption-bottom text-sm">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              {COLUMNS.map(({ key, label }, index) => {
                const isSorted = sortKey === key;
                return (
                  <TableHead
                    key={key}
                    aria-sort={isSorted ? (direction === "asc" ? "ascending" : "descending") : undefined}
                    className={cn(
                      "sticky top-0 z-10 h-auto bg-background px-1.5 py-2 align-bottom last:pr-0 whitespace-normal shadow-[inset_0_-1px_0_var(--border)]",
                      index === 0 ? "left-0 z-20 min-w-24 pl-0" : "text-right",
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => toggleSort(key)}
                      className={cn(
                        "rounded-sm text-[0.6875rem] leading-snug font-bold tracking-[0.12em] uppercase transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50",
                        index === 0 ? "text-left" : "text-right",
                        isSorted ? "text-foreground" : "text-muted-foreground",
                      )}
                    >
                      {label.split("|").map((line, i, lines) => (
                        <span key={line} className="block whitespace-nowrap">
                          {i > 0 && " "}
                          {line}
                          {isSorted && i === lines.length - 1 && (
                            <span aria-hidden="true" className="ml-1 text-[0.6rem]">
                              {direction === "asc" ? "▲" : "▼"}
                            </span>
                          )}
                        </span>
                      ))}
                    </button>
                  </TableHead>
                );
              })}
            </TableRow>
          </TableHeader>
          <TableBody className="[&_tr:last-child]:border-b">
            {sorted.map((row) => (
              <TableRow key={row.userId} className="group hover:bg-muted">
                <TableCell className="sticky left-0 bg-background py-2.5 pr-1.5 pl-0 font-medium group-hover:bg-muted">
                  {row.lastPlanDate ? (
                    <Link href={boardLink(wsSlug, projectKey, row.lastPlanDate, row.userId)} className="hover:underline">
                      {row.name}
                    </Link>
                  ) : (
                    row.name
                  )}
                </TableCell>
                <TableCell className={NUM}>{row.expectedDays}</TableCell>
                <TableCell className={NUM}>{row.plansOnTime}</TableCell>
                <TableCell className={NUM}>{row.onTimePercent === null ? "-" : `${row.onTimePercent}%`}</TableCell>
                <TableCell className={NUM}>{row.latePlans}</TableCell>
                <TableCell className={NUM}>{row.missingPlans}</TableCell>
                <TableCell className={NUM}>{row.lateEods}</TableCell>
                <TableCell className={NUM}>{row.missingEods}</TableCell>
                <TableCell className={NUM}>{row.entriesDone}</TableCell>
                <TableCell className={NUM}>{row.entriesPartial}</TableCell>
                <TableCell className={NUM}>{row.entriesNotDone}</TableCell>
                <TableCell className={NUM}>{row.workItemsCompleted}</TableCell>
                <TableCell className={NUM}>{row.overruns}</TableCell>
                <TableCell className={NUM}>{row.blockersRaised}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </table>
      </div>
    </div>
  );
}
