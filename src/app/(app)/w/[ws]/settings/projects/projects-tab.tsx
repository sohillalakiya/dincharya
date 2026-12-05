"use client";

import { FolderKanbanIcon } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAction } from "@/lib/use-action";
import {
  archiveProjectAction,
  createProjectAction,
  renameProjectAction,
  unarchiveProjectAction,
} from "@/server/actions/projects";
import type { ProjectRow } from "@/server/queries/projects";
import { FormError } from "../form-error";
import { RULED_HEAD, RULED_TABLE } from "../ruled";

/** Name and key. The key input upper-cases as you type; the server still rejects a lower-case key. */
export function CreateProjectForm({ workspaceId }: { workspaceId: string }) {
  const id = useId();
  const { run, submitting, error } = useAction();
  const [name, setName] = useState("");
  const [key, setKey] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => createProjectAction({ workspaceId, name, key }), { success: "Project created" });
    if (!result.ok) return;
    setName("");
    setKey("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-[1fr_10rem]">
        <div className="grid gap-2">
          <Label htmlFor={`${id}-name`}>Project name</Label>
          <Input
            id={`${id}-name`}
            required
            maxLength={100}
            autoComplete="off"
            placeholder="Website"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${id}-key`}>Project key</Label>
          <Input
            id={`${id}-key`}
            required
            maxLength={6}
            autoComplete="off"
            placeholder="WEB"
            aria-describedby={`${id}-key-hint`}
            className="font-mono uppercase"
            value={key}
            onChange={(e) => setKey(e.target.value.toUpperCase())}
          />
        </div>
      </div>
      <p id={`${id}-key-hint`} className="-mt-2 text-xs text-muted-foreground">
        The key is 2-6 capital letters, used in item numbers like WEB-12. It cannot be changed later.
      </p>
      <FormError error={error} />
      <Button type="submit" loading={submitting} className="self-start">
        Create project
      </Button>
    </form>
  );
}

function ProjectRowView({ project, wsSlug }: { project: ProjectRow; wsSlug: string }) {
  const { run, submitting, error } = useAction();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(project.name);
  const archived = project.archivedAt !== null;

  async function handleRename(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => renameProjectAction({ projectId: project.id, name }), { success: "Project renamed" });
    if (result.ok) setEditing(false);
  }

  return (
    <TableRow className="align-top">
      <TableCell className="font-medium">
        {editing ? (
          <form onSubmit={handleRename} className="flex items-center gap-2">
            <label className="min-w-48">
              <span className="sr-only">Name for {project.key}</span>
              <Input required autoFocus maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <Button type="submit" size="sm" loading={submitting}>
              Save
            </Button>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              disabled={submitting}
              onClick={() => {
                setEditing(false);
                setName(project.name);
              }}
            >
              Cancel
            </Button>
          </form>
        ) : (
          <span className={archived ? "text-muted-foreground" : undefined}>{project.name}</span>
        )}
        <FormError error={error} className="mt-2 max-w-sm whitespace-normal" />
      </TableCell>
      <TableCell className="font-mono text-muted-foreground">{project.key}</TableCell>
      <TableCell className="whitespace-normal">
        {project.leadNames.length > 0 ? project.leadNames.join(", ") : <span className="text-muted-foreground">No lead</span>}
      </TableCell>
      <TableCell className="text-right tabular-nums">{project.memberCount}</TableCell>
      <TableCell>{archived ? <Badge variant="outline">Archived</Badge> : <Badge variant="secondary">Active</Badge>}</TableCell>
      <TableCell>
        <div className="flex justify-end gap-1.5">
          {!editing && (
            <>
              <Button type="button" size="sm" variant="ghost" aria-label={`Rename ${project.key}`} onClick={() => setEditing(true)}>
                Rename
              </Button>
              <Link
                href={`/w/${wsSlug}/settings/projects/${project.key}`}
                className={buttonVariants({ size: "sm", variant: "outline" })}
              >
                Members
              </Link>
            </>
          )}
          {/* Archiving is reversible (Un-archive), so it needs no confirmation. */}
          {archived ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              aria-label={`Un-archive ${project.key}`}
              loading={submitting}
              onClick={() => run(() => unarchiveProjectAction({ projectId: project.id }), { success: `${project.key} un-archived` })}
            >
              Un-archive
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              variant="outline"
              aria-label={`Archive ${project.key}`}
              loading={submitting}
              onClick={() => run(() => archiveProjectAction({ projectId: project.id }), { success: `${project.key} archived` })}
            >
              Archive
            </Button>
          )}
        </div>
      </TableCell>
    </TableRow>
  );
}

export function ProjectsTable({ projects, wsSlug }: { projects: ProjectRow[]; wsSlug: string }) {
  if (projects.length === 0) {
    return (
      <Empty className="border">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <FolderKanbanIcon />
          </EmptyMedia>
          <EmptyTitle>No projects yet</EmptyTitle>
          <EmptyDescription>Create the first project below, then add its members.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }
  return (
    <Table className={RULED_TABLE}>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className={RULED_HEAD}>Name</TableHead>
          <TableHead className={RULED_HEAD}>Key</TableHead>
          <TableHead className={RULED_HEAD}>Leads</TableHead>
          <TableHead className={`${RULED_HEAD} text-right`}>Members</TableHead>
          <TableHead className={RULED_HEAD}>Status</TableHead>
          <TableHead className={RULED_HEAD}>
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {projects.map((p) => (
          <ProjectRowView key={p.id} project={p} wsSlug={wsSlug} />
        ))}
      </TableBody>
    </Table>
  );
}
