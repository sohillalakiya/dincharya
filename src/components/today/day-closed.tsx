import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import type { EntryView } from "@/server/queries/today";

const STATUS_LABELS = [
  ["done", "done"],
  ["partial", "partial"],
  ["not_done", "not done"],
] as const;

/**
 * What a project shows on `/today` once its EOD is submitted (user's call, 2026-12-08): a one-line
 * tally of the day in place of the plan, entries and EOD form, and a link to the member's own row on
 * the board, which is where the submitted EOD is recorded for them and for leads and admins.
 */
export function DayClosed({ entries, boardHref }: { entries: EntryView[]; boardHref: string }) {
  const tally = STATUS_LABELS.map(([status, label]) => {
    const count = entries.filter((e) => e.status === status).length;
    return count > 0 ? `${count} ${label}` : null;
  }).filter(Boolean);

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-y border-dashed px-3 py-4 text-sm">
      <p className="text-muted-foreground">
        <span className="font-semibold text-foreground">Day closed</span>
        {" · "}
        {entries.length} {entries.length === 1 ? "entry" : "entries"}
        {tally.length > 0 && ` · ${tally.join(", ")}`}
      </p>
      <Link href={boardHref} className="flex items-center gap-1 font-medium underline-offset-4 hover:underline">
        View your record on the board
        <ArrowRightIcon aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}
