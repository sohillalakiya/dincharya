"use client";

import { ArchiveIcon, ArchiveRestoreIcon, FolderKanbanIcon, PencilIcon } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { InkTag } from "@/components/ink-tag";
import { Button, buttonVariants } from "@/components/ui/button";
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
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
import { FormError } from "@/components/register/form-error";
import { RULED_EMPTY, RULED_HEAD, RULED_TABLE } from "@/components/register/ruled";
import { FormClose } from "@/components/register/ruled-section";
import { RowMenu } from "@/components/register/row-menu";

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
    <form onSubmit={handleSubmit} className="flex flex-col pt-5">
      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-[minmax(0,1fr)_10rem] lg:grid-cols-[minmax(0,26rem)_10rem]">
        <div className="grid content-start gap-2">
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
        <div className="grid content-start gap-2">
          <Label htmlFor={`${id}-key`}>Project key</Label>
          <Input
            id={`${id}-key`}
            required
            maxLength={6}
            autoComplete="off"
            placeholder="WEB"
            aria-describedby={`${id}-key-hint`}
            className="font-semibold tracking-[0.06em] uppercase"
            value={key}
            onChange={(e) => setKey(e.target.value.toUpperCase())}
          />
        </div>
        <p id={`${id}-key-hint`} className="-mt-3 text-xs text-muted-foreground sm:col-span-2">
          The key is 2-6 capital letters, used in item numbers like WEB-12. It cannot be changed later.
        </p>
      </div>
      <FormClose>
        <FormError error={error} className="mr-auto" />
        <Button type="submit" size="lg" loading={submitting} className="px-4 font-semibold">
          Create project
        </Button>
      </FormClose>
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
      <TableCell className="py-3">
        {/* The key in the calendar's heavy condensed cut, as it heads the project on Today and the Board. */}
        <span className={`font-condensed text-[1.375rem] leading-none font-black tracking-[0.01em] ${archived ? "text-muted-foreground" : ""}`}>
          {project.key}
        </span>
      </TableCell>
      <TableCell className="py-3 font-semibold whitespace-normal">
        {editing ? (
          <form onSubmit={handleRename} className="flex flex-wrap items-center gap-2">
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
        <FormError error={error} className="mt-2 max-w-sm font-normal" />
      </TableCell>
      <TableCell className="hidden py-3 whitespace-normal sm:table-cell">
        {project.leadNames.length > 0 ? project.leadNames.join(", ") : <span className="text-muted-foreground">No lead</span>}
      </TableCell>
      <TableCell className="hidden py-3 text-right tabular-nums sm:table-cell">{project.memberCount}</TableCell>
      <TableCell className="hidden py-3 md:table-cell">
        {archived ? <InkTag>Archived</InkTag> : <span className="leading-[1.375rem] text-muted-foreground">Active</span>}
      </TableCell>
      <TableCell className="py-2.5">
        {/* Members is the row's main job, so it stays in the line; the rest wait in the row menu.
            Archiving is reversible (Un-archive), so it needs no confirmation. */}
        <div className="flex items-center justify-end gap-1.5">
          {!editing && (
            <Link href={`/w/${wsSlug}/settings/projects/${project.key}`} className={buttonVariants({ size: "sm", variant: "outline" })}>
              Members
            </Link>
          )}
          <RowMenu label={`Actions for ${project.name}`} busy={submitting}>
            <DropdownMenuItem disabled={editing} onClick={() => setEditing(true)}>
              <PencilIcon aria-hidden="true" />
              Rename
            </DropdownMenuItem>
            {archived ? (
              <DropdownMenuItem
                onClick={() => run(() => unarchiveProjectAction({ projectId: project.id }), { success: `${project.key} un-archived` })}
              >
                <ArchiveRestoreIcon aria-hidden="true" />
                Un-archive
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem
                onClick={() => run(() => archiveProjectAction({ projectId: project.id }), { success: `${project.key} archived` })}
              >
                <ArchiveIcon aria-hidden="true" />
                Archive
              </DropdownMenuItem>
            )}
          </RowMenu>
        </div>
      </TableCell>
    </TableRow>
  );
}

export function ProjectsTable({ projects, wsSlug }: { projects: ProjectRow[]; wsSlug: string }) {
  if (projects.length === 0) {
    return (
      <Empty className={RULED_EMPTY}>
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
          <TableHead className={`${RULED_HEAD} w-[5.5rem]`}>Key</TableHead>
          <TableHead className={RULED_HEAD}>Name</TableHead>
          <TableHead className={`${RULED_HEAD} hidden sm:table-cell`}>Leads</TableHead>
          <TableHead className={`${RULED_HEAD} hidden text-right sm:table-cell`}>Members</TableHead>
          <TableHead className={`${RULED_HEAD} hidden md:table-cell`}>Status</TableHead>
          <TableHead>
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
