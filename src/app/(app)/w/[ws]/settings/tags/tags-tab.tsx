"use client";

import { cn } from "@/lib/utils";
import { CheckIcon, PencilIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { TAG_COLORS, type TagColor } from "@/lib/tags";
import { useAction } from "@/lib/use-action";
import { deleteTagAction, recolorTagAction, renameTagAction } from "@/server/actions/tags";
import { FormError } from "@/components/register/form-error";
import { RULED_EMPTY, RULED_HEAD, RULED_TABLE } from "@/components/register/ruled";
import { RowMenu } from "@/components/register/row-menu";
import { ConfirmAction } from "@/components/confirm-action";

export type TagRow = { id: string; name: string; color: string; itemCount: number };

// Names for the preset colors, for the swatches' accessible names (a hex code means nothing read aloud).
const COLOR_NAMES: Record<TagColor, string> = {
  "#64748b": "Slate",
  "#ef4444": "Red",
  "#f97316": "Orange",
  "#f59e0b": "Amber",
  "#22c55e": "Green",
  "#14b8a6": "Teal",
  "#3b82f6": "Blue",
  "#a855f7": "Purple",
};

function TagRowView({ tag }: { tag: TagRow }) {
  const { run, submitting, error } = useAction();
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [name, setName] = useState(tag.name);

  async function handleRename(e: React.FormEvent) {
    e.preventDefault();
    const result = await run(() => renameTagAction({ tagId: tag.id, name }), { success: "Tag renamed" });
    if (result.ok) setEditing(false);
  }

  return (
    <TableRow className="align-top">
      <TableCell className="py-3">
        {editing ? (
          <form onSubmit={handleRename} className="flex items-center gap-2">
            <label className="min-w-40">
              <span className="sr-only">Name for {tag.name}</span>
              <Input required autoFocus maxLength={30} value={name} onChange={(e) => setName(e.target.value)} />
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
                setName(tag.name);
              }}
            >
              Cancel
            </Button>
          </form>
        ) : (
          // Printed as work items print their tags: a hairline label with the tag's colour as a dot.
          <span className="inline-flex h-6 items-center gap-1.5 rounded-[0.25rem] border px-2 text-[0.8125rem] font-medium">
            <span aria-hidden="true" style={{ backgroundColor: tag.color }} className="size-2 rounded-full" />
            {tag.name}
          </span>
        )}
        <FormError error={error} className="mt-2 max-w-sm whitespace-normal" />
      </TableCell>
      <TableCell className="py-3">
        <div role="group" aria-label={`Color of ${tag.name}`} className="flex flex-wrap gap-1 sm:gap-1.5">
          {TAG_COLORS.map((c) => {
            const selected = tag.color === c;
            return (
              <button
                key={c}
                type="button"
                aria-label={COLOR_NAMES[c]}
                title={COLOR_NAMES[c]}
                aria-pressed={selected}
                disabled={submitting}
                onClick={() => !selected && run(() => recolorTagAction({ tagId: tag.id, color: c }), { success: "Tag color changed" })}
                className="group flex size-6 items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-60"
              >
                {/* The tag's own colour prints full; the others stay small faint dots until pointed at,
                    so a row of tags doesn't read as a rainbow. The button keeps its 24px target. */}
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: c }}
                  className={cn(
                    "flex items-center justify-center rounded-full text-white transition-[width,height,opacity] motion-reduce:transition-none",
                    selected
                      ? "size-5 ring-2 ring-foreground ring-offset-2 ring-offset-background"
                      : "size-3 opacity-35 group-hover:size-4 group-hover:opacity-100 group-focus-visible:size-4 group-focus-visible:opacity-100",
                  )}
                >
                  {selected && <CheckIcon className="size-3" />}
                </span>
              </button>
            );
          })}
        </div>
      </TableCell>
      <TableCell className="hidden py-3 text-right text-muted-foreground tabular-nums sm:table-cell">{tag.itemCount}</TableCell>
      <TableCell className="py-2.5 text-right">
        {!editing && (
          <RowMenu label={`Actions for ${tag.name}`} busy={submitting}>
            <DropdownMenuItem onClick={() => setEditing(true)}>
              <PencilIcon aria-hidden="true" />
              Rename
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive" onClick={() => setConfirmDelete(true)}>
              <Trash2Icon aria-hidden="true" />
              Delete
            </DropdownMenuItem>
          </RowMenu>
        )}
        <ConfirmAction
          open={confirmDelete}
          onOpenChange={setConfirmDelete}
          title={`Delete the tag ${tag.name}?`}
          description={
            tag.itemCount === 0
              ? "No items use it. This cannot be undone."
              : `It is used by ${tag.itemCount} ${tag.itemCount === 1 ? "item" : "items"} and will be removed from them. This cannot be undone.`
          }
          confirmLabel="Delete"
          onConfirm={() => run(() => deleteTagAction({ tagId: tag.id }), { success: "Tag deleted" })}
        />
      </TableCell>
    </TableRow>
  );
}

export function TagsTable({ tags }: { tags: TagRow[] }) {
  if (tags.length === 0) {
    return (
      <Empty className={RULED_EMPTY}>
        <EmptyHeader>
          <EmptyTitle>No tags yet</EmptyTitle>
          <EmptyDescription>Tags appear here once someone adds one to a work item.</EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }
  return (
    <Table className={RULED_TABLE}>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className={RULED_HEAD}>Name</TableHead>
          <TableHead className={RULED_HEAD}>Color</TableHead>
          <TableHead className={`${RULED_HEAD} hidden text-right sm:table-cell`}>Items</TableHead>
          <TableHead className="w-10">
            <span className="sr-only">Actions</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tags.map((t) => (
          <TagRowView key={t.id} tag={t} />
        ))}
      </TableBody>
    </Table>
  );
}
