"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/action-errors";
import { addHolidayAction, removeHolidayAction } from "@/server/actions/holidays";
import type { HolidayRow } from "@/server/queries/holidays";
import type { ActionResult } from "@/server/result";

const INPUT_CLASS = "rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm";

/** Runs an action with a submitting flag; refreshes the page on success, keeps the error message on failure. Same pattern as `settings/tags/tags-tab.tsx`. */
function useActionRunner() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run<T>(action: () => Promise<ActionResult<T>>): Promise<ActionResult<T>> {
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

export function AddHolidayForm({ workspaceId }: { workspaceId: string }) {
  const { run, submitting, error } = useActionRunner();
  const [date, setDate] = useState("");
  const [name, setName] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => addHolidayAction({ workspaceId, date, name }));
    if (!result.ok) return;
    setDate("");
    setName("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-2">
      <label className="flex flex-col gap-1 text-sm">
        Date
        <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={INPUT_CLASS} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Name
        <input required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} className={INPUT_CLASS} />
      </label>
      <Button type="submit" disabled={submitting}>
        Add holiday
      </Button>
      {error && (
        <p role="alert" className="w-full text-sm text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}

export function HolidaysTable({ holidays }: { holidays: HolidayRow[] }) {
  if (holidays.length === 0) return <p className="text-sm text-muted-foreground">No holidays yet.</p>;
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b text-muted-foreground">
          <th className="px-3 py-2 font-medium">Date</th>
          <th className="px-3 py-2 font-medium">Name</th>
          <th className="px-3 py-2 font-medium">
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {holidays.map((h) => (
          <HolidayRowView key={h.id} holiday={h} />
        ))}
      </tbody>
    </table>
  );
}

function HolidayRowView({ holiday }: { holiday: HolidayRow }) {
  const { run, submitting, error } = useActionRunner();

  return (
    <tr className="border-b align-top">
      <td className="px-3 py-2">{holiday.date}</td>
      <td className="px-3 py-2">{holiday.name}</td>
      <td className="px-3 py-2">
        <Button
          type="button"
          size="sm"
          variant="destructive"
          aria-label={`Remove ${holiday.name}`}
          disabled={submitting}
          onClick={() => run(() => removeHolidayAction({ holidayId: holiday.id }))}
        >
          Remove
        </Button>
        {error && (
          <p role="alert" className="mt-1 text-sm text-destructive">
            {error}
          </p>
        )}
      </td>
    </tr>
  );
}
