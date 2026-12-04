"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/action-errors";
import { addLeaveAction, removeLeaveAction } from "@/server/actions/leave";

const INPUT_CLASS = "rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm";

/**
 * Record or remove leave for one member row on the board, shown to leads and WS admins (Task 8.3).
 * Opens the same date-and-part form as `/leave`'s own "Add leave", defaulted to the board's
 * currently-viewed date. `leaveId` (from `BoardMemberRow`, Task 8.2 of sprint 7 extended in Task
 * 8.3) is `null` when the member isn't on leave for any date — only then is "Record leave" shown.
 */
export function BoardLeaveActions({
  userId,
  defaultDate,
  leaveId,
}: {
  userId: string;
  defaultDate: string;
  leaveId: string | null;
}) {
  const router = useRouter();
  const [recording, setRecording] = useState(false);
  const [date, setDate] = useState(defaultDate);
  const [part, setPart] = useState<"full" | "am" | "pm">("full");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRecord(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const result = await addLeaveAction({ userId, date, part });
    setSubmitting(false);
    if (!result.ok) {
      setError(errorMessage(result));
      return;
    }
    setRecording(false);
    router.refresh();
  }

  async function handleRemove() {
    if (!leaveId) return;
    setSubmitting(true);
    setError(null);
    const result = await removeLeaveAction({ leaveId });
    setSubmitting(false);
    if (!result.ok) {
      setError(errorMessage(result));
      return;
    }
    router.refresh();
  }

  if (leaveId) {
    return (
      <div className="flex flex-col gap-1">
        <Button type="button" size="sm" variant="outline" disabled={submitting} onClick={handleRemove}>
          Remove leave
        </Button>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
    );
  }

  if (!recording) {
    return (
      <Button type="button" size="sm" variant="outline" onClick={() => setRecording(true)}>
        Record leave
      </Button>
    );
  }

  return (
    <form onSubmit={handleRecord} className="flex flex-wrap items-end gap-2">
      <label className="flex flex-col gap-1 text-sm">
        <span className="sr-only">Date</span>
        <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={INPUT_CLASS} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        <span className="sr-only">Part</span>
        <select value={part} onChange={(e) => setPart(e.target.value as "full" | "am" | "pm")} className={INPUT_CLASS}>
          <option value="full">Full day</option>
          <option value="am">Morning</option>
          <option value="pm">Afternoon</option>
        </select>
      </label>
      <Button type="submit" size="sm" disabled={submitting}>
        Save
      </Button>
      <Button type="button" size="sm" variant="outline" disabled={submitting} onClick={() => setRecording(false)}>
        Cancel
      </Button>
      {error && (
        <p role="alert" className="w-full text-sm text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}
