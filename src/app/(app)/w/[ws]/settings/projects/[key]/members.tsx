"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage } from "@/lib/action-errors";
import { addProjectMemberAction, removeProjectMemberAction, setProjectRoleAction } from "@/server/actions/projects";
import type { ProjectMemberCandidate, ProjectMemberRow } from "@/server/queries/projects";
import type { ActionResult } from "@/server/result";

const INPUT_CLASS = "rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm";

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

/** Adds an active workspace member to the project, as a member or a lead. */
export function AddMemberForm({ projectId, candidates }: { projectId: string; candidates: ProjectMemberCandidate[] }) {
  const { run, submitting, error } = useActionRunner();
  const [userId, setUserId] = useState(candidates[0]?.userId ?? "");
  const [role, setRole] = useState<"lead" | "member">("member");

  // `candidates` shrinks after each successful add (the added user is no longer a candidate), but this
  // component doesn't remount, so `userId` can point at a user who dropped out of the list. Fall back to
  // the first remaining candidate rather than silently submitting for a user the form no longer shows.
  const selectedUserId = candidates.some((c) => c.userId === userId) ? userId : (candidates[0]?.userId ?? "");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await run(() => addProjectMemberAction({ projectId, userId: selectedUserId, role }));
  }

  if (candidates.length === 0) {
    return <p className="text-sm text-muted-foreground">Every active workspace member is already in this project.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm">
        User
        <select required value={selectedUserId} onChange={(e) => setUserId(e.target.value)} className={INPUT_CLASS}>
          {candidates.map((c) => (
            <option key={c.userId} value={c.userId}>
              {c.name} ({c.email})
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Role
        <select
          required
          value={role}
          onChange={(e) => setRole(e.target.value as "lead" | "member")}
          className={INPUT_CLASS}
        >
          <option value="member">Member</option>
          <option value="lead">Lead</option>
        </select>
      </label>
      <ErrorAlert error={error} />
      <Button type="submit" disabled={submitting} className="self-start">
        Add member
      </Button>
    </form>
  );
}

function MemberRow({ projectId, member }: { projectId: string; member: ProjectMemberRow }) {
  const { run, submitting, error } = useActionRunner();

  return (
    <tr className="border-b align-top">
      <td className="px-3 py-2">{member.name}</td>
      <td className="px-3 py-2">{member.email}</td>
      <td className="px-3 py-2">{member.role === "lead" ? "Lead" : "Member"}</td>
      <td className="px-3 py-2">{member.joinedAt.toLocaleDateString()}</td>
      <td className="flex flex-wrap gap-2 px-3 py-2">
        {member.role === "lead" ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={submitting}
            onClick={() => run(() => setProjectRoleAction({ projectId, userId: member.userId, role: "member" }))}
          >
            Make member
          </Button>
        ) : (
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={submitting}
            onClick={() => run(() => setProjectRoleAction({ projectId, userId: member.userId, role: "lead" }))}
          >
            Make lead
          </Button>
        )}
        <Button
          type="button"
          size="sm"
          variant="destructive"
          disabled={submitting}
          onClick={() => run(() => removeProjectMemberAction({ projectId, userId: member.userId }))}
        >
          Remove
        </Button>
        <ErrorAlert error={error} />
      </td>
    </tr>
  );
}

export function MembersTable({ projectId, members }: { projectId: string; members: ProjectMemberRow[] }) {
  if (members.length === 0) return <p className="text-sm text-muted-foreground">No members yet.</p>;
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b text-muted-foreground">
          <th className="px-3 py-2 font-medium">Name</th>
          <th className="px-3 py-2 font-medium">Email</th>
          <th className="px-3 py-2 font-medium">Role</th>
          <th className="px-3 py-2 font-medium">Joined</th>
          <th className="px-3 py-2 font-medium">
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {members.map((m) => (
          <MemberRow key={m.userId} projectId={projectId} member={m} />
        ))}
      </tbody>
    </table>
  );
}
