"use client";

import { EodForm } from "@/components/today/eod-form";
import { InkTag } from "@/components/today/ink-tag";
import { formatDay } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { YesterdayView } from "@/server/queries/today";

/**
 * "Yesterday's EOD" section (Task 6.3, R7): rendered at the top of each project on `/today` while
 * `project.yesterday` is non-null (i.e. before today's own plan-due — see `getTodayView`). A thin
 * wrapper around `EodForm` (the same form as today's own EOD, pointed at yesterday's
 * `dayPlanId`/entries), not a reimplementation of it. Outlined in calendar red while it is pending.
 */
export function YesterdayEod({ yesterday, projectKey }: { yesterday: YesterdayView; projectKey: string }) {
  return (
    <section
      className={cn(
        "flex flex-col gap-3 rounded-md border p-4",
        yesterday.eodPending ? "border-destructive/60" : "border-dashed",
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <h4 className="text-sm font-bold">Yesterday&apos;s EOD</h4>
          <p className="text-xs text-muted-foreground">
            {formatDay(yesterday.date)} &middot; You can still send or edit it until today&apos;s plan is due.
          </p>
        </div>
        {yesterday.eodPending ? <InkTag tone="red">EOD pending</InkTag> : <InkTag tone="success">EOD sent</InkTag>}
      </div>
      <EodForm
        dayPlanId={yesterday.dayPlan.id}
        eodSubmittedAt={yesterday.dayPlan.eodSubmittedAt}
        entries={yesterday.entries}
        projectKey={projectKey}
      />
    </section>
  );
}
