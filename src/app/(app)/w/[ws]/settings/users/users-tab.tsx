"use client";

import { CopyIcon, KeyRoundIcon } from "lucide-react";
import { useId, useState } from "react";
import { toast } from "sonner";
import { ConfirmAction } from "@/components/confirm-action";
import { PasswordInput } from "@/components/password-input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { generateTempPassword } from "@/lib/password";
import { useAction } from "@/lib/use-action";
import {
  addExistingUserAction,
  createUserAction,
  deactivateUserAction,
  reactivateUserAction,
  removeFromWorkspaceAction,
  resetPasswordAction,
} from "@/server/actions/users";
import type { WorkspaceMemberRow } from "@/server/queries/workspace-members";
import { FormError } from "../form-error";
import { RULED_HEAD, RULED_TABLE } from "../ruled";

const LINKED_MESSAGE = "Existing account linked; password unchanged.";

/** A password shown once, with a copy button: the MVP sends no email, so the admin passes it on. */
function OneTimePassword({ label, password }: { label: string; password: string }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(password);
      toast.success("Password copied");
    } catch {
      toast.error("Could not copy; select the password and copy it instead.");
    }
  }

  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border bg-muted/50 px-3 py-2">
      <output aria-label={label} className="min-w-0 font-mono text-sm font-semibold break-all select-all">
        {password}
      </output>
      <Button type="button" variant="ghost" size="icon-sm" aria-label="Copy" onClick={copy}>
        <CopyIcon />
      </Button>
    </div>
  );
}

/**
 * Creates a user in this workspace with a temporary password, shown once after creation since the
 * MVP sends no email. An email that already has an account is linked instead, with no password shown.
 */
export function CreateUserForm({ workspaceId }: { workspaceId: string }) {
  const id = useId();
  const { run, submitting, error } = useAction();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tempPassword, setTempPassword] = useState("");
  const [outcome, setOutcome] = useState<{ password: string } | { linked: true } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setOutcome(null);
    const result = await run(() => createUserAction({ workspaceId, name, email, tempPassword }));
    if (!result.ok) return;
    // The toast depends on what happened, so it is shown here rather than through `run`'s `success`.
    toast.success(result.data.created ? "User created" : "Existing account linked");
    setOutcome(result.data.created ? { password: tempPassword } : { linked: true });
    setName("");
    setEmail("");
    setTempPassword("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-2">
        <Label htmlFor={`${id}-name`}>Name</Label>
        <Input
          id={`${id}-name`}
          required
          maxLength={100}
          autoComplete="off"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-email`}>Email</Label>
        <Input
          id={`${id}-email`}
          required
          type="email"
          autoComplete="off"
          placeholder="name@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-password`}>Password</Label>
        <div className="flex gap-2">
          {/* new-password keeps the browser from filling in the admin's own saved password. */}
          <PasswordInput
            id={`${id}-password`}
            required
            minLength={10}
            maxLength={128}
            autoComplete="new-password"
            aria-describedby={`${id}-password-hint`}
            value={tempPassword}
            onChange={(e) => setTempPassword(e.target.value)}
          />
          <Button type="button" variant="outline" onClick={() => setTempPassword(generateTempPassword())}>
            Generate
          </Button>
        </div>
        <p id={`${id}-password-hint`} className="text-xs text-muted-foreground">
          Temporary: the user must change it when they first log in.
        </p>
      </div>
      <FormError error={error} />
      <Button type="submit" loading={submitting} className="self-start">
        Create user
      </Button>
      {outcome && "password" in outcome && (
        <div className="grid gap-2">
          <p className="text-sm text-muted-foreground">Share this password with the user; it is shown only once.</p>
          <OneTimePassword label="Temporary password" password={outcome.password} />
        </div>
      )}
      {outcome && "linked" in outcome && (
        <p role="status" className="text-sm text-muted-foreground">
          {LINKED_MESSAGE}
        </p>
      )}
    </form>
  );
}

/** Links an existing account to this workspace by email, or restores a removed membership. */
export function AddExistingUserForm({ workspaceId }: { workspaceId: string }) {
  const id = useId();
  const { run, submitting, error } = useAction();
  const [email, setEmail] = useState("");
  const [linked, setLinked] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLinked(false);
    const result = await run(() => addExistingUserAction({ workspaceId, email }), { success: "User added" });
    if (!result.ok) return;
    setLinked(true);
    setEmail("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-2">
        <Label htmlFor={`${id}-email`}>Email</Label>
        <Input
          id={`${id}-email`}
          required
          type="email"
          autoComplete="off"
          placeholder="name@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <FormError error={error} />
      <Button type="submit" variant="outline" loading={submitting} className="self-start">
        Add existing user
      </Button>
      {linked && (
        <p role="status" className="text-sm text-muted-foreground">
          {LINKED_MESSAGE}
        </p>
      )}
    </form>
  );
}

/** The workspace's active members. Each row shows only the buttons its `canManage` / `canRemove` flags allow. */
export function MembersTable({ workspaceId, members }: { workspaceId: string; members: WorkspaceMemberRow[] }) {
  return (
    <Table className={RULED_TABLE}>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className={RULED_HEAD}>Name</TableHead>
          <TableHead className={RULED_HEAD}>Email</TableHead>
          <TableHead className={RULED_HEAD}>Role</TableHead>
          <TableHead className={RULED_HEAD}>Projects</TableHead>
          <TableHead className={RULED_HEAD}>Status</TableHead>
          <TableHead className={`${RULED_HEAD} text-right`}>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((member) => (
          <MemberRow key={member.userId} workspaceId={workspaceId} member={member} />
        ))}
      </TableBody>
    </Table>
  );
}

function MemberRow({ workspaceId, member }: { workspaceId: string; member: WorkspaceMemberRow }) {
  const { run, submitting, error } = useAction();
  const deactivated = member.status === "deactivated";

  return (
    <TableRow className="align-top">
      <TableCell className="font-medium">{member.name}</TableCell>
      <TableCell className="text-muted-foreground">{member.email}</TableCell>
      <TableCell>
        <Badge variant={member.role === "admin" ? "secondary" : "outline"}>{member.role === "admin" ? "Admin" : "Member"}</Badge>
      </TableCell>
      <TableCell className="whitespace-normal">
        {member.projects.length === 0 ? (
          <span className="text-muted-foreground">None</span>
        ) : (
          <ul className="flex min-w-40 flex-col gap-0.5">
            {member.projects.map((p) => (
              <li key={p.key} className={p.archived ? "text-muted-foreground" : undefined}>
                {p.name} <span className="font-mono text-xs text-muted-foreground">({p.key})</span>
                {p.role === "lead" && " · lead"}
                {p.archived && " (archived)"}
              </li>
            ))}
          </ul>
        )}
      </TableCell>
      <TableCell>
        <div className="flex flex-col items-start gap-1">
          {deactivated ? <Badge variant="destructive">Deactivated</Badge> : <Badge variant="secondary">Active</Badge>}
          {member.mustChangePassword && <span className="text-xs text-muted-foreground">Password change pending</span>}
        </div>
      </TableCell>
      <TableCell>
        <div className="flex flex-col items-end gap-2">
          <div className="flex justify-end gap-1.5">
            {member.canManage && (
              <>
                <ResetPasswordDialog member={member} />
                {deactivated ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    loading={submitting}
                    onClick={() => run(() => reactivateUserAction({ userId: member.userId }), { success: `${member.name} reactivated` })}
                  >
                    Reactivate
                  </Button>
                ) : (
                  <ConfirmAction
                    label="Deactivate"
                    variant="outline"
                    disabled={submitting}
                    title={`Deactivate ${member.name}?`}
                    description="They are logged out and cannot log in to any workspace until reactivated. Their memberships and work stay as they are."
                    onConfirm={() => run(() => deactivateUserAction({ userId: member.userId }), { success: `${member.name} deactivated` })}
                  />
                )}
              </>
            )}
            {member.canRemove && (
              <ConfirmAction
                label="Remove from workspace"
                variant="outline"
                disabled={submitting}
                title={`Remove ${member.name} from this workspace?`}
                description={
                  member.projects.length === 0
                    ? "They are in no projects here. Their account stays, and you can add them back later."
                    : `They will leave: ${member.projects.map((p) => `${p.name} (${p.key})`).join(", ")}. Their account stays, and you can add them back later.`
                }
                onConfirm={() =>
                  run(() => removeFromWorkspaceAction({ workspaceId, userId: member.userId }), {
                    success: `${member.name} removed from the workspace`,
                  })
                }
              />
            )}
          </div>
          <FormError error={error} className="max-w-xs whitespace-normal" />
        </div>
      </TableCell>
    </TableRow>
  );
}

/**
 * Sets a new temporary password in a dialog. After saving, the dialog shows the password once (the
 * user is logged out and must change it at their next login), until the admin closes it.
 */
function ResetPasswordDialog({ member }: { member: WorkspaceMemberRow }) {
  const id = useId();
  const { run, submitting, error, clearError } = useAction();
  const [open, setOpen] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [shownPassword, setShownPassword] = useState<string | null>(null);

  function handleOpenChange(next: boolean) {
    if (submitting) return;
    setOpen(next);
    if (!next) {
      setNewPassword("");
      setShownPassword(null);
      clearError();
    }
  }

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    const password = newPassword;
    const result = await run(() => resetPasswordAction({ userId: member.userId, newPassword: password }), {
      success: "Password reset",
    });
    if (!result.ok) return;
    setShownPassword(password);
    setNewPassword("");
  }

  return (
    <>
      <Button type="button" size="sm" variant="outline" onClick={() => setOpen(true)}>
        <KeyRoundIcon aria-hidden="true" />
        Reset password
      </Button>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset password for {member.name}</DialogTitle>
            <DialogDescription>
              {shownPassword
                ? "Share this password with them; it is shown only once."
                : "They are logged out and must choose a new password the next time they log in."}
            </DialogDescription>
          </DialogHeader>
          {shownPassword ? (
            <>
              <OneTimePassword label={`New password for ${member.name}`} password={shownPassword} />
              <DialogFooter>
                <Button type="button" onClick={() => handleOpenChange(false)}>
                  Done
                </Button>
              </DialogFooter>
            </>
          ) : (
            <form onSubmit={handleReset} className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor={`${id}-password`}>New password</Label>
                <div className="flex gap-2">
                  <PasswordInput
                    id={`${id}-password`}
                    required
                    autoFocus
                    minLength={10}
                    maxLength={128}
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <Button type="button" variant="outline" onClick={() => setNewPassword(generateTempPassword())}>
                    Generate
                  </Button>
                </div>
              </div>
              <FormError error={error} />
              <DialogFooter>
                <Button type="button" variant="outline" disabled={submitting} onClick={() => handleOpenChange(false)}>
                  Cancel
                </Button>
                <Button type="submit" loading={submitting}>
                  Set password
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
