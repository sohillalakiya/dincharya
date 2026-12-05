"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { slugify } from "@/lib/slug";
import { withCurrentTimezone } from "@/lib/timezones";
import { useAction } from "@/lib/use-action";
import { createWorkspaceAction } from "@/server/actions/workspaces";

const DAYS: Array<{ value: number; label: string }> = [
  { value: 1, label: "Mon" },
  { value: 2, label: "Tue" },
  { value: 3, label: "Wed" },
  { value: 4, label: "Thu" },
  { value: 5, label: "Fri" },
  { value: 6, label: "Sat" },
  { value: 7, label: "Sun" },
];

// The defaults from docs/features/workspaces-and-projects/functionality.md ("Inputs"), the same ones
// the service falls back to when a field is omitted.
const DEFAULTS = {
  timezone: "Asia/Kolkata",
  workingDays: [1, 2, 3, 4, 5],
  planDueTime: "10:30",
  eodDueTime: "19:00",
};

const TIMEZONE_OPTIONS = withCurrentTimezone(Intl.supportedValuesOf("timeZone"), DEFAULTS.timezone);

/**
 * Creates a workspace with its schedule. The slug follows the name until the Super Admin edits it,
 * and is fixed once saved (the settings page shows it read-only).
 */
export function CreateWorkspaceForm() {
  const { run, submitting, error } = useAction();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [timezone, setTimezone] = useState(DEFAULTS.timezone);
  const [workingDays, setWorkingDays] = useState<number[]>(DEFAULTS.workingDays);
  const [planDueTime, setPlanDueTime] = useState(DEFAULTS.planDueTime);
  const [eodDueTime, setEodDueTime] = useState(DEFAULTS.eodDueTime);

  function handleNameChange(value: string) {
    setName(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  function toggleDay(day: number) {
    setWorkingDays((days) => (days.includes(day) ? days.filter((d) => d !== day) : [...days, day].sort()));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => createWorkspaceAction({ name, slug, timezone, workingDays, planDueTime, eodDueTime }), {
      success: "Workspace created",
    });
    if (!result.ok) return;
    setName("");
    setSlug("");
    setSlugTouched(false);
    setTimezone(DEFAULTS.timezone);
    setWorkingDays(DEFAULTS.workingDays);
    setPlanDueTime(DEFAULTS.planDueTime);
    setEodDueTime(DEFAULTS.eodDueTime);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid content-start gap-2">
          <Label htmlFor="ws-name">Name</Label>
          <Input id="ws-name" required maxLength={100} placeholder="Web Team" value={name} onChange={(e) => handleNameChange(e.target.value)} />
        </div>
        <div className="grid content-start gap-2">
          <Label htmlFor="ws-slug">Slug</Label>
          <Input
            id="ws-slug"
            required
            minLength={2}
            maxLength={40}
            aria-describedby="ws-slug-hint"
            placeholder="web-team"
            value={slug}
            onChange={(e) => {
              setSlug(e.target.value);
              setSlugTouched(true);
            }}
          />
          <p id="ws-slug-hint" className="text-xs text-muted-foreground">
            Used in links (/w/{slug || "slug"}). Lowercase letters, digits and hyphens; can&apos;t be changed later.
          </p>
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="ws-timezone">Timezone</Label>
        <NativeSelect id="ws-timezone" className="w-full sm:w-80" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
          {TIMEZONE_OPTIONS.map((tz) => (
            <NativeSelectOption key={tz} value={tz}>
              {tz}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </div>

      <fieldset className="grid gap-2">
        <legend className="mb-2 text-sm font-medium">Working days</legend>
        <div className="flex flex-wrap gap-2">
          {DAYS.map((day) => (
            <label
              key={day.value}
              className="flex cursor-pointer items-center gap-1.5 rounded-md border border-input px-2.5 py-1.5 text-sm has-checked:border-primary/40 has-checked:bg-primary/5"
            >
              <input
                type="checkbox"
                className="size-4 accent-primary"
                checked={workingDays.includes(day.value)}
                onChange={() => toggleDay(day.value)}
              />
              {day.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="ws-plan-due">Plan due time</Label>
          <Input id="ws-plan-due" type="time" required value={planDueTime} onChange={(e) => setPlanDueTime(e.target.value)} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="ws-eod-due">EOD due time</Label>
          <Input id="ws-eod-due" type="time" required value={eodDueTime} onChange={(e) => setEodDueTime(e.target.value)} />
        </div>
      </div>

      {error && (
        <p role="alert" className="border-l-2 border-destructive py-1 pl-3 text-sm text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" loading={submitting} className="self-start">
        Create workspace
      </Button>
    </form>
  );
}
