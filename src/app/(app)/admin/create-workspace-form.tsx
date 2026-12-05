"use client";

import { useState } from "react";
import { FormError } from "@/components/register/form-error";
import { FormClose } from "@/components/register/ruled-section";
import { DueTimeLabel, WorkingDaysField } from "@/components/register/working-days";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { slugify } from "@/lib/slug";
import { DEFAULT_TIMEZONE, withCurrentTimezone } from "@/lib/timezones";
import { useAction } from "@/lib/use-action";
import { createWorkspaceAction } from "@/server/actions/workspaces";

// The defaults from docs/features/workspaces-and-projects/functionality.md ("Inputs"), the same ones
// the service falls back to when a field is omitted.
const DEFAULTS = {
  timezone: DEFAULT_TIMEZONE,
  workingDays: [1, 2, 3, 4, 5],
  planDueTime: "10:30",
  eodDueTime: "19:00",
};

const TIMEZONE_OPTIONS = withCurrentTimezone(Intl.supportedValuesOf("timeZone"), DEFAULTS.timezone);

/**
 * Creates a workspace with its schedule. The slug follows the name until the Super Admin edits it,
 * and is fixed once saved (the settings page shows it read-only). A ruled form: the name, slug and
 * timezone read across, then the working week and its due times, and Create workspace closes it at right.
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
    <form onSubmit={handleSubmit} className="flex flex-col pt-5">
      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-6">
        <div className="grid content-start gap-2 lg:col-span-2">
          <Label htmlFor="ws-name">Name</Label>
          <Input id="ws-name" required maxLength={100} placeholder="Web Team" value={name} onChange={(e) => handleNameChange(e.target.value)} />
        </div>
        <div className="grid content-start gap-2 lg:col-span-2">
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
        <div className="grid content-start gap-2 sm:col-span-2 lg:col-span-2">
          <Label htmlFor="ws-timezone">Timezone</Label>
          <NativeSelect id="ws-timezone" className="w-full" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
            {TIMEZONE_OPTIONS.map((tz) => (
              <NativeSelectOption key={tz} value={tz}>
                {tz}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <WorkingDaysField value={workingDays} onToggle={toggleDay} />
        </div>
        <div className="grid content-start gap-2 lg:col-span-1">
          <Label htmlFor="ws-plan-due">
            <DueTimeLabel kind="plan">Plan due time</DueTimeLabel>
          </Label>
          <Input id="ws-plan-due" type="time" required className="tabular-nums" value={planDueTime} onChange={(e) => setPlanDueTime(e.target.value)} />
        </div>
        <div className="grid content-start gap-2 lg:col-span-1">
          <Label htmlFor="ws-eod-due">
            <DueTimeLabel kind="eod">EOD due time</DueTimeLabel>
          </Label>
          <Input id="ws-eod-due" type="time" required className="tabular-nums" value={eodDueTime} onChange={(e) => setEodDueTime(e.target.value)} />
        </div>
      </div>

      <FormClose>
        <FormError error={error} className="mr-auto" />
        <Button type="submit" size="lg" loading={submitting} className="px-4 font-semibold">
          Create workspace
        </Button>
      </FormClose>
    </form>
  );
}
