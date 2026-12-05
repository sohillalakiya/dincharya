"use client";

import { EodForm } from "@/components/today/eod-form";
import { Badge } from "@/components/ui/badge";
import { formatDay } from "@/lib/format";
import type { YesterdayView } from "@/server/queries/today";

/**
 * "Yesterday's EOD" section (Task 6.3, R7): rendered at the top of each project's card on `/today`
 * while `project.yesterday` is non-null (i.e. before today's own plan-due — see `getTodayView`). A
 * thin wrapper around `EodForm` (the same form as today's own EOD, pointed at yesterday's
 * `dayPlanId`/entries), not a reimplementation of it.
 */
export function YesterdayEod({ yesterday }: { yesterday: YesterdayView }) {
  return (
    <section className="flex flex-col gap-3 rounded-lg border border-dashed bg-muted/30 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <h4 className="text-sm font-semibold">Yesterday&apos;s EOD</h4>
          <p className="text-xs text-muted-foreground">
            {formatDay(yesterday.date)} &middot; You can still send or edit it until today&apos;s plan is due.
          </p>
        </div>
        {yesterday.eodPending ? (
          <Badge variant="destructive">EOD pending</Badge>
        ) : (
          <Badge variant="secondary">EOD sent</Badge>
        )}
      </div>
      <EodForm
        dayPlanId={yesterday.dayPlan.id}
        eodSubmittedAt={yesterday.dayPlan.eodSubmittedAt}
        entries={yesterday.entries}
      />
    </section>
  );
}
