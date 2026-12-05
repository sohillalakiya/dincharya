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
import { FormError } from "../form-error";
import { RULED_HEAD, RULED_TABLE } from "../ruled";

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

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end gap-3">
        <div className="grid gap-2">
          <Label htmlFor={`${id}-date`}>Date</Label>
          <Input id={`${id}-date`} type="date" required className="w-44" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="grid min-w-56 flex-1 gap-2">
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
        <Button type="submit" loading={submitting}>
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
      <Empty className="border">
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
          <TableHead className={RULED_HEAD}>Date</TableHead>
          <TableHead className={RULED_HEAD}>Name</TableHead>
          <TableHead className={RULED_HEAD}>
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

function HolidayRowView({ holiday }: { holiday: HolidayRow }) {
  const { run, submitting, error } = useAction();

  return (
    <TableRow className="align-top">
      <TableCell className="tabular-nums">
        <time dateTime={holiday.date}>{formatDay(holiday.date)}</time>
      </TableCell>
      <TableCell className="font-medium whitespace-normal">{holiday.name}</TableCell>
      <TableCell>
        <div className="flex flex-col items-end gap-2">
          <ConfirmAction
            label="Remove"
            ariaLabel={`Remove ${holiday.name}`}
            variant="outline"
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
