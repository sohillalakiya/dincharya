"use client";

import { UsersIcon } from "lucide-react";
import { useId, useState } from "react";
import { ConfirmAction } from "@/components/confirm-action";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Label } from "@/components/ui/label";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatDate } from "@/lib/format";
import { useAction } from "@/lib/use-action";
import { addProjectMemberAction, removeProjectMemberAction, setProjectRoleAction } from "@/server/actions/projects";
import type { ProjectMemberCandidate, ProjectMemberRow } from "@/server/queries/projects";
import { FormError } from "../../form-error";
import { RULED_HEAD, RULED_TABLE } from "../../ruled";

/** Adds an active workspace member to the project, as a member or a lead. */
export function AddMemberForm({ projectId, candidates }: { projectId: string; candidates: ProjectMemberCandidate[] }) {
  const id = useId();
  const { run, submitting, error } = useAction();
  const [userId, setUserId] = useState(candidates[0]?.userId ?? "");
  const [role, setRole] = useState<"lead" | "member">("member");

  // `candidates` shrinks after each successful add (the added user is no longer a candidate), but this
  // component doesn't remount, so `userId` can point at a user who dropped out of the list. Fall back to
  // the first remaining candidate rather than silently submitting for a user the form no longer shows.
  const selectedUserId = candidates.some((c) => c.userId === userId) ? userId : (candidates[0]?.userId ?? "");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const name = candidates.find((c) => c.userId === selectedUserId)?.name ?? "Member";
    await run(() => addProjectMemberAction({ projectId, userId: selectedUserId, role }), {
      success: `${name} added as ${role === "lead" ? "lead" : "member"}`,
    });
  }

  if (candidates.length === 0) {
    return <p className="text-sm text-muted-foreground">Every active workspace member is already in this project.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-[1fr_10rem]">
        <div className="grid gap-2">
          <Label htmlFor={`${id}-user`}>User</Label>
          <NativeSelect id={`${id}-user`} required className="w-full" value={selectedUserId} onChange={(e) => setUserId(e.target.value)}>
            {candidates.map((c) => (
              <NativeSelectOption key={c.userId} value={c.userId}>
                {c.name} ({c.email})
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-role`}>Role</Label>
          <NativeSelect
            id={`${id}-role`}
            required
            className="w-full"
            value={role}
            onChange={(e) => setRole(e.target.value as "lead" | "member")}
          >
            <NativeSelectOption value="member">Member</NativeSelectOption>
            <NativeSelectOption value="lead">Lead</NativeSelectOption>
          </NativeSelect>
        </div>
      </div>
      <FormError error={error} />
      <Button type="submit" loading={submitting} className="self-start">
        Add member
      </Button>
    </form>
  );
}

function MemberRow({
  projectId,
  projectName,
  member,
  timezone,
}: {
  projectId: string;
  projectName: string;
  member: ProjectMemberRow;
  timezone: string;
}) {
  const { run, submitting, error } = useAction();
  const nextRole = member.role === "lead" ? "member" : "lead";

  return (
    <TableRow className="align-top">
      <TableCell className="font-medium">{member.name}</TableCell>
      <TableCell className="text-muted-foreground">{member.email}</TableCell>
      <TableCell>
        <Badge variant={member.role === "lead" ? "secondary" : "outline"}>{member.role === "lead" ? "Lead" : "Member"}</Badge>
      </TableCell>
      <TableCell className="text-muted-foreground">{formatDate(member.joinedAt, timezone)}</TableCell>
      <TableCell>
        <div className="flex flex-col items-end gap-2">
          <div className="flex justify-end gap-1.5">
            <Button
              type="button"
              size="sm"
              variant="outline"
              loading={submitting}
              onClick={() =>
                run(() => setProjectRoleAction({ projectId, userId: member.userId, role: nextRole }), {
                  success: `${member.name} is now a ${nextRole}`,
                })
              }
            >
              {nextRole === "lead" ? "Make lead" : "Make member"}
            </Button>
            <ConfirmAction
              label="Remove"
              variant="outline"
              disabled={submitting}
              title={`Remove ${member.name} from ${projectName}?`}
              description="They lose access to this project. You can add them back later."
              onConfirm={() =>
                run(() => removeProjectMemberAction({ projectId, userId: member.userId }), {
                  success: `${member.name} removed from ${projectName}`,
                })
              }
            />
          </div>
          <FormError error={error} className="max-w-xs whitespace-normal" />
        </div>
      </TableCell>
    </TableRow>
  );
}

export function MembersTable({
  projectId,
  projectName,
  members,
  timezone,
}: {
  projectId: string;
  projectName: string;
  members: ProjectMemberRow[];
  /** The workspace's timezone, for the joined date. */
  timezone: string;
}) {
  if (members.length === 0) {
    return (
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <UsersIcon />
          </EmptyMedia>
          <EmptyTitle>No members yet</EmptyTitle>
          <EmptyDescription>Add workspace members below to give them access to this project.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }
  return (
    <Table className={RULED_TABLE}>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className={RULED_HEAD}>Name</TableHead>
          <TableHead className={RULED_HEAD}>Email</TableHead>
          <TableHead className={RULED_HEAD}>Role</TableHead>
          <TableHead className={RULED_HEAD}>Joined</TableHead>
          <TableHead className={RULED_HEAD}>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {members.map((m) => (
          <MemberRow key={m.userId} projectId={projectId} projectName={projectName} member={m} timezone={timezone} />
        ))}
      </TableBody>
    </Table>
  );
}
