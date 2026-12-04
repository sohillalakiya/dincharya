"use client";

import { EodForm } from "@/components/today/eod-form";
import type { YesterdayView } from "@/server/queries/today";

/**
 * "Yesterday's EOD" section (Task 6.3, R7): rendered alongside each project's `ItemPicker` on
 * `/today` while `project.yesterday` is non-null (i.e. before today's own plan-due — see
 * `getTodayView`). A thin wrapper around `EodForm` (same component Task 6.1 built for today's own
 * EOD, just pointed at yesterday's `dayPlanId`/entries), not a reimplementation of the form.
 */
export function YesterdayEod({ yesterday }: { yesterday: YesterdayView }) {
  return (
    <section className="mt-2 flex flex-col gap-1.5 rounded border border-dashed border-border p-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Yesterday&apos;s EOD ({yesterday.date})
        </h3>
        {yesterday.eodPending && (
          <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">pending</span>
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
