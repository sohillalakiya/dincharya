"use client";

import { CalendarOffIcon } from "lucide-react";
import { useId, useState } from "react";
import { ConfirmAction } from "@/components/confirm-action";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDay } from "@/lib/format";
import { useAction } from "@/lib/use-action";
import { addHolidayAction, removeHolidayAction } from "@/server/actions/holidays";
import type { HolidayRow } from "@/server/queries/holidays";
import { FormError } from "@/components/register/form-error";
import { RULED_EMPTY, RULED_HEAD, RULED_TABLE } from "@/components/register/ruled";

export function AddHolidayForm({ workspaceId }: { workspaceId: string }) {
  const id = useId();
  const { run, submitting, error } = useAction();
  const [date, setDate] = useState("");
  const [name, setName] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => addHolidayAction({ workspaceId, date, name }), { success: "Holiday added" });
    if (!result.ok) return;
    setDate("");
    setName("");
  }

  // Two fields, so the form is one line and Add holiday closes it at right.
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 pt-5">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
        <div className="grid gap-2">
          <Label htmlFor={`${id}-date`}>Date</Label>
          <Input id={`${id}-date`} type="date" required className="w-44 tabular-nums" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="grid w-full gap-2 sm:w-auto sm:max-w-md sm:min-w-56 sm:flex-1">
          <Label htmlFor={`${id}-name`}>Name</Label>
          <Input
            id={`${id}-name`}
            required
            maxLength={100}
            autoComplete="off"
            placeholder="New Year's Day"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <Button type="submit" loading={submitting} className="ml-auto px-4 font-semibold">
          Add holiday
        </Button>
      </div>
      <FormError error={error} />
    </form>
  );
}

export function HolidaysTable({ holidays }: { holidays: HolidayRow[] }) {
  if (holidays.length === 0) {
    return (
      <Empty className={RULED_EMPTY}>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <CalendarOffIcon />
          </EmptyMedia>
          <EmptyTitle>No holidays yet</EmptyTitle>
          <EmptyDescription>Add the first one above.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }
  return (
    <Table className={RULED_TABLE}>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className={`${RULED_HEAD} sm:w-44`}>Date</TableHead>
          <TableHead className={RULED_HEAD}>Name</TableHead>
          <TableHead>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {holidays.map((h) => (
          <HolidayRowView key={h.id} holiday={h} />
        ))}
      </TableBody>
    </Table>
  );
}

/**
 * A holiday is an off-day, so its date prints in calendar red, as off-days do on the leaf. Remove is
 * the row's only job, so it stays in the line: a red text action that asks first.
 */
function HolidayRowView({ holiday }: { holiday: HolidayRow }) {
  const { run, submitting, error } = useAction();

  return (
    <TableRow className="align-top">
      <TableCell className="py-3 font-semibold text-destructive tabular-nums">
        <time dateTime={holiday.date}>{formatDay(holiday.date)}</time>
      </TableCell>
      <TableCell className="py-3 font-medium whitespace-normal">{holiday.name}</TableCell>
      <TableCell className="py-2.5">
        <div className="flex flex-col items-end gap-2">
          <ConfirmAction
            label="Remove"
            ariaLabel={`Remove ${holiday.name}`}
            className="border-transparent"
            disabled={submitting}
            title={`Remove ${holiday.name}?`}
            description={`${formatDay(holiday.date)} stops being a day off. If it is a working day, day plans and EODs are expected on it again.`}
            onConfirm={() => run(() => removeHolidayAction({ holidayId: holiday.id }), { success: "Holiday removed" })}
          />
          <FormError error={error} className="max-w-xs whitespace-normal" />
        </div>
      </TableCell>
    </TableRow>
  );
}
