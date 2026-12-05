"use client";

import { KeyRoundIcon, ShieldMinusIcon, UserCheckIcon, UserMinusIcon, UserXIcon } from "lucide-react";
import { useId, useState } from "react";
import { FormError } from "@/components/register/form-error";
import { RowMenu } from "@/components/register/row-menu";
import { ConfirmAction } from "@/components/confirm-action";
import { FormClose } from "@/components/register/ruled-section";
import { InkTag } from "@/components/ink-tag";
import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { generateTempPassword } from "@/lib/password";
import { useAction } from "@/lib/use-action";
import {
  createWsAdminAction,
  deactivateUserAction,
  reactivateUserAction,
  removeFromWorkspaceAction,
  resetPasswordAction,
  setWorkspaceRoleAction,
} from "@/server/actions/users";

/**
 * Lets the Super Admin make someone a workspace admin: an existing account (matched by email) gets
 * the admin role in the chosen workspace, a new email gets a new account with a temporary password.
 * Rendered on `/admin` below the admins, as a ruled form whose fields read across on a wide screen.
 */
export function WorkspaceAdminsForm({ workspaces }: { workspaces: { id: string; name: string }[] }) {
  const { run, submitting, error } = useAction();
  const [workspaceId, setWorkspaceId] = useState(workspaces[0]?.id ?? "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tempPassword, setTempPassword] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => createWsAdminAction({ workspaceId, name, email, tempPassword }), {
      success: "Workspace admin added",
    });
    if (!result.ok) return;
    setName("");
    setEmail("");
    setTempPassword("");
  }

  if (workspaces.length === 0) {
    return <p className="border-b border-dashed py-4 text-sm text-muted-foreground">Create a workspace first, then add its admins here.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col pt-5">
      <div className="grid gap-x-6 gap-y-5 md:grid-cols-2 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.35fr)]">
        <div className="grid content-start gap-2">
          <Label htmlFor="wsadmin-workspace">Workspace</Label>
          <NativeSelect id="wsadmin-workspace" className="w-full" required value={workspaceId} onChange={(e) => setWorkspaceId(e.target.value)}>
            {workspaces.map((ws) => (
              <NativeSelectOption key={ws.id} value={ws.id}>
                {ws.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <div className="grid content-start gap-2">
          <Label htmlFor="wsadmin-name">Name</Label>
          <Input id="wsadmin-name" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="grid content-start gap-2">
          <Label htmlFor="wsadmin-email">Email</Label>
          <Input id="wsadmin-email" required type="email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="grid content-start gap-2">
          <Label htmlFor="wsadmin-password">Temporary password</Label>
          <div className="flex gap-2">
            <PasswordInput
              id="wsadmin-password"
              required
              minLength={10}
              autoComplete="new-password"
              aria-describedby="wsadmin-password-hint"
              value={tempPassword}
              onChange={(e) => setTempPassword(e.target.value)}
            />
            <Button type="button" variant="outline" onClick={() => setTempPassword(generateTempPassword())}>
              Generate
            </Button>
          </div>
          <p id="wsadmin-password-hint" className="text-xs text-muted-foreground">
            At least 10 characters; they must change it when they first log in. If the email already has an
            account, it is made admin and its password is left unchanged.
          </p>
        </div>
      </div>
      <FormClose>
        <FormError error={error} className="mr-auto" />
        <Button type="submit" size="lg" loading={submitting} className="px-4 font-semibold">
          Make workspace admin
        </Button>
      </FormClose>
    </form>
  );
}

type WsAdminRow = {
  userId: string;
  name: string;
  email: string;
  banned: boolean | null;
  mustChangePassword: boolean;
};

/**
 * The roster of a workspace's admins, so the Super Admin can demote, remove, deactivate/reactivate,
 * or reset the password of any of them. Rendered on `/admin`, once per workspace: the workspace's name
 * runs into a hairline (as Today groups projects by workspace), then one ruled line per admin.
 */
export function WorkspaceAdminsRoster({
  workspaceId,
  workspaceName,
  admins,
}: {
  workspaceId: string;
  workspaceName: string;
  admins: WsAdminRow[];
}) {
  const headingId = useId();
  return (
    <section aria-labelledby={headingId} className="flex flex-col">
      <div className="flex items-center gap-3 pb-1">
        <h3 id={headingId} className="text-[0.9375rem] font-semibold text-muted-foreground">
          {workspaceName}
        </h3>
        <span aria-hidden="true" className="h-px min-w-8 flex-1 bg-border" />
      </div>
      {admins.length === 0 ? (
        <p className="border-b border-dashed py-3 text-sm text-muted-foreground">No admins yet.</p>
      ) : (
        <ul className="flex flex-col">
          {admins.map((admin) => (
            <AdminRow key={admin.userId} workspaceId={workspaceId} workspaceName={workspaceName} admin={admin} />
          ))}
        </ul>
      )}
    </section>
  );
}

function AdminRow({ workspaceId, workspaceName, admin }: { workspaceId: string; workspaceName: string; admin: WsAdminRow }) {
  const { run, submitting, error } = useAction();
  const passwordId = useId();
  const [resetOpen, setResetOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [dialog, setDialog] = useState<"demote" | "deactivate" | "remove" | null>(null);
  // Shown once after a reset, so the Super Admin can pass it on (the MVP sends no email).
  const [shownPassword, setShownPassword] = useState<string | null>(null);

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => resetPasswordAction({ userId: admin.userId, newPassword }), { success: "Password reset" });
    if (!result.ok) return;
    setShownPassword(newPassword);
    setNewPassword("");
    setResetOpen(false);
  }

  const closeDialog = (open: boolean) => !open && setDialog(null);

  return (
    <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 border-b py-2.5 text-sm md:grid-cols-[minmax(9rem,1fr)_minmax(0,1.5fr)_minmax(0,1fr)_auto]">
      <span className="font-semibold">{admin.name}</span>
      <span className="col-start-1 row-start-2 truncate text-muted-foreground md:col-start-auto md:row-start-auto">{admin.email}</span>
      <span className="col-start-1 flex flex-wrap gap-1.5 md:col-start-auto">
        {admin.banned ? <InkTag tone="red">Deactivated</InkTag> : <span className="leading-[1.375rem] text-muted-foreground">Active</span>}
        {admin.mustChangePassword && <InkTag>Password change pending</InkTag>}
      </span>
      <span className="col-start-2 row-span-3 row-start-1 self-start md:col-start-auto md:row-span-1 md:row-start-auto md:self-center">
        <RowMenu label={`Actions for ${admin.name} in ${workspaceName}`} busy={submitting}>
          <DropdownMenuItem
            onClick={() => {
              setResetOpen(true);
              setShownPassword(null);
            }}
          >
            <KeyRoundIcon aria-hidden="true" />
            Reset password
          </DropdownMenuItem>
          {admin.banned ? (
            <DropdownMenuItem onClick={() => run(() => reactivateUserAction({ userId: admin.userId }), { success: "Account reactivated" })}>
              <UserCheckIcon aria-hidden="true" />
              Reactivate
            </DropdownMenuItem>
          ) : null}
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onClick={() => setDialog("demote")}>
            <ShieldMinusIcon aria-hidden="true" />
            Demote to member
          </DropdownMenuItem>
          {!admin.banned && (
            <DropdownMenuItem variant="destructive" onClick={() => setDialog("deactivate")}>
              <UserXIcon aria-hidden="true" />
              Deactivate
            </DropdownMenuItem>
          )}
          <DropdownMenuItem variant="destructive" onClick={() => setDialog("remove")}>
            <UserMinusIcon aria-hidden="true" />
            Remove from workspace
          </DropdownMenuItem>
        </RowMenu>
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
        open={dialog === "demote"}
        onOpenChange={closeDialog}
        title={`Demote ${admin.name} to member?`}
        description={`${admin.name} stays in ${workspaceName} as a member but can no longer manage it.`}
        confirmLabel="Demote to member"
        onConfirm={() => run(() => setWorkspaceRoleAction({ workspaceId, userId: admin.userId, role: "member" }), { success: "Demoted to member" })}
      />
      <ConfirmAction
        open={dialog === "deactivate"}
        onOpenChange={closeDialog}
        title={`Deactivate ${admin.name}?`}
        description={`${admin.name} can't log in until the account is reactivated.`}
        confirmLabel="Deactivate"
        onConfirm={() => run(() => deactivateUserAction({ userId: admin.userId }), { success: "Account deactivated" })}
      />
      <ConfirmAction
        open={dialog === "remove"}
        onOpenChange={closeDialog}
        title={`Remove ${admin.name} from ${workspaceName}?`}
        description={`${admin.name} loses access to ${workspaceName}. Their account and other workspaces are unaffected.`}
        confirmLabel="Remove"
        onConfirm={() => run(() => removeFromWorkspaceAction({ workspaceId, userId: admin.userId }), { success: "Removed from workspace" })}
      />
    </li>
  );
}
