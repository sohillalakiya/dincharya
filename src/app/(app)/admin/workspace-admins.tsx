"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { createWsAdminAction } from "@/server/actions/users";

/**
 * Lets the Super Admin make someone a workspace admin: an existing account (matched by email) gets
 * the admin role in the chosen workspace, a new email gets a new account with a temporary password.
 * Not yet wired into a page — see the task report for why.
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
      setError(result.message);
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
