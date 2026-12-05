"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Separator } from "@/components/ui/separator";
import { withCurrentTimezone } from "@/lib/timezones";
import { useAction } from "@/lib/use-action";
import { updateWorkspaceAction } from "@/server/actions/workspaces";
import { FormError } from "../form-error";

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

/**
 * Every field is uncontrolled (`defaultValue` / `defaultChecked`), so the form works as plain HTML
 * before hydration: an edit made then lives in the DOM, and submit reads the DOM through FormData.
 * There is no React copy of the values to go stale, and after a save the inputs already show what
 * was saved, while `router.refresh()` updates the rest of the page (the header's workspace name).
 */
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
  const { run, submitting, error } = useAction();
  const timezoneOptions = withCurrentTimezone(SUPPORTED_TIMEZONES, workspace.timezone);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await run(
      () =>
        updateWorkspaceAction({
          workspaceId: workspace.id,
          name: String(formData.get("name") ?? ""),
          timezone: String(formData.get("timezone") ?? ""),
          workingDays: formData.getAll("workingDays").map(Number),
          planDueTime: String(formData.get("planDueTime") ?? ""),
          eodDueTime: String(formData.get("eodDueTime") ?? ""),
        }),
      { success: "Settings saved" },
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>
            <h2>Workspace</h2>
          </CardTitle>
          <CardDescription>The workspace&apos;s name, and the working week its day plans and EOD reports follow.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="ws-name">Name</Label>
              <Input id="ws-name" required name="name" autoComplete="off" defaultValue={workspace.name} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="ws-slug">Slug</Label>
              <Input
                id="ws-slug"
                disabled
                readOnly
                value={workspace.slug}
                aria-describedby="ws-slug-hint"
                className="font-mono"
              />
              <p id="ws-slug-hint" className="text-xs text-muted-foreground">
                Part of every link to this workspace; it cannot be changed.
              </p>
            </div>
          </div>

          <Separator />

          <div className="grid gap-2">
            <Label htmlFor="ws-timezone">Timezone</Label>
            <NativeSelect id="ws-timezone" name="timezone" className="w-full sm:w-80" defaultValue={workspace.timezone}>
              {timezoneOptions.map((tz) => (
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
                  className="flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition-colors select-none hover:bg-muted has-checked:border-primary/40 has-checked:bg-primary/5 has-focus-visible:ring-3 has-focus-visible:ring-ring/50"
                >
                  <input
                    type="checkbox"
                    name="workingDays"
                    value={day.value}
                    defaultChecked={workspace.workingDays.includes(day.value)}
                    className="size-4 accent-primary"
                  />
                  {day.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="ws-plan-due">Plan due time</Label>
              <Input
                id="ws-plan-due"
                type="time"
                required
                name="planDueTime"
                aria-describedby="ws-plan-due-hint"
                defaultValue={workspace.planDueTime}
              />
              <p id="ws-plan-due-hint" className="text-xs text-muted-foreground">
                When each day&apos;s plan is due, in the workspace&apos;s timezone.
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="ws-eod-due">EOD due time</Label>
              <Input
                id="ws-eod-due"
                type="time"
                required
                name="eodDueTime"
                aria-describedby="ws-eod-due-hint"
                defaultValue={workspace.eodDueTime}
              />
              <p id="ws-eod-due-hint" className="text-xs text-muted-foreground">
                When each day&apos;s end-of-day report is due.
              </p>
            </div>
          </div>

          <FormError error={error} />
        </CardContent>
        <CardFooter className="justify-end">
          <Button type="submit" loading={submitting}>
            Save
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
