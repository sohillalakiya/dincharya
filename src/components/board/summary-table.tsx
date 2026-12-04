"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { boardLink } from "@/lib/links";
import type { SummaryRow } from "@/server/board/summary";

type SortKey = Exclude<keyof SummaryRow, "userId" | "lastPlanDate">;

const COLUMNS: Array<{ key: SortKey; label: string }> = [
  { key: "name", label: "Member" },
  { key: "expectedDays", label: "Expected days" },
  { key: "plansOnTime", label: "Plans on time" },
  { key: "onTimePercent", label: "On time %" },
  { key: "latePlans", label: "Late plans" },
  { key: "missingPlans", label: "Missing plans" },
  { key: "lateEods", label: "Late EODs" },
  { key: "missingEods", label: "Missing EODs" },
  { key: "entriesDone", label: "Entries done" },
  { key: "entriesPartial", label: "Entries partial" },
  { key: "entriesNotDone", label: "Entries not done" },
  { key: "workItemsCompleted", label: "Work items completed" },
  { key: "overruns", label: "Overruns" },
  { key: "blockersRaised", label: "Blockers raised" },
];

/** `null` sorts before every number (same spirit as "-" rendering lowest in a naive read). */
function compare(a: string | number | null, b: string | number | null): number {
  if (a === null || b === null) return (a === null ? 0 : 1) - (b === null ? 0 : 1);
  if (typeof a === "string" && typeof b === "string") return a.localeCompare(b);
  return (a as number) - (b as number);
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

  if (rows.length === 0) return <p className="text-sm text-muted-foreground">No members to show.</p>;

  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b text-muted-foreground">
          {COLUMNS.map(({ key, label }) => (
            <th key={key} className="px-3 py-2 font-medium">
              <button type="button" onClick={() => toggleSort(key)} className="flex items-center gap-1 font-medium">
                {label}
                {sortKey === key && <span aria-hidden="true">{direction === "asc" ? "▲" : "▼"}</span>}
              </button>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sorted.map((row) => (
          <tr key={row.userId} className="border-b align-top">
            <td className="px-3 py-2">
              {row.lastPlanDate ? (
                <Link href={boardLink(wsSlug, projectKey, row.lastPlanDate, row.userId)} className="hover:underline">
                  {row.name}
                </Link>
              ) : (
                row.name
              )}
            </td>
            <td className="px-3 py-2">{row.expectedDays}</td>
            <td className="px-3 py-2">{row.plansOnTime}</td>
            <td className="px-3 py-2">{row.onTimePercent === null ? "-" : `${row.onTimePercent}%`}</td>
            <td className="px-3 py-2">{row.latePlans}</td>
            <td className="px-3 py-2">{row.missingPlans}</td>
            <td className="px-3 py-2">{row.lateEods}</td>
            <td className="px-3 py-2">{row.missingEods}</td>
            <td className="px-3 py-2">{row.entriesDone}</td>
            <td className="px-3 py-2">{row.entriesPartial}</td>
            <td className="px-3 py-2">{row.entriesNotDone}</td>
            <td className="px-3 py-2">{row.workItemsCompleted}</td>
            <td className="px-3 py-2">{row.overruns}</td>
            <td className="px-3 py-2">{row.blockersRaised}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
