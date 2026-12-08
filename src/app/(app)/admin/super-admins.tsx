"use client";

import { KeyRoundIcon, ShieldMinusIcon } from "lucide-react";
import { useId, useState } from "react";
import { toast } from "sonner";
import { ConfirmAction } from "@/components/confirm-action";
import { InkTag } from "@/components/ink-tag";
import { PasswordInput } from "@/components/password-input";
import { FormError } from "@/components/register/form-error";
import { RowMenu } from "@/components/register/row-menu";
import { FormClose } from "@/components/register/ruled-section";
import { Button } from "@/components/ui/button";
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { generateTempPassword } from "@/lib/password";
import { useAction } from "@/lib/use-action";
import { grantSuperAdminAction, resetPasswordAction, revokeSuperAdminAction } from "@/server/actions/users";

type SuperAdminRow = {
  userId: string;
  name: string;
  email: string;
  banned: boolean | null;
  mustChangePassword: boolean;
};

/**
 * The organisation's Super Admins on `/admin` (user's call, 2026-12-08), one ruled line each. Every
 * row but the viewer's own has **Reset password** (so one Super Admin can let a locked-out one back
 * in) and **Remove Super Admin**, behind a confirmation: nobody removes their own access, and the
 * server also refuses to remove the last active Super Admin.
 */
export function SuperAdminsRoster({ superAdmins, viewerId }: { superAdmins: SuperAdminRow[]; viewerId: string }) {
  return (
    <ul className="flex flex-col pt-2">
      {superAdmins.map((admin) => (
        <SuperAdminLine key={admin.userId} admin={admin} isSelf={admin.userId === viewerId} />
      ))}
    </ul>
  );
}

function SuperAdminLine({ admin, isSelf }: { admin: SuperAdminRow; isSelf: boolean }) {
  const { run, submitting, error } = useAction();
  const passwordId = useId();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  // Shown once after a reset, so it can be passed on (the app sends no email).
  const [shownPassword, setShownPassword] = useState<string | null>(null);

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => resetPasswordAction({ userId: admin.userId, newPassword }), { success: "Password reset" });
    if (!result.ok) return;
    setShownPassword(newPassword);
    setNewPassword("");
    setResetOpen(false);
  }

  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-b py-2.5 text-sm md:grid-cols-[minmax(9rem,1fr)_minmax(0,1.5fr)_minmax(0,1fr)_auto]">
      <span className="flex items-center gap-2 font-semibold">
        {admin.name}
        {isSelf && <InkTag>You</InkTag>}
      </span>
      <span className="col-start-1 row-start-2 truncate text-muted-foreground md:col-start-auto md:row-start-auto">{admin.email}</span>
      <span className="col-start-1 flex flex-wrap gap-1.5 md:col-start-auto">
        {admin.banned ? <InkTag tone="red">Deactivated</InkTag> : <span className="leading-[1.375rem] text-muted-foreground">Active</span>}
        {admin.mustChangePassword && <InkTag>Password change pending</InkTag>}
      </span>
      <span className="col-start-2 row-span-3 row-start-1 self-start md:col-start-auto md:row-span-1 md:row-start-auto md:self-center">
        {isSelf ? (
          // Keeps the column width so the rows line up; there is nothing the viewer can do to their own row.
          <span aria-hidden="true" className="inline-block size-8" />
        ) : (
          <RowMenu label={`Actions for ${admin.name}`} busy={submitting}>
            <DropdownMenuItem
              onClick={() => {
                setResetOpen(true);
                setShownPassword(null);
              }}
            >
              <KeyRoundIcon aria-hidden="true" />
              Reset password
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onClick={() => setConfirmOpen(true)}>
              <ShieldMinusIcon aria-hidden="true" />
              Remove Super Admin
            </DropdownMenuItem>
          </RowMenu>
        )}
      </span>

      {resetOpen && (
        <form onSubmit={handleResetPassword} className="col-span-full flex flex-col gap-2 border-t border-dashed pt-3">
          <Label htmlFor={passwordId}>New temporary password</Label>
          <div className="flex flex-wrap gap-2">
            <PasswordInput
              id={passwordId}
              required
              autoFocus
              minLength={10}
              autoComplete="new-password"
              className="w-64"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <Button type="button" variant="outline" onClick={() => setNewPassword(generateTempPassword())}>
              Generate
            </Button>
            <Button type="submit" loading={submitting}>
              Set password
            </Button>
            <Button type="button" variant="ghost" disabled={submitting} onClick={() => setResetOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}
      {shownPassword && (
        <p className="col-span-full text-sm">
          New password, shown only once:{" "}
          <output aria-label={`New password for ${admin.name}`} className="font-mono font-semibold select-all">
            {shownPassword}
          </output>
        </p>
      )}

      <FormError error={error} className="col-span-full" />

      <ConfirmAction
        open={confirmOpen}
        onOpenChange={(open) => !open && setConfirmOpen(false)}
        title={`Remove ${admin.name} as Super Admin?`}
        description={`${admin.name} keeps their account and any workspace and project roles, but can no longer manage the organisation.`}
        confirmLabel="Remove Super Admin"
        onConfirm={() => run(() => revokeSuperAdminAction({ userId: admin.userId }), { success: `${admin.name} is no longer a Super Admin` })}
      />
    </li>
  );
}

/**
 * Adds a Super Admin (user's call, 2026-12-08): an existing account, matched by email, is promoted and
 * keeps its password; a new email gets a new account with a temporary password. Same shape as the
 * workspace-admin form above it.
 */
export function SuperAdminForm() {
  const { run, submitting, error } = useAction();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tempPassword, setTempPassword] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // No `success` here: the toast's wording depends on whether the account was new or promoted.
    const result = await run(() => grantSuperAdminAction({ name, email, tempPassword }));
    if (!result.ok) return;
    toast.success(result.data.created ? "Super Admin added" : `${result.data.name} is now a Super Admin`);
    setName("");
    setEmail("");
    setTempPassword("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col pt-5">
      <div className="grid gap-x-6 gap-y-5 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.35fr)]">
        <div className="grid content-start gap-2">
          <Label htmlFor="superadmin-name">Name</Label>
          <Input id="superadmin-name" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="grid content-start gap-2">
          <Label htmlFor="superadmin-email">Email</Label>
          <Input id="superadmin-email" required type="email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="grid content-start gap-2">
          <Label htmlFor="superadmin-password">Temporary password</Label>
          <div className="flex gap-2">
            <PasswordInput
              id="superadmin-password"
              required
              minLength={10}
              autoComplete="new-password"
              aria-describedby="superadmin-password-hint"
              value={tempPassword}
              onChange={(e) => setTempPassword(e.target.value)}
            />
            <Button type="button" variant="outline" onClick={() => setTempPassword(generateTempPassword())}>
              Generate
            </Button>
          </div>
          <p id="superadmin-password-hint" className="text-xs text-muted-foreground">
            At least 10 characters; they must change it when they first log in. If the email already has an
            account, it is made Super Admin and its password is left unchanged.
          </p>
        </div>
      </div>
      <FormClose>
        <FormError error={error} className="mr-auto" />
        <Button type="submit" size="lg" loading={submitting} className="px-4 font-semibold">
          Make Super Admin
        </Button>
      </FormClose>
    </form>
  );
}
