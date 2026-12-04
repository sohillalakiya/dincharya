"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/action-errors";
import { withCurrentTimezone } from "@/lib/timezones";
import { updateWorkspaceAction } from "@/server/actions/workspaces";

const DAYS: Array<{ value: number; label: string }> = [
  { value: 1, label: "Mon" },
  { value: 2, label: "Tue" },
  { value: 3, label: "Wed" },
  { value: 4, label: "Thu" },
  { value: 5, label: "Fri" },
  { value: 6, label: "Sat" },
  { value: 7, label: "Sun" },
];

const SUPPORTED_TIMEZONES = Intl.supportedValuesOf("timeZone");

export function ScheduleForm({
  workspace,
}: {
  workspace: {
    id: string;
    name: string;
    slug: string;
    timezone: string;
    workingDays: number[];
    planDueTime: string;
    eodDueTime: string;
  };
}) {
  const router = useRouter();
  const [name, setName] = useState(workspace.name);
  const [timezone, setTimezone] = useState(workspace.timezone);
  const [workingDays, setWorkingDays] = useState<number[]>(workspace.workingDays);
  const [planDueTime, setPlanDueTime] = useState(workspace.planDueTime);
  const [eodDueTime, setEodDueTime] = useState(workspace.eodDueTime);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const timezoneOptions = withCurrentTimezone(SUPPORTED_TIMEZONES, workspace.timezone);

  function toggleDay(day: number) {
    setWorkingDays((days) => (days.includes(day) ? days.filter((d) => d !== day) : [...days, day].sort()));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    // Read the submitted values from the DOM (FormData), not the React state variables above.
    // A field edited before hydration attaches its onChange listener updates the DOM but never
    // reaches that state, so submitting the state would silently save stale data.
    const formData = new FormData(e.currentTarget);
    const submittedName = String(formData.get("name") ?? "");
    const submittedTimezone = String(formData.get("timezone") ?? "");
    const submittedWorkingDays = formData.getAll("workingDays").map(Number);
    const submittedPlanDueTime = String(formData.get("planDueTime") ?? "");
    const submittedEodDueTime = String(formData.get("eodDueTime") ?? "");

    const result = await updateWorkspaceAction({
      workspaceId: workspace.id,
      name: submittedName,
      timezone: submittedTimezone,
      workingDays: submittedWorkingDays,
      planDueTime: submittedPlanDueTime,
      eodDueTime: submittedEodDueTime,
    });

    setSubmitting(false);
    if (!result.ok) {
      setError(errorMessage(result));
      return;
    }
    // Sync state to what was actually submitted: a field edited before hydration attached its
    // onChange never updated this state, so without this the input would keep showing the old
    // value even though the new one just saved successfully (router.refresh() alone won't reset
    // state on an already-mounted component).
    setName(submittedName);
    setTimezone(submittedTimezone);
    setWorkingDays(submittedWorkingDays);
    setPlanDueTime(submittedPlanDueTime);
    setEodDueTime(submittedEodDueTime);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm">
        Name
        <input
          required
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Slug
        <input
          disabled
          readOnly
          value={workspace.slug}
          className="rounded-lg border border-border bg-muted px-2.5 py-1.5 text-sm text-muted-foreground"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        Timezone
        <select
          name="timezone"
          value={timezone}
          onChange={(e) => setTimezone(e.target.value)}
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm"
        >
          {timezoneOptions.map((tz) => (
            <option key={tz} value={tz}>
              {tz}
            </option>
          ))}
        </select>
      </label>

      <fieldset className="flex flex-col gap-1 text-sm">
        <legend>Working days</legend>
        <div className="flex gap-2">
          {DAYS.map((day) => (
            <label key={day.value} className="flex items-center gap-1 text-sm">
              <input
                type="checkbox"
                name="workingDays"
                value={day.value}
                checked={workingDays.includes(day.value)}
                onChange={() => toggleDay(day.value)}
              />
              {day.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-1 text-sm">
        Plan due time
        <input
          type="time"
          required
          name="planDueTime"
          value={planDueTime}
          onChange={(e) => setPlanDueTime(e.target.value)}
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm"
        />
      </label>

      <label className="flex flex-col gap-1 text-sm">
        EOD due time
        <input
          type="time"
          required
          name="eodDueTime"
          value={eodDueTime}
          onChange={(e) => setEodDueTime(e.target.value)}
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm"
        />
      </label>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" disabled={submitting} className="self-start">
        Save
      </Button>
    </form>
  );
}
