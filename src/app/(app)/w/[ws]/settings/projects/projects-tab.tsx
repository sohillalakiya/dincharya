"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { errorMessage } from "@/lib/action-errors";
import {
  archiveProjectAction,
  createProjectAction,
  renameProjectAction,
  unarchiveProjectAction,
} from "@/server/actions/projects";
import type { ProjectRow } from "@/server/queries/projects";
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

/** Name and key. The key input upper-cases as you type; the server still rejects a lower-case key. */
export function CreateProjectForm({ workspaceId }: { workspaceId: string }) {
  const { run, submitting, error } = useActionRunner();
  const [name, setName] = useState("");
  const [key, setKey] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => createProjectAction({ workspaceId, name, key }));
    if (!result.ok) return;
    setName("");
    setKey("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm">
        Project name
        <input required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} className={INPUT_CLASS} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        Project key
        <input
          required
          maxLength={6}
          value={key}
          onChange={(e) => setKey(e.target.value.toUpperCase())}
          className={INPUT_CLASS}
        />
        <span className="text-xs text-muted-foreground">2-6 capital letters. It cannot be changed later.</span>
      </label>
      <ErrorAlert error={error} />
      <Button type="submit" disabled={submitting} className="self-start">
        Create project
      </Button>
    </form>
  );
}

function ProjectRowView({ project, wsSlug }: { project: ProjectRow; wsSlug: string }) {
  const { run, submitting, error } = useActionRunner();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(project.name);
  const archived = project.archivedAt !== null;

  async function handleRename(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => renameProjectAction({ projectId: project.id, name }));
    if (result.ok) setEditing(false);
  }

  return (
    <tr className="border-b align-top">
      <td className="px-3 py-2">
        {editing ? (
          <form onSubmit={handleRename} className="flex items-center gap-2">
            <label className="text-sm">
              <span className="sr-only">Name for {project.key}</span>
              <input required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} className={INPUT_CLASS} />
            </label>
            <Button type="submit" size="sm" disabled={submitting}>
              Save
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setEditing(false);
                setName(project.name);
              }}
            >
              Cancel
            </Button>
          </form>
        ) : (
          project.name
        )}
        <ErrorAlert error={error} />
      </td>
      <td className="px-3 py-2 font-mono">{project.key}</td>
      <td className="px-3 py-2">{project.leadNames.length > 0 ? project.leadNames.join(", ") : "No lead"}</td>
      <td className="px-3 py-2">{project.memberCount}</td>
      <td className="px-3 py-2">{archived ? "Archived" : "Active"}</td>
      <td className="flex gap-2 px-3 py-2">
        {!editing && (
          <>
            <Button type="button" size="sm" variant="outline" aria-label={`Rename ${project.key}`} onClick={() => setEditing(true)}>
              Rename
            </Button>
            <Link href={`/w/${wsSlug}/settings/projects/${project.key}`} className={buttonVariants({ variant: "outline", size: "sm" })}>
              Members
            </Link>
          </>
        )}
        {archived ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            aria-label={`Un-archive ${project.key}`}
            disabled={submitting}
            onClick={() => run(() => unarchiveProjectAction({ projectId: project.id }))}
          >
            Un-archive
          </Button>
        ) : (
          <Button
            type="button"
            size="sm"
            variant="outline"
            aria-label={`Archive ${project.key}`}
            disabled={submitting}
            onClick={() => run(() => archiveProjectAction({ projectId: project.id }))}
          >
            Archive
          </Button>
        )}
      </td>
    </tr>
  );
}

export function ProjectsTable({ projects, wsSlug }: { projects: ProjectRow[]; wsSlug: string }) {
  if (projects.length === 0) return <p className="text-sm text-muted-foreground">No projects yet.</p>;
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b text-muted-foreground">
          <th className="px-3 py-2 font-medium">Name</th>
          <th className="px-3 py-2 font-medium">Key</th>
          <th className="px-3 py-2 font-medium">Leads</th>
          <th className="px-3 py-2 font-medium">Members</th>
          <th className="px-3 py-2 font-medium">Status</th>
          <th className="px-3 py-2 font-medium">
            <span className="sr-only">Actions</span>
          </th>
        </tr>
      </thead>
      <tbody>
        {projects.map((p) => (
          <ProjectRowView key={p.id} project={p} wsSlug={wsSlug} />
        ))}
      </tbody>
    </table>
  );
}
