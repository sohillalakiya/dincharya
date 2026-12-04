"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/action-errors";
import { addLeaveAction, removeLeaveAction } from "@/server/actions/leave";
import type { MyLeaveRow } from "@/server/services/leave";

const INPUT_CLASS = "rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm";
const PART_LABELS: Record<MyLeaveRow["part"], string> = { full: "Full day", am: "Morning", pm: "Afternoon" };

/** Runs an action with a submitting flag; refreshes the page on success, keeps the error message on failure. */
function useActionRunner() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(action: () => ReturnType<typeof addLeaveAction> | ReturnType<typeof removeLeaveAction>) {
    setSubmitting(true);
    setError(null);
    const result = await action();
    setSubmitting(false);
    if (result.ok) router.refresh();
    else setError(errorMessage(result));
    return result;
  }

  return { run, submitting, error };
}

export function AddLeaveForm({ userId }: { userId: string }) {
  const { run, submitting, error } = useActionRunner();
  const [date, setDate] = useState("");
  const [part, setPart] = useState<"full" | "am" | "pm">("full");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => addLeaveAction({ userId, date, part }));
    if (!result.ok) return;
    setDate("");
    setPart("full");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-2">
      <label className="flex flex-col gap-1 text-sm">
        Date
        <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={INPUT_CLASS} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Part
        <select value={part} onChange={(e) => setPart(e.target.value as "full" | "am" | "pm")} className={INPUT_CLASS}>
          <option value="full">Full day</option>
          <option value="am">Morning</option>
          <option value="pm">Afternoon</option>
        </select>
      </label>
      <Button type="submit" disabled={submitting}>
        Add leave
      </Button>
      {error && (
        <p role="alert" className="w-full text-sm text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}

export function MyLeaveList({ rows, removableFrom }: { rows: MyLeaveRow[]; removableFrom: string }) {
  if (rows.length === 0) return <p className="text-sm text-muted-foreground">No leave recorded.</p>;

  return (
    <ul className="flex flex-col gap-2">
      {rows.map((row) => (
        <LeaveRow key={row.id} row={row} removable={row.date >= removableFrom} />
      ))}
    </ul>
  );
}

/** `removable` mirrors `removeLeave`'s own self-removal floor (today or later) — see `earliestOwnDate`. */
function LeaveRow({ row, removable }: { row: MyLeaveRow; removable: boolean }) {
  const { run, submitting, error } = useActionRunner();

  return (
    <li className="flex flex-wrap items-center gap-2 rounded-lg border border-border p-3 text-sm">
      <span className="font-medium">{row.date}</span>
      <span className="text-muted-foreground">{PART_LABELS[row.part]}</span>
      {removable && (
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={submitting}
          onClick={() => run(() => removeLeaveAction({ leaveId: row.id }))}
        >
          Remove
        </Button>
      )}
      {error && (
        <p role="alert" className="w-full text-sm text-destructive">
          {error}
        </p>
      )}
    </li>
  );
}
