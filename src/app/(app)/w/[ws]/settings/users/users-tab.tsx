"use client";

import { cn } from "@/lib/utils";
import { CopyIcon, KeyRoundIcon, ShieldCheckIcon, ShieldOffIcon, UserCheckIcon, UserMinusIcon, UserXIcon } from "lucide-react";
import { Autocomplete } from "@base-ui/react/autocomplete";
import { useEffect, useId, useRef, useState } from "react";
import { toast } from "sonner";
import { InkTag } from "@/components/ink-tag";
import { PasswordInput } from "@/components/password-input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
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
  searchUsersToAddAction,
  setWorkspaceRoleAction,
} from "@/server/actions/users";
import type { UserSuggestion, WorkspaceMemberRow } from "@/server/queries/workspace-members";
import { FormError } from "@/components/register/form-error";
import { RULED_HEAD, RULED_TABLE } from "@/components/register/ruled";
import { FormClose } from "@/components/register/ruled-section";
import { RowMenu } from "@/components/register/row-menu";
import { ConfirmAction } from "@/components/confirm-action";

const NO_SUGGESTIONS: UserSuggestion[] = [];

type WorkspaceRole = "admin" | "member";

/** The workspace role picker both add forms share: Member unless the admin picks Admin. */
function RoleField({ id, value, onChange }: { id: string; value: WorkspaceRole; onChange: (role: WorkspaceRole) => void }) {
  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={id}>Role</Label>
      <NativeSelect
        id={id}
        className="w-full"
        aria-describedby={`${id}-hint`}
        value={value}
        onChange={(e) => onChange(e.target.value as WorkspaceRole)}
      >
        <NativeSelectOption value="member">Member</NativeSelectOption>
        <NativeSelectOption value="admin">Admin</NativeSelectOption>
      </NativeSelect>
      <p id={`${id}-hint`} className="text-xs text-muted-foreground">
        {value === "admin" ? "Manages this workspace's users, projects and schedule." : "Plans and reports in the projects they join."}
      </p>
    </div>
  );
}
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
    <div className="flex items-center justify-between gap-2 rounded-[0.3rem] border border-dashed py-1.5 pr-1.5 pl-3">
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
 * The fields read across on a wide screen; Create user closes the form at right, and the password it
 * set (or the "linked" note) is printed at left on the same closing line.
 */
export function CreateUserForm({ workspaceId }: { workspaceId: string }) {
  const id = useId();
  const { run, submitting, error } = useAction();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [tempPassword, setTempPassword] = useState("");
  const [role, setRole] = useState<WorkspaceRole>("member");
  const [outcome, setOutcome] = useState<{ password: string } | { linked: true } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setOutcome(null);
    const result = await run(() => createUserAction({ workspaceId, name, email, tempPassword, role }));
    if (!result.ok) return;
    // The toast depends on what happened, so it is shown here rather than through `run`'s `success`.
    toast.success(result.data.created ? "User created" : "Existing account linked");
    setOutcome(result.data.created ? { password: tempPassword } : { linked: true });
    setName("");
    setEmail("");
    setTempPassword("");
    setRole("member");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col pt-5">
      <div className="grid gap-x-6 gap-y-5 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.3fr)_10rem]">
        <div className="grid content-start gap-2">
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
        <div className="grid content-start gap-2">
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
        <div className="grid content-start gap-2 md:col-span-2 lg:col-span-1">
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
        <RoleField id={`${id}-role`} value={role} onChange={setRole} />
      </div>
      <FormClose>
        <div className="mr-auto flex max-w-md min-w-0 flex-1 flex-col gap-2 empty:hidden">
          <FormError error={error} />
          {outcome && "password" in outcome && (
            <>
              <p className="text-sm text-muted-foreground">Share this password with the user; it is shown only once.</p>
              <OneTimePassword label="Temporary password" password={outcome.password} />
            </>
          )}
          {outcome && "linked" in outcome && (
            <p role="status" className="text-sm text-muted-foreground">
              {LINKED_MESSAGE}
            </p>
          )}
        </div>
        <Button type="submit" size="lg" loading={submitting} className="self-end px-4 font-semibold">
          Create user
        </Button>
      </FormClose>
    </form>
  );
}

/**
 * Links an existing account to this workspace by email, or restores a removed membership. A ruled form
 * like the others: the field on paper, Add existing user closing it at right.
 */
export function AddExistingUserForm({ workspaceId }: { workspaceId: string }) {
  const id = useId();
  const { run, submitting, error } = useAction();
  const search = useAction();
  const [email, setEmail] = useState("");
  const [linked, setLinked] = useState(false);
  const [role, setRole] = useState<WorkspaceRole>("member");
  const [suggestions, setSuggestions] = useState<UserSuggestion[]>([]);
  // Only the newest search's answer is shown, whatever order the answers arrive in.
  const latest = useRef(0);

  // Suggestions follow the typing, 200ms after the last key, from the second character on.
  useEffect(() => {
    const q = email.trim();
    const seq = ++latest.current;
    if (q.length < 2) return;
    const timer = setTimeout(async () => {
      const result = await search.run(() => searchUsersToAddAction({ workspaceId, q }), { refresh: false, read: true });
      if (seq === latest.current) setSuggestions(result.ok ? result.data : []);
    }, 200);
    return () => clearTimeout(timer);
    // `search` is a new object each render; the query and workspace are what matter.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [email, workspaceId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLinked(false);
    const result = await run(() => addExistingUserAction({ workspaceId, email, role }), { success: "User added" });
    if (!result.ok) return;
    setLinked(true);
    setEmail("");
    setRole("member");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col pt-5">
      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-[minmax(0,1fr)_10rem] lg:max-w-3xl">
      <div className="grid content-start gap-2">
        <Label htmlFor={`${id}-email`}>Email</Label>
        {/* Type part of a name or email; matching accounts in the organization that aren't in this
            workspace yet are listed below the field, and picking one fills in the email. */}
        <Autocomplete.Root
          items={email.trim().length < 2 ? NO_SUGGESTIONS : suggestions}
          filter={null}
          value={email}
          onValueChange={(value) => setEmail(value)}
          itemToStringValue={(item: UserSuggestion) => item.email}
        >
          <Autocomplete.Input
            id={`${id}-email`}
            required
            type="email"
            autoComplete="off"
            placeholder="Name or email"
            aria-describedby={`${id}-email-hint`}
            render={<Input />}
          />
          <Autocomplete.Portal>
            <Autocomplete.Positioner className="isolate z-50 outline-none" sideOffset={4}>
              <Autocomplete.Popup className="max-h-[min(20rem,var(--available-height))] w-(--anchor-width) overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none data-[empty]:hidden">
                <Autocomplete.List>
                  {(item: UserSuggestion) => (
                    <Autocomplete.Item
                      key={item.email}
                      value={item}
                      className="flex cursor-default flex-col gap-0.5 rounded-md px-2 py-1.5 text-sm outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground"
                    >
                      <span className="flex items-center gap-2 font-semibold">
                        {item.name}
                        {item.deactivated && <InkTag tone="red">Deactivated</InkTag>}
                      </span>
                      <span className="text-[0.8125rem] text-muted-foreground">{item.email}</span>
                    </Autocomplete.Item>
                  )}
                </Autocomplete.List>
              </Autocomplete.Popup>
            </Autocomplete.Positioner>
          </Autocomplete.Portal>
        </Autocomplete.Root>
        <p id={`${id}-email-hint`} className="text-xs text-muted-foreground">
          Type a name or email to see matching accounts.
        </p>
      </div>
      <RoleField id={`${id}-role`} value={role} onChange={setRole} />
      </div>
      <FormClose>
        <div className="mr-auto flex min-w-0 flex-col gap-2 empty:hidden">
          <FormError error={error} />
          {linked && (
            <p role="status" className="text-sm text-muted-foreground">
              {LINKED_MESSAGE}
            </p>
          )}
        </div>
        <Button type="submit" size="lg" loading={submitting} className="px-4 font-semibold">
          Add existing user
        </Button>
      </FormClose>
    </form>
  );
}

/**
 * The workspace's members as a ruled register. Each row's actions (only those its `canManage` /
 * `canRemove` flags allow) sit in one row menu. Below `md` the line folds: role and status beside the
 * name, then the email and projects under it, leaving just the name and the menu as columns.
 */
export function MembersTable({ workspaceId, members }: { workspaceId: string; members: WorkspaceMemberRow[] }) {
  return (
    <Table className={RULED_TABLE}>
      {/* Below md the line folds into the name cell, so a lone "Name" head would be an orphan. */}
      <TableHeader className="hidden md:table-header-group">
        <TableRow className="hover:bg-transparent">
          <TableHead className={RULED_HEAD}>Name</TableHead>
          <TableHead className={`${RULED_HEAD} hidden md:table-cell`}>Email</TableHead>
          <TableHead className={`${RULED_HEAD} hidden md:table-cell`}>Role</TableHead>
          <TableHead className={`${RULED_HEAD} hidden md:table-cell`}>Projects</TableHead>
          <TableHead className={`${RULED_HEAD} hidden md:table-cell`}>Status</TableHead>
          <TableHead className="w-10">
            <span className="sr-only">Actions</span>
          </TableHead>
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

function ProjectList({ projects }: { projects: WorkspaceMemberRow["projects"] }) {
  if (projects.length === 0) return <span className="text-muted-foreground">None</span>;
  return (
    <ul className="flex min-w-40 flex-col gap-0.5">
      {projects.map((p) => (
        <li key={p.key} className={cn("flex items-baseline gap-2", p.archived && "text-muted-foreground")}>
          <span className="font-condensed w-10 shrink-0 text-[0.9375rem] leading-none font-black tracking-[0.02em]">{p.key}</span>
          <span>
            {p.name}
            {p.role === "lead" && " · lead"}
            {p.archived && " (archived)"}
          </span>
        </li>
      ))}
    </ul>
  );
}

function RoleTag({ role }: { role: WorkspaceMemberRow["role"] }) {
  return <InkTag className={role === "admin" ? "text-foreground" : undefined}>{role === "admin" ? "Admin" : "Member"}</InkTag>;
}

/** Active in Pencil Grey; Deactivated as a red InkTag; a pending password change noted under it. */
function StatusText({ member }: { member: WorkspaceMemberRow }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 md:flex md:flex-col md:items-start">
      {member.status === "deactivated" ? (
        <InkTag tone="red">Deactivated</InkTag>
      ) : (
        <span className="leading-[1.375rem] text-muted-foreground">Active</span>
      )}
      {member.mustChangePassword && <span className="text-xs text-muted-foreground">Password change pending</span>}
    </span>
  );
}

function MemberRow({ workspaceId, member }: { workspaceId: string; member: WorkspaceMemberRow }) {
  const { run, submitting, error } = useAction();
  const [dialog, setDialog] = useState<"reset" | "deactivate" | "remove" | "promote" | "demote" | null>(null);
  const deactivated = member.status === "deactivated";
  const canChangeRole = member.canPromote || member.canDemote;
  const hasActions = member.canManage || member.canRemove || canChangeRole;

  return (
    <TableRow className="align-top">
      <TableCell className="py-3 whitespace-normal">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          <span className="font-semibold">{member.name}</span>
          <span className="contents md:hidden">
            <RoleTag role={member.role} />
            <StatusText member={member} />
          </span>
        </div>
        {/* Below md the email and projects columns are hidden; they print under the name instead. */}
        <div className="mt-1.5 flex flex-col gap-1 text-[0.8125rem] md:hidden">
          <span className="break-all text-muted-foreground">{member.email}</span>
          <ProjectList projects={member.projects} />
        </div>
        <FormError error={error} className="mt-2 max-w-xs" />
      </TableCell>
      <TableCell className="hidden py-3 text-muted-foreground md:table-cell">{member.email}</TableCell>
      <TableCell className="hidden py-3 md:table-cell">
        <RoleTag role={member.role} />
      </TableCell>
      <TableCell className="hidden py-3 whitespace-normal md:table-cell">
        <ProjectList projects={member.projects} />
      </TableCell>
      <TableCell className="hidden py-3 md:table-cell">
        <StatusText member={member} />
      </TableCell>
      <TableCell className="py-2.5 text-right">
        {hasActions && (
          <RowMenu label={`Actions for ${member.name}`} busy={submitting}>
            {member.canPromote && (
              <DropdownMenuItem onClick={() => setDialog("promote")}>
                <ShieldCheckIcon aria-hidden="true" />
                Make admin
              </DropdownMenuItem>
            )}
            {member.canDemote && (
              <DropdownMenuItem onClick={() => setDialog("demote")}>
                <ShieldOffIcon aria-hidden="true" />
                Make member
              </DropdownMenuItem>
            )}
            {canChangeRole && (member.canManage || member.canRemove) && <DropdownMenuSeparator />}
            {member.canManage && (
              <>
                <DropdownMenuItem onClick={() => setDialog("reset")}>
                  <KeyRoundIcon aria-hidden="true" />
                  Reset password
                </DropdownMenuItem>
                {deactivated ? (
                  <DropdownMenuItem
                    onClick={() => run(() => reactivateUserAction({ userId: member.userId }), { success: `${member.name} reactivated` })}
                  >
                    <UserCheckIcon aria-hidden="true" />
                    Reactivate
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem variant="destructive" onClick={() => setDialog("deactivate")}>
                    <UserXIcon aria-hidden="true" />
                    Deactivate
                  </DropdownMenuItem>
                )}
              </>
            )}
            {member.canManage && member.canRemove && <DropdownMenuSeparator />}
            {member.canRemove && (
              <DropdownMenuItem variant="destructive" onClick={() => setDialog("remove")}>
                <UserMinusIcon aria-hidden="true" />
                Remove from workspace
              </DropdownMenuItem>
            )}
          </RowMenu>
        )}
        {member.canManage && (
          <>
            <ResetPasswordDialog member={member} open={dialog === "reset"} onOpenChange={(open) => setDialog(open ? "reset" : null)} />
            <ConfirmAction
              open={dialog === "deactivate"}
              onOpenChange={(open) => setDialog(open ? "deactivate" : null)}
              title={`Deactivate ${member.name}?`}
              description="They are logged out and cannot log in to any workspace until reactivated. Their memberships and work stay as they are."
              confirmLabel="Deactivate"
              onConfirm={() => run(() => deactivateUserAction({ userId: member.userId }), { success: `${member.name} deactivated` })}
            />
          </>
        )}
        {member.canPromote && (
          <ConfirmAction
            open={dialog === "promote"}
            onOpenChange={(open) => setDialog(open ? "promote" : null)}
            title={`Make ${member.name} an admin?`}
            description={
              member.canDemote
                ? "They will manage this workspace's users, projects, schedule, tags and holidays."
                : "They will manage this workspace's users, projects, schedule, tags and holidays. Only the Super Admin can make them a member again."
            }
            confirmLabel="Make admin"
            onConfirm={() =>
              run(() => setWorkspaceRoleAction({ workspaceId, userId: member.userId, role: "admin" }), {
                success: `${member.name} is now an admin`,
              })
            }
          />
        )}
        {member.canDemote && (
          <ConfirmAction
            open={dialog === "demote"}
            onOpenChange={(open) => setDialog(open ? "demote" : null)}
            title={`Make ${member.name} a member?`}
            description="They lose access to this workspace's settings. Their projects stay as they are."
            confirmLabel="Make member"
            onConfirm={() =>
              run(() => setWorkspaceRoleAction({ workspaceId, userId: member.userId, role: "member" }), {
                success: `${member.name} is now a member`,
              })
            }
          />
        )}
        {member.canRemove && (
          <ConfirmAction
            open={dialog === "remove"}
            onOpenChange={(open) => setDialog(open ? "remove" : null)}
            title={`Remove ${member.name} from this workspace?`}
            description={
              member.projects.length === 0
                ? "They are in no projects here. Their account stays, and you can add them back later."
                : `They will leave: ${member.projects.map((p) => `${p.name} (${p.key})`).join(", ")}. Their account stays, and you can add them back later.`
            }
            confirmLabel="Remove from workspace"
            onConfirm={() =>
              run(() => removeFromWorkspaceAction({ workspaceId, userId: member.userId }), {
                success: `${member.name} removed from the workspace`,
              })
            }
          />
        )}
      </TableCell>
    </TableRow>
  );
}

/**
 * Sets a new temporary password in a dialog. After saving, the dialog shows the password once (the
 * user is logged out and must change it at their next login), until the admin closes it.
 */
function ResetPasswordDialog({
  member,
  open,
  onOpenChange,
}: {
  member: WorkspaceMemberRow;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const id = useId();
  const { run, submitting, error, clearError } = useAction();
  const [newPassword, setNewPassword] = useState("");
  const [shownPassword, setShownPassword] = useState<string | null>(null);

  function handleOpenChange(next: boolean) {
    if (submitting) return;
    onOpenChange(next);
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
  );
}
