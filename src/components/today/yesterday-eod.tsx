"use client";

import { EodForm } from "@/components/today/eod-form";
import { InkTag } from "@/components/ink-tag";
import { formatDay } from "@/lib/format";
import type { YesterdayView } from "@/server/queries/today";

/**
 * "Yesterday's EOD" section (Task 6.3, R7): rendered at the top of each project on `/today` while
 * `project.yesterday` is non-null, i.e. before today's own plan-due and only while that EOD is
 * pending (see `getTodayView`). A thin wrapper around `EodForm` (the same form as today's own EOD,
 * pointed at yesterday's `dayPlanId`/entries), not a reimplementation of it. Outlined in calendar
 * red. Once submitted it leaves the page (user's call, 2026-12-08).
 */
export function YesterdayEod({ yesterday, projectKey }: { yesterday: YesterdayView; projectKey: string }) {
  return (
    <section className="flex flex-col gap-3 rounded-md border border-destructive/60 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <h4 className="text-sm font-bold">Yesterday&apos;s EOD</h4>
          <p className="text-xs text-muted-foreground">
            {formatDay(yesterday.date)} &middot; Send it before today&apos;s plan is due.
          </p>
        </div>
        <InkTag tone="red">EOD pending</InkTag>
      </div>
      <EodForm dayPlanId={yesterday.dayPlan.id} entries={yesterday.entries} projectKey={projectKey} />
    </section>
  );
}
