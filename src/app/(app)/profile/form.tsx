"use client";

import { FormError } from "@/components/register/form-error";
import { FormClose, RuledSection } from "@/components/register/ruled-section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAction } from "@/lib/use-action";
import { updateMyName } from "@/server/actions/auth";

/**
 * The name is uncontrolled (`defaultValue`) and read through FormData on submit, like the workspace
 * settings form; `router.refresh()` after the save updates the header's name and initials.
 */
export function ProfileForm({ name, email }: { name: string; email: string }) {
  const { run, submitting, error } = useAction();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await run(() => updateMyName({ name: String(formData.get("name") ?? "") }), { success: "Name updated" });
  }

  return (
    <form onSubmit={handleSubmit}>
      <RuledSection id="profile-details" title="Your details" description="Your name is shown on boards, plans and reports.">
        <div className="grid gap-x-6 gap-y-5 pt-5 sm:grid-cols-2">
          <div className="grid content-start gap-2">
            <Label htmlFor="profile-name">Name</Label>
            <Input id="profile-name" name="name" required maxLength={100} autoComplete="name" defaultValue={name} />
          </div>
          <div className="grid content-start gap-2">
            <Label htmlFor="profile-email">Email</Label>
            <Input id="profile-email" type="email" disabled readOnly value={email} aria-describedby="profile-email-hint" />
            <p id="profile-email-hint" className="text-xs text-muted-foreground">
              You sign in with this; it cannot be changed.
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
