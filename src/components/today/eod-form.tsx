"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/action-errors";
import { submitEodAction } from "@/server/actions/eod";
import type { EntryView } from "@/server/queries/today";

const INPUT_CLASS = "rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm";

const STATUS_OPTIONS = [
  { value: "done", label: "Done" },
  { value: "partial", label: "Partial" },
  { value: "not_done", label: "Not done" },
] as const;

type EodStatus = (typeof STATUS_OPTIONS)[number]["value"];

type RowState = {
  entryId: string;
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

function initialRows(entries: EntryView[]): RowState[] {
  return entries.map((entry) => ({
    entryId: entry.id,
    status: initialStatus(entry.status),
    note: entry.eodNote ?? "",
    itemComplete: entry.itemCompleted,
    overrunReason: "",
    newEstimateDays: "",
  }));
}

/** One entry's row: status, note (required once Partial/Not done is picked), an "item complete" checkbox, and — only on the first EOD submit of the day, and only for an over-estimate item — the overrun reason/new estimate (R5/R6 in the sprint's common-context: an edit never needs them again). */
function EodRow({
  entry,
  row,
  showOverrunFields,
  fieldErrors,
  onChange,
}: {
  entry: EntryView;
  row: RowState;
  showOverrunFields: boolean;
  fieldErrors?: string[];
  onChange: (next: RowState) => void;
}) {
  const noteRequired = row.status === "partial" || row.status === "not_done";

  return (
    <li className="flex flex-col gap-2 rounded border border-border p-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm">{entry.title}</span>
        <select
          className={INPUT_CLASS}
          value={row.status}
          onChange={(e) => onChange({ ...row, status: e.target.value as EodStatus })}
        >
          {STATUS_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>
      <label className="flex flex-col gap-1 text-xs text-muted-foreground">
        Note{noteRequired && " (required)"}
        <textarea className={INPUT_CLASS} value={row.note} onChange={(e) => onChange({ ...row, note: e.target.value })} />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={row.itemComplete}
          onChange={(e) => onChange({ ...row, itemComplete: e.target.checked })}
        />
        Work item complete
      </label>
      {showOverrunFields && entry.overEstimate && (
        <div className="flex flex-col gap-2 rounded border border-dashed border-border p-2">
          <p className="text-xs text-muted-foreground">
            Over estimate ({entry.daysWorked}/{entry.estimateDays} days worked).
          </p>
          <label className="flex flex-col gap-1 text-xs text-muted-foreground">
            Overrun reason
            <textarea
              className={INPUT_CLASS}
              value={row.overrunReason}
              onChange={(e) => onChange({ ...row, overrunReason: e.target.value })}
            />
          </label>
          {!row.itemComplete && (
            <label className="flex flex-col gap-1 text-xs text-muted-foreground">
              New estimate (days)
              <input
                type="number"
                step={0.5}
                min={0.5}
                max={60}
                className={INPUT_CLASS}
                value={row.newEstimateDays}
                onChange={(e) => onChange({ ...row, newEstimateDays: e.target.value })}
              />
            </label>
          )}
        </div>
      )}
      {fieldErrors?.map((msg) => (
        <p key={msg} role="alert" className="text-sm text-destructive">
          {msg}
        </p>
      ))}
    </li>
  );
}

/**
 * EOD submit/edit form (Task 6.1, R7): a new section below `ItemPicker`'s existing "Today's
 * entries" list, not a replacement of it. One row per the day's plan entries, pre-filled from each
 * entry's current `status`/`eodNote`/`itemCompleted` whenever `eodSubmittedAt` is already set (the
 * edit path) — both first-submit and edit render this same form. One submit button calls
 * `submitEodAction` once with every row's current values; the result's `fieldErrors` (keyed by
 * entry id, see R1 in the sprint's common-context) are shown inline per row, a nice-to-have beyond
 * what any test requires.
 */
export function EodForm({
  dayPlanId,
  eodSubmittedAt,
  entries,
}: {
  dayPlanId: string;
  eodSubmittedAt: Date | null;
  entries: EntryView[];
}) {
  const router = useRouter();
  const [rows, setRows] = useState<RowState[]>(() => initialRows(entries));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const rowsByEntryId = new Map(rows.map((r) => [r.entryId, r]));

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError(null);
        setFieldErrors({});

        const result = await submitEodAction({
          dayPlanId,
          rows: rows.map((r) => ({
            entryId: r.entryId,
            status: r.status,
            note: r.note.trim().length > 0 ? r.note : null,
            itemComplete: r.itemComplete,
            overrunReason: r.overrunReason.trim().length > 0 ? r.overrunReason : undefined,
            newEstimateDays: r.newEstimateDays.trim().length > 0 ? Number(r.newEstimateDays) : undefined,
          })),
        });

        setSubmitting(false);
        if (result.ok) {
          router.refresh();
        } else {
          setError(errorMessage(result));
          setFieldErrors(result.fieldErrors ?? {});
        }
      }}
    >
      <ul className="flex flex-col gap-2">
        {entries.map((entry) => {
          const row = rowsByEntryId.get(entry.id);
          if (!row) return null;
          return (
            <EodRow
              key={entry.id}
              entry={entry}
              row={row}
              showOverrunFields={eodSubmittedAt === null}
              fieldErrors={fieldErrors[entry.id]}
              onChange={(next) => setRows((prev) => prev.map((r) => (r.entryId === next.entryId ? next : r)))}
            />
          );
        })}
      </ul>
      <Button type="submit" disabled={submitting} className="w-fit">
        {eodSubmittedAt ? "Save EOD" : "Submit EOD"}
      </Button>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}
