"use client";

import { useEffect, useState } from "react";
import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { errorMessage } from "@/lib/action-errors";
import { changePassword } from "@/server/actions/auth";

export function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Next keeps a page you leave alive in the background (cacheComponents) and shows it again as it
  // was: without this, a form left mid-submit would come back still "submitting" (a spinner on a
  // disabled button). The cleanup runs when the page is set aside. It must never clear the fields:
  // React's development Strict Mode also runs it once right after the page becomes interactive, so
  // clearing them here wiped whatever was typed in that moment (it failed the e2e test in CI).
  useEffect(
    () => () => {
      setSubmitting(false);
      setError(null);
    },
    [],
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const result = await changePassword({ currentPassword, newPassword, confirm });

    if (!result.ok) {
      setSubmitting(false);
      setError(errorMessage(result));
      return;
    }
    // A full page load, not a client navigation: someone on a temporary password was sent here from
    // /today, and the browser remembers that answer, so a client navigation would land back here.
    // The spinner stays on until Today replaces this page; `replace`, so Back doesn't return here.
    window.location.replace("/today");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-2">
        <Label htmlFor="current-password">Current password</Label>
        <PasswordInput
          id="current-password"
          required
          autoFocus
          className="h-9"
          autoComplete="current-password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="new-password">New password</Label>
        <PasswordInput
          id="new-password"
          required
          minLength={10}
          className="h-9"
          autoComplete="new-password"
          aria-describedby="new-password-hint"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
        <p id="new-password-hint" className="text-xs text-muted-foreground">
          At least 10 characters.
        </p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="confirm-password">Confirm new password</Label>
        <PasswordInput
          id="confirm-password"
          required
          className="h-9"
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />
      </div>
      {error && (
        <p role="alert" className="border-l-2 border-destructive py-1 pl-3 text-sm text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" size="lg" className="mt-1 w-full" loading={submitting}>
        Change password
      </Button>
    </form>
  );
}
