"use client";

import { PlaneIcon } from "lucide-react";
import { useState } from "react";
import { ConfirmAction } from "@/components/confirm-action";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { formatDay } from "@/lib/format";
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

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end gap-3">
        <div className="grid gap-2">
          <Label htmlFor="leave-date">Date</Label>
          <Input id="leave-date" type="date" required className="w-44" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="leave-part">Part</Label>
          <NativeSelect id="leave-part" className="w-40" value={part} onChange={(e) => setPart(e.target.value as "full" | "am" | "pm")}>
            <NativeSelectOption value="full">Full day</NativeSelectOption>
            <NativeSelectOption value="am">Morning</NativeSelectOption>
            <NativeSelectOption value="pm">Afternoon</NativeSelectOption>
          </NativeSelect>
        </div>
        <Button type="submit" loading={submitting}>
          Add leave
        </Button>
      </div>
      {error && (
        <p role="alert" className="border-l-2 border-destructive py-1 pl-3 text-sm text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}

export function MyLeaveList({ rows, removableFrom }: { rows: MyLeaveRow[]; removableFrom: string }) {
  if (rows.length === 0) {
    return (
      <Empty className="border">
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
    <ul className="flex flex-col border-t-2 border-rule-strong">
      {rows.map((row) => (
        <LeaveRow key={row.id} row={row} removable={row.date >= removableFrom} />
      ))}
    </ul>
  );
}

/** `removable` mirrors `removeLeave`'s own self-removal floor (today or later) — see `earliestOwnDate`. */
function LeaveRow({ row, removable }: { row: MyLeaveRow; removable: boolean }) {
  const { run, error } = useAction();
  const day = formatDay(row.date);

  return (
    <li className="flex flex-col gap-2 border-b py-2.5 text-sm">
      <div className="flex flex-wrap items-center gap-2">
        <time dateTime={row.date} className={removable ? "font-medium" : "font-medium text-muted-foreground"}>
          {day}
        </time>
        <Badge variant={row.part === "full" ? "secondary" : "outline"}>{PART_LABELS[row.part]}</Badge>
        {!removable && <span className="text-xs text-muted-foreground">Past</span>}
        {removable && (
          <ConfirmAction
            label="Remove"
            title={`Remove leave on ${day}?`}
            description="You will be expected to plan and report for that day again."
            variant="outline"
            className="ml-auto"
            onConfirm={() => run(() => removeLeaveAction({ leaveId: row.id }), { success: "Leave removed" })}
          />
        )}
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </li>
  );
}
