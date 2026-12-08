"use client";

import { Combobox } from "@base-ui/react/combobox";
import { XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FormError } from "@/components/register/form-error";
import { Input } from "@/components/ui/input";
import { TagBadge } from "@/components/work-items/work-item-badges";
import { searchTagsAction } from "@/server/actions/tags";

type TagLike = { id: string; name: string; color: string };

const MAX_TAGS = 10;

/**
 * Controlled tag editor. Prop shape (Task 4.8, documented here since the brief left the exact shape
 * to the implementer):
 *   - `workspaceId`: scopes the autocomplete (`searchTagsAction`) to one workspace (R6).
 *   - `value`: the tags currently on the item, shown as tag badges with a remove (×) button.
 *   - `onChange(names)`: called with the full new list of tag *names* on every add or remove — the
 *     caller sends it straight to `setItemTagsAction`, which resolves names to tag ids (creating new
 *     ones) server-side. This component never creates a tag itself.
 *   - `id`: given to the text box, so a caller's `<Label htmlFor>` names it.
 *   - `busy`: a save is running. Adds and removes wait for it (each change sends the whole list, so
 *     overlapping saves could drop a tag), but the text box stays focused, unlike `disabled`.
 * Matching is by name (case-insensitive), not id, so it works the same whether `value` holds real
 * tags (the detail page) or not-yet-created ones (the create form, where ids don't exist yet).
 * Caps the addable count at 10 client-side (defense in depth; the server still enforces it).
 *
 * The suggestions are a Base UI Combobox (user's report, 2026-12-08: the hand-rolled list misbehaved
 * on Today's New work item dialog). Its popup is portalled and positioned against the text box, so it
 * is never clipped by or pushed past the dialog, flips above the box when there is no room below,
 * and supports ArrowUp/ArrowDown + Enter. Enter with no suggestion highlighted adds the typed name.
 *
 * A name typed but not yet entered is added when the box loses focus (user's report, 2026-12-08):
 * clicking Create straight after typing used to drop it silently, leaving the item untagged. A
 * failed search says so under the box rather than looking like "no tags".
 */
export function TagInput({
  id,
  workspaceId,
  value,
  onChange,
  disabled,
  busy,
}: {
  id?: string;
  workspaceId: string;
  value: TagLike[];
  onChange: (names: string[]) => void;
  disabled?: boolean;
  busy?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<TagLike[]>([]);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const latestRequest = useRef(0);
  // The suggestion the keyboard or pointer has highlighted, if any: Enter picks it, else adds the typed name.
  const highlighted = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!open) return;
    const requestId = ++latestRequest.current;
    searchTagsAction({ workspaceId, q: query.trim() || undefined }).then((result) => {
      if (requestId !== latestRequest.current) return; // superseded by a later keystroke
      if (result.ok) {
        setSuggestions(result.data);
        setSearchError(null);
      } else {
        setSuggestions([]);
        setSearchError(`Couldn't load tags: ${result.message}`);
      }
      setLoaded(true);
    });
  }, [workspaceId, query, open]);

  const selectedNames = value.map((t) => t.name);
  const isSelected = (name: string) => value.some((t) => t.name.toLowerCase() === name.toLowerCase());
  const visibleSuggestions = suggestions.filter((s) => !isSelected(s.name));
  const colorByName = new Map(visibleSuggestions.map((s) => [s.name, s.color]));
  const full = value.length >= MAX_TAGS;

  function addName(name: string) {
    const normalized = name.trim();
    setQuery("");
    if (busy || !normalized || full || isSelected(normalized)) return;
    onChange([...selectedNames, normalized]);
  }

  function removeName(name: string) {
    if (busy) return;
    onChange(value.filter((t) => t.name.toLowerCase() !== name.toLowerCase()).map((t) => t.name));
  }

  return (
    <div className="flex flex-col gap-2">
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {value.map((t) => (
            <TagBadge key={t.id} name={t.name} color={t.color} className="h-6 pr-1">
              {!disabled && (
                <button
                  type="button"
                  aria-label={`Remove ${t.name}`}
                  disabled={busy}
                  onClick={() => removeName(t.name)}
                  className="-mr-0.5 flex size-4 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <XIcon aria-hidden="true" className="size-3" />
                </button>
              )}
            </TagBadge>
          ))}
        </div>
      )}
      {!disabled && (
        <Combobox.Root<string, true>
          multiple
          items={visibleSuggestions.map((s) => s.name)}
          // The server already filtered by the query; don't filter again on the client.
          filter={null}
          value={selectedNames}
          onValueChange={(names) => {
            // Only a picked suggestion lands here (removal is through the badges), so add it.
            const picked = names.find((n) => !isSelected(n));
            if (picked) addName(picked);
          }}
          inputValue={query}
          onInputValueChange={(next, details) => {
            // Base UI clears the box on its own after a pick or on close; addName/onBlur handle that.
            if (details.reason === "input-clear") return;
            setQuery(next);
          }}
          open={open && !full}
          onOpenChange={setOpen}
          onItemHighlighted={(name) => {
            highlighted.current = name;
          }}
          readOnly={busy}
        >
          <Combobox.Input
            render={<Input />}
            id={id}
            placeholder="Add a tag"
            autoComplete="off"
            disabled={full}
            onFocus={() => setOpen(true)}
            onBlur={() => {
              // Keep a typed name rather than dropping it (see the doc comment above).
              if (query.trim()) addName(query);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (!open || highlighted.current === undefined)) {
                // No suggestion highlighted: add what was typed, and never submit the form.
                e.preventDefault();
                addName(query);
              }
            }}
          />
          <Combobox.Portal>
            <Combobox.Positioner sideOffset={4} className="isolate z-50">
              <Combobox.Popup className="max-h-[min(12rem,var(--available-height))] w-(--anchor-width) overflow-y-auto overscroll-contain rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-none data-[empty]:hidden">
                <Combobox.List>
                  {(name: string) => (
                    <Combobox.Item
                      key={name}
                      value={name}
                      className="flex w-full cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground"
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: colorByName.get(name) }}
                        className="size-2 shrink-0 rounded-full"
                      />
                      {name}
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Popup>
            </Combobox.Positioner>
          </Combobox.Portal>
          <FormError error={searchError} />
          <p className="text-xs text-muted-foreground">
            {full
              ? "That's the most tags an item can have."
              : open && loaded && !searchError && visibleSuggestions.length === 0
                ? query.trim()
                  ? `No tag matches. Press Enter to add "${query.trim()}".`
                  : "No tags in this workspace yet. Type a name and press Enter."
                : "Press Enter to add, or pick a suggestion with the arrow keys."}
          </p>
        </Combobox.Root>
      )}
    </div>
  );
}
