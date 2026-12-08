"use client";

import { CircleAlertIcon } from "lucide-react";
import { useId, useRef, useState } from "react";
import { InkTag } from "@/components/ink-tag";
import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger } from "@/components/ui/accordion";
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

/**
 * One entry's row, collapsible (user's call, 2026-12-08): the header always shows the item, its chosen
 * status and what still needs attention; the panel holds status, note (required once Partial/Not done
 * is picked), an "item complete" checkbox, and — only for an over-estimate item — the overrun
 * reason/new estimate. The panel stays mounted while closed, and every value lives in `EodForm`.
 */
function EodRow({
  entry,
  projectKey,
  row,
  fieldErrors,
  onChange,
}: {
  entry: EntryView;
  projectKey: string;
  row: RowState;
  fieldErrors?: string[];
  onChange: (next: RowState) => void;
}) {
  const id = useId();
  const noteRequired = row.status === "partial" || row.status === "not_done";
  const noteMissing = noteRequired && row.note.trim().length === 0;
  const hasErrors = (fieldErrors?.length ?? 0) > 0;
  const statusLabel = STATUS_OPTIONS.find((o) => o.value === row.status)?.label ?? "Done";

  return (
    <AccordionItem value={entry.id} render={<li />} data-entry-id={entry.id}>
      <AccordionTrigger className="px-1">
        <span className="w-[4.5rem] shrink-0 text-[0.8125rem] font-bold text-indigo-ink tabular-nums">
          {projectKey}-{entry.number}
        </span>
        <span className="min-w-0 flex-1 truncate text-[0.9375rem] font-semibold">{entry.title}</span>
        <span className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
          {hasErrors && (
            <span className="flex items-center gap-1 text-xs font-medium text-destructive">
              <CircleAlertIcon aria-hidden="true" className="size-3.5" />
              Needs fixing
            </span>
          )}
          {!hasErrors && noteMissing && <span className="text-xs font-medium text-destructive">Note needed</span>}
          {entry.overEstimate && <InkTag tone="red">Over estimate</InkTag>}
          <InkTag tone={row.status === "done" ? "success" : row.status === "partial" ? "saffron" : "plain"}>{statusLabel}</InkTag>
        </span>
      </AccordionTrigger>
      <AccordionPanel keepMounted>
        <div className="flex min-w-0 flex-col gap-3 pt-1 pb-4 sm:pl-[calc(4.5rem+1rem)]">
          <div className="grid gap-1.5">
            <Label htmlFor={`${id}-status`} className="text-xs text-muted-foreground">
              Status
            </Label>
            <NativeSelect
              id={`${id}-status`}
              size="sm"
              className="w-40"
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
              aria-invalid={hasErrors && noteMissing ? true : undefined}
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
          {entry.overEstimate && (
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
      </AccordionPanel>
    </AccordionItem>
  );
}

/**
 * EOD submit form (Task 6.1, R7), below "Today's entries" (and inside "Yesterday's EOD"). One row
 * per the day's plan entries, starting from each entry's current `status`. One submit button calls
 * `submitEodAction` once with every row's current values; the result's `fieldErrors` (keyed by
 * entry id, see R1 in the sprint's common-context) are shown inline per row. Submitting is final
 * (user's call, 2026-12-08): the refreshed page then shows the project as closed for the day, so
 * this form never renders for a submitted EOD.
 *
 * The rows are an accordion with one open at a time, the first by default (user's call, 2026-12-08).
 * A failed submit opens the first row with an error and focuses its first field, so no error stays
 * hidden in a closed row.
 *
 * Only the rows the member has touched are kept in state; every other row is derived from `entries`
 * on each render. So an entry added or removed after this form mounted (its `router.refresh()` does
 * not remount it) shows up or drops out here too, without losing what was already typed.
 */
export function EodForm({
  dayPlanId,
  entries,
  projectKey,
}: {
  dayPlanId: string;
  entries: EntryView[];
  projectKey: string;
}) {
  const { run, submitting, error } = useAction();
  const [edits, setEdits] = useState<Record<string, RowState>>({});
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [openRows, setOpenRows] = useState<string[]>(() => (entries[0] ? [entries[0].id] : []));
  const formRef = useRef<HTMLFormElement>(null);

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
      { success: "EOD submitted" },
    );
    if (!result.ok) {
      const errors = result.fieldErrors ?? {};
      setFieldErrors(errors);
      const firstBad = entries.find((entry) => errors[entry.id]?.length);
      if (firstBad) {
        setOpenRows([firstBad.id]);
        // After the panel opens: focus the first invalid field, or else the row's first field.
        window.requestAnimationFrame(() => {
          const panel = formRef.current?.querySelector(`[data-entry-id="${firstBad.id}"]`);
          const target = panel?.querySelector<HTMLElement>("[aria-invalid=true]") ?? panel?.querySelector<HTMLElement>("select, textarea, input");
          target?.focus();
        });
      }
    }
  }

  return (
    <form ref={formRef} className="flex flex-col gap-3" onSubmit={handleSubmit}>
      {entries.length === 0 ? (
        <p className="text-sm text-muted-foreground">There are no entries to report on.</p>
      ) : (
        <Accordion
          render={<ul />}
          className="border-t"
          value={openRows}
          onValueChange={(value) => setOpenRows(value as string[])}
        >
          {entries.map((entry) => (
            <EodRow
              key={entry.id}
              entry={entry}
              projectKey={projectKey}
              row={rowFor(entry)}
              fieldErrors={fieldErrors[entry.id]}
              onChange={(next) => setEdits((prev) => ({ ...prev, [entry.id]: next }))}
            />
          ))}
        </Accordion>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-end gap-3">
        <span className="text-xs text-muted-foreground">Once sent, it can no longer be changed.</span>
        <Button type="submit" size="lg" className="px-4 font-semibold" loading={submitting}>
          Submit EOD
        </Button>
      </div>
    </form>
  );
}
