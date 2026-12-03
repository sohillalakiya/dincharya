"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/action-errors";
import {
  createWsAdminAction,
  deactivateUserAction,
  reactivateUserAction,
  resetPasswordAction,
  setWorkspaceRoleAction,
} from "@/server/actions/users";
import type { ActionResult } from "@/server/result";

/**
 * Lets the Super Admin make someone a workspace admin: an existing account (matched by email) gets
 * the admin role in the chosen workspace, a new email gets a new account with a temporary password.
 * Rendered on `/admin` below the workspace list.
 */
export function WorkspaceAdminsForm({ workspaces }: { workspaces: { id: string; name: string }[] }) {
  const router = useRouter();
  const [workspaceId, setWorkspaceId] = useState(workspaces[0]?.id ?? "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tempPassword, setTempPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const result = await createWsAdminAction({ workspaceId, name, email, tempPassword });

    setSubmitting(false);
    if (!result.ok) {
      setError(errorMessage(result));
      return;
    }
    setName("");
    setEmail("");
    setTempPassword("");
    router.refresh();
  }

  if (workspaces.length === 0) return null;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm">
        Workspace
        <select
          required
          value={workspaceId}
          onChange={(e) => setWorkspaceId(e.target.value)}
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm"
        >
          {workspaces.map((ws) => (
            <option key={ws.id} value={ws.id}>
              {ws.name}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Name
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Email
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Temporary password
        <input
          required
          value={tempPassword}
          onChange={(e) => setTempPassword(e.target.value)}
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm"
        />
      </label>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" disabled={submitting} className="self-start">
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
 * The roster of a workspace's admins, so the Super Admin can demote, deactivate/reactivate, or
 * reset the password of any of them. Rendered on `/admin`, once per workspace with at least one.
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
  if (admins.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold">{workspaceName}</h3>
      <ul className="flex flex-col gap-2">
        {admins.map((admin) => (
          <AdminRow key={admin.userId} workspaceId={workspaceId} admin={admin} />
        ))}
      </ul>
    </div>
  );
}

function AdminRow({ workspaceId, admin }: { workspaceId: string; admin: WsAdminRow }) {
  const router = useRouter();
  const [newPassword, setNewPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(action: () => Promise<ActionResult<unknown>>): Promise<boolean> {
    setSubmitting(true);
    setError(null);
    const result = await action();
    setSubmitting(false);
    if (!result.ok) {
      setError(errorMessage(result));
      return false;
    }
    router.refresh();
    return true;
  }

  async function handleResetPassword(e: React.FormEvent) {
    e.preventDefault();
    const succeeded = await run(() => resetPasswordAction({ userId: admin.userId, newPassword }));
    if (succeeded) setNewPassword("");
  }

  return (
    <li className="flex flex-col gap-2 rounded-lg border border-border p-3 text-sm">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="font-medium">{admin.name}</p>
          <p className="text-muted-foreground">{admin.email}</p>
        </div>
        <div className="flex flex-col items-end gap-0.5 text-xs text-muted-foreground">
          {admin.banned && <span className="text-destructive">Deactivated</span>}
          {admin.mustChangePassword && <span>Password change pending</span>}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={submitting}
          onClick={() => run(() => setWorkspaceRoleAction({ workspaceId, userId: admin.userId, role: "member" }))}
        >
          Demote to member
        </Button>
        {admin.banned ? (
          <Button
            type="button"
            variant="outline"
            disabled={submitting}
            onClick={() => run(() => reactivateUserAction({ userId: admin.userId }))}
          >
            Reactivate
          </Button>
        ) : (
          <Button
            type="button"
            variant="destructive"
            disabled={submitting}
            onClick={() => run(() => deactivateUserAction({ userId: admin.userId }))}
          >
            Deactivate
          </Button>
        )}
      </div>

      <form onSubmit={handleResetPassword} className="flex flex-wrap items-center gap-2">
        <input
          required
          placeholder="New temporary password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm"
        />
        <Button type="submit" variant="outline" disabled={submitting}>
          Reset password
        </Button>
      </form>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </li>
  );
}
