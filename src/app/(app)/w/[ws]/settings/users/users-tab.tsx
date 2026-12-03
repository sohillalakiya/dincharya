"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/action-errors";
import { generateTempPassword } from "@/lib/password";
import {
  addExistingUserAction,
  createUserAction,
  deactivateUserAction,
  reactivateUserAction,
  removeFromWorkspaceAction,
  resetPasswordAction,
} from "@/server/actions/users";
import type { WorkspaceMemberRow } from "@/server/queries/workspace-members";
import type { ActionResult } from "@/server/result";

const INPUT_CLASS = "rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm";
const LINKED_MESSAGE = "Existing account linked; password unchanged.";

/** Runs an action with a submitting flag; refreshes the page on success, keeps the error message on failure. */
function useActionRunner() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run<T>(action: () => Promise<ActionResult<T>>): Promise<ActionResult<T>> {
    setSubmitting(true);
    setError(null);
    const result = await action();
    setSubmitting(false);
    if (result.ok) router.refresh();
    else setError(errorMessage(result));
    return result;
  }

  return { run, submitting, error };
}

function ErrorAlert({ error }: { error: string | null }) {
  if (!error) return null;
  return (
    <p role="alert" className="text-sm text-destructive">
      {error}
    </p>
  );
}

/**
 * Creates a user in this workspace with a temporary password, shown once after creation since the
 * MVP sends no email. An email that already has an account is linked instead, with no password shown.
 */
export function CreateUserForm({ workspaceId }: { workspaceId: string }) {
  const { run, submitting, error } = useActionRunner();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tempPassword, setTempPassword] = useState("");
  const [outcome, setOutcome] = useState<{ password: string } | { linked: true } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setOutcome(null);
    const result = await run(() => createUserAction({ workspaceId, name, email, tempPassword }));
    if (!result.ok) return;
    setOutcome(result.data.created ? { password: tempPassword } : { linked: true });
    setName("");
    setEmail("");
    setTempPassword("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm">
        Name
        <input required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} className={INPUT_CLASS} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Email
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={INPUT_CLASS} />
      </label>
      <div className="flex items-end gap-2">
        <label className="flex flex-1 flex-col gap-1 text-sm">
          Password
          <input
            required
            minLength={10}
            maxLength={128}
            value={tempPassword}
            onChange={(e) => setTempPassword(e.target.value)}
            className={INPUT_CLASS}
          />
        </label>
        <Button type="button" variant="outline" onClick={() => setTempPassword(generateTempPassword())}>
          Generate
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">Temporary: the user must change it when they first log in.</p>
      <ErrorAlert error={error} />
      <Button type="submit" disabled={submitting} className="self-start">
        Create user
      </Button>
      {outcome && "password" in outcome && (
        <p className="text-sm">
          Share this password with the user; it is shown only once:{" "}
          <output aria-label="Temporary password" className="font-mono font-semibold">
            {outcome.password}
          </output>
        </p>
      )}
      {outcome && "linked" in outcome && (
        <p role="status" className="text-sm">
          {LINKED_MESSAGE}
        </p>
      )}
    </form>
  );
}

/** Links an existing account to this workspace by email, or restores a removed membership. */
export function AddExistingUserForm({ workspaceId }: { workspaceId: string }) {
  const { run, submitting, error } = useActionRunner();
  const [email, setEmail] = useState("");
  const [linked, setLinked] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLinked(false);
    const result = await run(() => addExistingUserAction({ workspaceId, email }));
    if (!result.ok) return;
    setLinked(true);
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm">
        Email
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={INPUT_CLASS} />
      </label>
      <ErrorAlert error={error} />
      <Button type="submit" variant="outline" disabled={submitting} className="self-start">
        Add existing user
      </Button>
      {linked && (
        <p role="status" className="text-sm">
          {LINKED_MESSAGE}
        </p>
      )}
    </form>
  );
}

/** The workspace's active members. Each row shows only the buttons its `canManage` / `canRemove` flags allow. */
export function MembersTable({ workspaceId, members }: { workspaceId: string; members: WorkspaceMemberRow[] }) {
  return (
    <table className="w-full text-left text-sm">
      <thead className="border-b text-xs text-muted-foreground">
        <tr>
          <th className="py-2 pr-3 font-medium">Name</th>
          <th className="py-2 pr-3 font-medium">Email</th>
          <th className="py-2 pr-3 font-medium">Role</th>
          <th className="py-2 pr-3 font-medium">Projects</th>
          <th className="py-2 pr-3 font-medium">Status</th>
          <th className="py-2 font-medium">Actions</th>
        </tr>
      </thead>
      <tbody>
        {members.map((member) => (
          <MemberRow key={member.userId} workspaceId={workspaceId} member={member} />
        ))}
      </tbody>
    </table>
  );
}

function MemberRow({ workspaceId, member }: { workspaceId: string; member: WorkspaceMemberRow }) {
  const { run, submitting, error } = useActionRunner();
  const [resetOpen, setResetOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [shownPassword, setShownPassword] = useState<string | null>(null);
  const [confirmingRemove, setConfirmingRemove] = useState(false);

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    setShownPassword(null);
    const password = newPassword;
    const result = await run(() => resetPasswordAction({ userId: member.userId, newPassword: password }));
    if (!result.ok) return;
    setShownPassword(password);
    setNewPassword("");
    setResetOpen(false);
  }

  return (
    <tr className="border-b align-top">
      <td className="py-2 pr-3 font-medium">{member.name}</td>
      <td className="py-2 pr-3">{member.email}</td>
      <td className="py-2 pr-3">{member.role === "admin" ? "Admin" : "Member"}</td>
      <td className="py-2 pr-3">
        {member.projects.length === 0 && <span className="text-muted-foreground">None</span>}
        <ul>
          {member.projects.map((p) => (
            <li key={p.key}>
              {p.name} ({p.key}){p.role === "lead" && " · lead"}
              {p.archived && <span className="text-muted-foreground"> (archived)</span>}
            </li>
          ))}
        </ul>
      </td>
      <td className="py-2 pr-3">
        {member.status === "deactivated" ? <span className="text-destructive">Deactivated</span> : "Active"}
        {member.mustChangePassword && <p className="text-xs text-muted-foreground">Password change pending</p>}
      </td>
      <td className="py-2">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            {member.canManage && (
              <>
                <Button type="button" variant="outline" disabled={submitting} onClick={() => setResetOpen((o) => !o)}>
                  Reset password
                </Button>
                {member.status === "deactivated" ? (
                  <Button
                    type="button"
                    variant="outline"
                    disabled={submitting}
                    onClick={() => run(() => reactivateUserAction({ userId: member.userId }))}
                  >
                    Reactivate
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="destructive"
                    disabled={submitting}
                    onClick={() => run(() => deactivateUserAction({ userId: member.userId }))}
                  >
                    Deactivate
                  </Button>
                )}
              </>
            )}
            {member.canRemove && !confirmingRemove && (
              <Button type="button" variant="destructive" disabled={submitting} onClick={() => setConfirmingRemove(true)}>
                Remove from workspace
              </Button>
            )}
          </div>

          {resetOpen && (
            <form onSubmit={handleReset} className="flex flex-wrap items-end gap-2">
              <label className="flex flex-col gap-1 text-sm">
                New password
                <input
                  required
                  minLength={10}
                  maxLength={128}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className={INPUT_CLASS}
                />
              </label>
              <Button type="button" variant="outline" onClick={() => setNewPassword(generateTempPassword())}>
                Generate
              </Button>
              <Button type="submit" disabled={submitting}>
                Set password
              </Button>
            </form>
          )}
          {shownPassword && (
            <p className="text-sm">
              New password, shown only once:{" "}
              <output aria-label={`New password for ${member.name}`} className="font-mono font-semibold">
                {shownPassword}
              </output>
            </p>
          )}

          {confirmingRemove && (
            <div className="flex flex-col gap-2 rounded-lg border border-destructive/50 p-2">
              <p>
                Remove {member.name} from this workspace?{" "}
                {member.projects.length === 0
                  ? "They are in no projects here."
                  : `They will leave: ${member.projects.map((p) => `${p.name} (${p.key})`).join(", ")}.`}
              </p>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="destructive"
                  disabled={submitting}
                  onClick={() => run(() => removeFromWorkspaceAction({ workspaceId, userId: member.userId }))}
                >
                  Confirm remove
                </Button>
                <Button type="button" variant="outline" disabled={submitting} onClick={() => setConfirmingRemove(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          )}

          <ErrorAlert error={error} />
        </div>
      </td>
    </tr>
  );
}
