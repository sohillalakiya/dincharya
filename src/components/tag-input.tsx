"use client";

import { FormError } from "@/components/register/form-error";
import { XIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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

  useEffect(() => {
    if (!open) return;
    const requestId = ++latestRequest.current;
    searchTagsAction({ workspaceId, q: query || undefined }).then((result) => {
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

  function addName(name: string) {
    const normalized = name.trim();
    if (busy || !normalized || value.length >= MAX_TAGS) return;
    if (value.some((t) => t.name.toLowerCase() === normalized.toLowerCase())) return;
    onChange([...value.map((t) => t.name), normalized]);
    setQuery("");
    // Close the list once a tag is added: in a dialog it would otherwise cover the form's buttons,
    // and a click meant for Create would land on a suggestion. Typing opens it again.
    setOpen(false);
  }

  function removeName(name: string) {
    if (busy) return;
    onChange(value.filter((t) => t.name.toLowerCase() !== name.toLowerCase()).map((t) => t.name));
  }

  const visibleSuggestions = suggestions.filter(
    (s) => !value.some((t) => t.name.toLowerCase() === s.name.toLowerCase()),
  );
  const full = value.length >= MAX_TAGS;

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
        <div className="relative">
          <Input
            id={id}
            type="text"
            value={query}
            placeholder="Add a tag"
            autoComplete="off"
            disabled={full}
            readOnly={busy}
            onFocus={() => setOpen(true)}
            onBlur={() => {
              // Keep a typed name rather than dropping it (see the doc comment above).
              if (query.trim()) addName(query);
              setTimeout(() => setOpen(false), 150);
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addName(query);
              } else if (e.key === "Escape" && open && visibleSuggestions.length > 0) {
                // Close the suggestions only, not a dialog this input sits in.
                e.stopPropagation();
                setOpen(false);
              }
            }}
          />
          {open && visibleSuggestions.length > 0 && (
            <ul className="absolute z-50 mt-1 max-h-48 w-full overflow-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10">
              {visibleSuggestions.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => addName(s.name)}
                    className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted focus-visible:bg-muted focus-visible:outline-none"
                  >
                    <span aria-hidden="true" style={{ backgroundColor: s.color }} className="size-2 rounded-full" />
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
          <FormError error={searchError} className="mt-1.5" />
          <p className="mt-1.5 text-xs text-muted-foreground">
            {full
              ? "That's the most tags an item can have."
              : open && loaded && !searchError && visibleSuggestions.length === 0
                ? query.trim()
                  ? `No tag matches. Press Enter to add "${query.trim()}".`
                  : "No tags in this workspace yet. Type a name and press Enter."
                : "Press Enter to add, or pick a suggestion."}
          </p>
        </div>
      )}
    </div>
  );
}
