"use client";

import { PlaneIcon } from "lucide-react";
import { useState } from "react";
import { FormError } from "@/components/register/form-error";
import { RULED_EMPTY } from "@/components/register/ruled";
import { ConfirmAction } from "@/components/confirm-action";
import { InkTag } from "@/components/ink-tag";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { formatDay } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useAction } from "@/lib/use-action";
import { addLeaveAction, removeLeaveAction } from "@/server/actions/leave";
import type { MyLeaveRow } from "@/server/services/leave";

const PART_LABELS: Record<MyLeaveRow["part"], string> = { full: "Full day", am: "Morning", pm: "Afternoon" };

export function AddLeaveForm({ userId }: { userId: string }) {
  const { run, submitting, error } = useAction();
  const [date, setDate] = useState("");
  const [part, setPart] = useState<"full" | "am" | "pm">("full");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => addLeaveAction({ userId, date, part }), { success: "Leave added" });
    if (!result.ok) return;
    setDate("");
    setPart("full");
  }

  // Two fields, so the form is one line and Add leave closes it at right.
  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 pt-5">
      <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
        <div className="grid gap-2">
          <Label htmlFor="leave-date">Date</Label>
          <Input id="leave-date" type="date" required className="w-44 tabular-nums" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="leave-part">Part</Label>
          <NativeSelect id="leave-part" className="w-40" value={part} onChange={(e) => setPart(e.target.value as "full" | "am" | "pm")}>
            <NativeSelectOption value="full">Full day</NativeSelectOption>
            <NativeSelectOption value="am">Morning</NativeSelectOption>
            <NativeSelectOption value="pm">Afternoon</NativeSelectOption>
          </NativeSelect>
        </div>
        <Button type="submit" loading={submitting} className="ml-auto px-4 font-semibold">
          Add leave
        </Button>
      </div>
      <FormError error={error} />
    </form>
  );
}

export function MyLeaveList({ rows, removableFrom }: { rows: MyLeaveRow[]; removableFrom: string }) {
  if (rows.length === 0) {
    return (
      <Empty className={RULED_EMPTY}>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <PlaneIcon />
          </EmptyMedia>
          <EmptyTitle>No leave recorded</EmptyTitle>
          <EmptyDescription>Leave you add above shows up here.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <ul className="flex flex-col">
      {rows.map((row) => (
        <LeaveRow key={row.id} row={row} removable={row.date >= removableFrom} />
      ))}
    </ul>
  );
}

/**
 * `removable` mirrors `removeLeave`'s own self-removal floor (today or later) — see `earliestOwnDate`.
 * A full day of leave is an off-day, so its date prints in calendar red as on the leaf; past leave is
 * Pencil Grey. Remove is the line's only job, so it stays in the line as a red text action that asks first.
 */
function LeaveRow({ row, removable }: { row: MyLeaveRow; removable: boolean }) {
  const { run, error } = useAction();
  const day = formatDay(row.date);

  return (
    <li className="flex flex-col gap-2 border-b py-2.5 text-sm">
      <div className="flex min-h-7 flex-wrap items-center gap-x-3 gap-y-1">
        <time
          dateTime={row.date}
          className={cn(
            "w-36 font-semibold tabular-nums",
            !removable ? "text-muted-foreground" : row.part === "full" ? "text-destructive" : undefined,
          )}
        >
          {day}
        </time>
        <InkTag className={removable ? "text-foreground" : undefined}>{PART_LABELS[row.part]}</InkTag>
        {!removable && <span className="text-xs text-muted-foreground">Past</span>}
        {removable && (
          <ConfirmAction
            label="Remove"
            title={`Remove leave on ${day}?`}
            description="You will be expected to plan and report for that day again."
            className="ml-auto border-transparent"
            onConfirm={() => run(() => removeLeaveAction({ leaveId: row.id }), { success: "Leave removed" })}
          />
        )}
      </div>
      <FormError error={error} />
    </li>
  );
}
