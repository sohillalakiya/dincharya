"use client";

import { useId, useState } from "react";
import { ConfirmAction } from "@/components/confirm-action";
import { PasswordInput } from "@/components/password-input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

function ErrorAlert({ error }: { error: string | null }) {
  if (!error) return null;
  return (
    <p role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive">
      {error}
    </p>
  );
}

/**
 * Lets the Super Admin make someone a workspace admin: an existing account (matched by email) gets
 * the admin role in the chosen workspace, a new email gets a new account with a temporary password.
 * Rendered on `/admin` below the workspace list.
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
    return <p className="text-sm text-muted-foreground">Create a workspace first, then add its admins here.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-2">
        <Label htmlFor="wsadmin-workspace">Workspace</Label>
        <NativeSelect id="wsadmin-workspace" className="w-full" required value={workspaceId} onChange={(e) => setWorkspaceId(e.target.value)}>
          {workspaces.map((ws) => (
            <NativeSelectOption key={ws.id} value={ws.id}>
              {ws.name}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="wsadmin-name">Name</Label>
        <Input id="wsadmin-name" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="wsadmin-email">Email</Label>
        <Input id="wsadmin-email" required type="email" autoComplete="off" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div className="grid gap-2">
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
      <ErrorAlert error={error} />
      <Button type="submit" loading={submitting} className="self-start">
        Make workspace admin
      </Button>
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
 * or reset the password of any of them. Rendered on `/admin`, once per workspace.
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
  return (
    <section className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold">{workspaceName}</h3>
      {admins.length === 0 ? (
        <p className="rounded-lg border border-dashed px-3 py-2.5 text-sm text-muted-foreground">No admins yet.</p>
      ) : (
        <ul className="flex flex-col divide-y rounded-lg border">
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

  return (
    <li className="flex flex-col gap-3 p-3 text-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-medium">{admin.name}</p>
          <p className="truncate text-muted-foreground">{admin.email}</p>
        </div>
        <div className="flex flex-wrap gap-1">
          {admin.banned ? <Badge variant="destructive">Deactivated</Badge> : <Badge variant="secondary">Active</Badge>}
          {admin.mustChangePassword && <Badge variant="outline">Password change pending</Badge>}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={submitting}
          aria-expanded={resetOpen}
          onClick={() => {
            setResetOpen((open) => !open);
            setShownPassword(null);
          }}
        >
          Reset password
        </Button>
        <ConfirmAction
          label="Demote to member"
          title={`Demote ${admin.name} to member?`}
          description={`${admin.name} stays in ${workspaceName} as a member but can no longer manage it.`}
          variant="outline"
          disabled={submitting}
          onConfirm={() =>
            run(() => setWorkspaceRoleAction({ workspaceId, userId: admin.userId, role: "member" }), { success: "Demoted to member" })
          }
        />
        {admin.banned ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            loading={submitting}
            onClick={() => run(() => reactivateUserAction({ userId: admin.userId }), { success: "Account reactivated" })}
          >
            Reactivate
          </Button>
        ) : (
          <ConfirmAction
            label="Deactivate"
            title={`Deactivate ${admin.name}?`}
            description={`${admin.name} can't log in until the account is reactivated.`}
            disabled={submitting}
            onConfirm={() => run(() => deactivateUserAction({ userId: admin.userId }), { success: "Account deactivated" })}
          />
        )}
        <ConfirmAction
          label="Remove from workspace"
          title={`Remove ${admin.name} from ${workspaceName}?`}
          description={`${admin.name} loses access to ${workspaceName}. Their account and other workspaces are unaffected.`}
          confirmLabel="Remove"
          disabled={submitting}
          onConfirm={() =>
            run(() => removeFromWorkspaceAction({ workspaceId, userId: admin.userId }), { success: "Removed from workspace" })
          }
        />
      </div>

      {resetOpen && (
        <form onSubmit={handleResetPassword} className="flex flex-col gap-2 rounded-lg bg-muted/50 p-3">
          <Label htmlFor={passwordId}>New temporary password</Label>
          <div className="flex flex-wrap gap-2">
            <PasswordInput
              id={passwordId}
              required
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
        <p className="text-sm">
          New password, shown only once:{" "}
          <output aria-label={`New password for ${admin.name}`} className="font-mono font-semibold select-all">
            {shownPassword}
          </output>
        </p>
      )}

      <ErrorAlert error={error} />
    </li>
  );
}
