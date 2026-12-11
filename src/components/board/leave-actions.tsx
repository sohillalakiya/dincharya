"use client";

import { useId, useState } from "react";
import { ConfirmAction } from "@/components/confirm-action";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { formatDay } from "@/lib/format";
import { useAction } from "@/lib/use-action";
import { addLeaveAction, removeLeaveAction } from "@/server/actions/leave";
import { FormError } from "@/components/register/form-error";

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
  const { run, submitting, error, clearError } = useAction();
  const id = useId();
  const [recording, setRecording] = useState(false);
  const [date, setDate] = useState(defaultDate);
  const [part, setPart] = useState<"full" | "am" | "pm">("full");

  async function handleRecord(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => addLeaveAction({ userId, date, part }), { success: "Leave recorded" });
    if (result.ok) setRecording(false);
  }

  const errorAlert = <FormError error={error} className="w-full" />;

  if (leaveId) {
    return (
      <div className="flex flex-col gap-1">
        <ConfirmAction
          label="Remove leave"
          title="Remove this leave?"
          description={`The leave recorded for ${formatDay(defaultDate)} is removed, and the member is expected to plan and report for that day again.`}
          variant="outline"
          onConfirm={() => run(() => removeLeaveAction({ leaveId }), { success: "Leave removed" })}
        />
        {errorAlert}
      </div>
    );
  }

  if (!recording) {
    return (
      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={() => {
          clearError();
          setRecording(true);
        }}
      >
        Record leave
      </Button>
    );
  }

  return (
    <form onSubmit={handleRecord} className="flex flex-wrap items-center gap-2">
      <Label htmlFor={`${id}-date`} className="sr-only">
        Date
      </Label>
      <Input id={`${id}-date`} type="date" required className="h-7 w-40" value={date} onChange={(e) => setDate(e.target.value)} />
      <Label htmlFor={`${id}-part`} className="sr-only">
        Part
      </Label>
      <NativeSelect id={`${id}-part`} size="sm" value={part} onChange={(e) => setPart(e.target.value as "full" | "am" | "pm")}>
        <NativeSelectOption value="full">Full day</NativeSelectOption>
        <NativeSelectOption value="am">Morning</NativeSelectOption>
        <NativeSelectOption value="pm">Afternoon</NativeSelectOption>
      </NativeSelect>
      <Button type="submit" size="sm" loading={submitting}>
        Save
      </Button>
      <Button type="button" size="sm" variant="ghost" disabled={submitting} onClick={() => setRecording(false)}>
        Cancel
      </Button>
      {errorAlert}
    </form>
  );
}
