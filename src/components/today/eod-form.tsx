"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAction } from "@/lib/use-action";
import { submitEodAction } from "@/server/actions/eod";
import type { EntryView } from "@/server/queries/today";

const STATUS_OPTIONS = [
  { value: "done", label: "Done" },
  { value: "partial", label: "Partial" },
  { value: "not_done", label: "Not done" },
] as const;

type EodStatus = (typeof STATUS_OPTIONS)[number]["value"];

type RowState = {
  status: EodStatus;
  note: string;
  itemComplete: boolean;
  overrunReason: string;
  newEstimateDays: string;
};

/** `entry.status` can also be "planned" (never touched today), which has no EOD option of its own — falls back to "done", same as a fresh row would default to. */
function initialStatus(status: string): EodStatus {
  return status === "partial" || status === "not_done" ? status : "done";
}

function initialRow(entry: EntryView): RowState {
  return {
    status: initialStatus(entry.status),
    note: entry.eodNote ?? "",
    itemComplete: entry.itemCompleted,
    overrunReason: "",
    newEstimateDays: "",
  };
}

/** One entry's row: status, note (required once Partial/Not done is picked), an "item complete" checkbox, and — only on the first EOD submit of the day, and only for an over-estimate item — the overrun reason/new estimate (R5/R6 in the sprint's common-context: an edit never needs them again). */
function EodRow({
  entry,
  projectKey,
  row,
  showOverrunFields,
  fieldErrors,
  onChange,
}: {
  entry: EntryView;
  projectKey: string;
  row: RowState;
  showOverrunFields: boolean;
  fieldErrors?: string[];
  onChange: (next: RowState) => void;
}) {
  const id = useId();
  const noteRequired = row.status === "partial" || row.status === "not_done";

  return (
    <li className="grid gap-x-4 gap-y-3 border-b py-3.5 sm:grid-cols-[4.5rem_minmax(0,1fr)]">
      <span className="pt-1.5 text-[0.8125rem] font-bold text-indigo-ink tabular-nums">
        {projectKey}-{entry.number}
      </span>
      <div className="flex min-w-0 flex-col gap-3">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <span className="min-w-0 pt-1 text-[0.9375rem] font-semibold">{entry.title}</span>
          <NativeSelect
            size="sm"
            aria-label="Status"
            value={row.status}
            onChange={(e) => onChange({ ...row, status: e.target.value as EodStatus })}
          >
            {STATUS_OPTIONS.map((o) => (
              <NativeSelectOption key={o.value} value={o.value}>
                {o.label}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor={`${id}-note`} className="text-xs text-muted-foreground">
            Note{noteRequired && " (required)"}
          </Label>
          <Textarea
            id={`${id}-note`}
            className="min-h-14"
            placeholder={noteRequired ? "What got in the way, and what is left?" : "Anything worth sharing (optional)"}
            value={row.note}
            onChange={(e) => onChange({ ...row, note: e.target.value })}
          />
        </div>
        <label className="flex w-fit items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="size-4 accent-primary"
            checked={row.itemComplete}
            onChange={(e) => onChange({ ...row, itemComplete: e.target.checked })}
          />
          Work item complete
        </label>
        {showOverrunFields && entry.overEstimate && (
          <div className="flex flex-col gap-3 rounded-md border border-saffron/60 bg-saffron-wash p-3">
            <p className="text-xs font-medium text-saffron-ink">
              This item is over its estimate ({entry.daysWorked}/{entry.estimateDays} days worked). Say why
              {row.itemComplete ? "." : ", and give a new estimate."}
            </p>
            <div className="grid gap-1.5">
              <Label htmlFor={`${id}-overrun`} className="text-xs">
                Overrun reason
              </Label>
              <Textarea
                id={`${id}-overrun`}
                className="min-h-14 bg-background"
                value={row.overrunReason}
                onChange={(e) => onChange({ ...row, overrunReason: e.target.value })}
              />
            </div>
            {!row.itemComplete && (
              <div className="grid gap-1.5">
                <Label htmlFor={`${id}-estimate`} className="text-xs">
                  New estimate (days)
                </Label>
                <Input
                  id={`${id}-estimate`}
                  type="number"
                  step={0.5}
                  min={0.5}
                  max={60}
                  className="w-32 bg-background"
                  value={row.newEstimateDays}
                  onChange={(e) => onChange({ ...row, newEstimateDays: e.target.value })}
                />
              </div>
            )}
          </div>
        )}
        {fieldErrors?.map((msg) => (
          <p key={msg} role="alert" className="text-sm text-destructive">
            {msg}
          </p>
        ))}
      </div>
    </li>
  );
}

/**
 * EOD submit/edit form (Task 6.1, R7), below "Today's entries" (and inside "Yesterday's EOD"). One
 * row per the day's plan entries, pre-filled from each entry's current `status`/`eodNote`/
 * `itemCompleted` whenever `eodSubmittedAt` is already set (the edit path) — both first-submit and
 * edit render this same form. One submit button calls `submitEodAction` once with every row's
 * current values; the result's `fieldErrors` (keyed by entry id, see R1 in the sprint's
 * common-context) are shown inline per row.
 *
 * Only the rows the member has touched are kept in state; every other row is derived from `entries`
 * on each render. So an entry added or removed after this form mounted (its `router.refresh()` does
 * not remount it) shows up or drops out here too, without losing what was already typed.
 */
export function EodForm({
  dayPlanId,
  eodSubmittedAt,
  entries,
  projectKey,
}: {
  dayPlanId: string;
  eodSubmittedAt: Date | null;
  entries: EntryView[];
  projectKey: string;
}) {
  const { run, submitting, error } = useAction();
  const [edits, setEdits] = useState<Record<string, RowState>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const rowFor = (entry: EntryView) => edits[entry.id] ?? initialRow(entry);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFieldErrors({});
    const result = await run(
      () =>
        submitEodAction({
          dayPlanId,
          rows: entries.map((entry) => {
            const r = rowFor(entry);
            return {
              entryId: entry.id,
              status: r.status,
              note: r.note.trim().length > 0 ? r.note : null,
              itemComplete: r.itemComplete,
              overrunReason: r.overrunReason.trim().length > 0 ? r.overrunReason : undefined,
              newEstimateDays: r.newEstimateDays.trim().length > 0 ? Number(r.newEstimateDays) : undefined,
            };
          }),
        }),
      { success: eodSubmittedAt ? "EOD saved" : "EOD submitted" },
    );
    if (!result.ok) setFieldErrors(result.fieldErrors ?? {});
  }

  return (
    <form className="flex flex-col gap-3" onSubmit={handleSubmit}>
      {entries.length === 0 ? (
        <p className="text-sm text-muted-foreground">There are no entries to report on.</p>
      ) : (
        <ul className="flex flex-col border-t">
          {entries.map((entry) => (
            <EodRow
              key={entry.id}
              entry={entry}
              projectKey={projectKey}
              row={rowFor(entry)}
              showOverrunFields={eodSubmittedAt === null}
              fieldErrors={fieldErrors[entry.id]}
              onChange={(next) => setEdits((prev) => ({ ...prev, [entry.id]: next }))}
            />
          ))}
        </ul>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-end gap-3">
        {eodSubmittedAt && (
          <span className="text-xs text-muted-foreground">Sent. You can keep editing it until the next working day&apos;s plan is due.</span>
        )}
        <Button type="submit" size="lg" className="px-4 font-semibold" loading={submitting}>
          {eodSubmittedAt ? "Save EOD" : "Submit EOD"}
        </Button>
      </div>
    </form>
  );
}
