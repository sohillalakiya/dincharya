"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { withCurrentTimezone } from "@/lib/timezones";
import { useAction } from "@/lib/use-action";
import { updateWorkspaceAction } from "@/server/actions/workspaces";
import { FormError } from "@/components/register/form-error";
import { FormClose, RuledSection } from "@/components/register/ruled-section";
import { DueTimeLabel, WorkingDaysField } from "@/components/register/working-days";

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

  // One ruled section, no card: the name and slug, then (under a hairline) the working week, and Save
  // closing the form at right.
  return (
    <form onSubmit={handleSubmit} className="max-w-3xl">
      <RuledSection
        id="schedule-workspace"
        title="Workspace"
        description="The workspace's name, and the working week its day plans and EOD reports follow."
      >
        <div className="grid gap-x-6 gap-y-5 pt-5 sm:grid-cols-2">
          <div className="grid content-start gap-2">
            <Label htmlFor="ws-name">Name</Label>
            <Input id="ws-name" required name="name" autoComplete="off" defaultValue={workspace.name} />
          </div>
          <div className="grid content-start gap-2">
            <Label htmlFor="ws-slug">Slug</Label>
            <Input id="ws-slug" disabled readOnly value={workspace.slug} aria-describedby="ws-slug-hint" />
            <p id="ws-slug-hint" className="text-xs text-muted-foreground">
              Part of every link to this workspace; it cannot be changed.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-x-6 gap-y-6 border-t pt-6 sm:grid-cols-2">
          <div className="grid gap-2 sm:col-span-2">
            <Label htmlFor="ws-timezone">Timezone</Label>
            <NativeSelect id="ws-timezone" name="timezone" className="w-full sm:w-80" defaultValue={workspace.timezone}>
              {timezoneOptions.map((tz) => (
                <NativeSelectOption key={tz} value={tz}>
                  {tz}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>

          <div className="sm:col-span-2">
            <WorkingDaysField name="workingDays" defaultValue={workspace.workingDays} />
          </div>

          <div className="grid content-start gap-2">
            <Label htmlFor="ws-plan-due">
              <DueTimeLabel kind="plan">Plan due time</DueTimeLabel>
            </Label>
            <Input
              id="ws-plan-due"
              type="time"
              required
              name="planDueTime"
              aria-describedby="ws-plan-due-hint"
              className="tabular-nums"
              defaultValue={workspace.planDueTime}
            />
            <p id="ws-plan-due-hint" className="text-xs text-muted-foreground">
              When each day&apos;s plan is due, in the workspace&apos;s timezone.
            </p>
          </div>
          <div className="grid content-start gap-2">
            <Label htmlFor="ws-eod-due">
              <DueTimeLabel kind="eod">EOD due time</DueTimeLabel>
            </Label>
            <Input
              id="ws-eod-due"
              type="time"
              required
              name="eodDueTime"
              aria-describedby="ws-eod-due-hint"
              className="tabular-nums"
              defaultValue={workspace.eodDueTime}
            />
            <p id="ws-eod-due-hint" className="text-xs text-muted-foreground">
              When each day&apos;s end-of-day report is due.
            </p>
          </div>
        </div>

        <FormClose>
          <FormError error={error} className="mr-auto" />
          <Button type="submit" size="lg" loading={submitting} className="px-4 font-semibold">
            Save
          </Button>
        </FormClose>
      </RuledSection>
    </form>
  );
}
