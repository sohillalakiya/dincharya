"use client";

import { useEffect, useRef, useState } from "react";
import { searchTagsAction } from "@/server/actions/tags";

type TagLike = { id: string; name: string; color: string };

/**
 * Controlled tag editor. Prop shape (Task 4.8, documented here since the brief left the exact shape
 * to the implementer):
 *   - `workspaceId`: scopes the autocomplete (`searchTagsAction`) to one workspace (R6).
 *   - `value`: the tags currently on the item, shown as colored chips with a remove (×) button.
 *   - `onChange(names)`: called with the full new list of tag *names* on every add or remove — the
 *     caller sends it straight to `setItemTagsAction`, which resolves names to tag ids (creating new
 *     ones) server-side. This component never creates a tag itself.
 * Matching is by name (case-insensitive), not id, so it works the same whether `value` holds real
 * tags (the detail page) or not-yet-created ones (the create form, where ids don't exist yet).
 * Caps the addable count at 10 client-side (defense in depth; the server still enforces it).
 */
export function TagInput({
  workspaceId,
  value,
  onChange,
  disabled,
}: {
  workspaceId: string;
  value: TagLike[];
  onChange: (names: string[]) => void;
  disabled?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<TagLike[]>([]);
  const [open, setOpen] = useState(false);
  const latestRequest = useRef(0);

  useEffect(() => {
    if (!open) return;
    const requestId = ++latestRequest.current;
    searchTagsAction({ workspaceId, q: query || undefined }).then((result) => {
      if (requestId !== latestRequest.current) return; // superseded by a later keystroke
      if (result.ok) setSuggestions(result.data);
    });
  }, [workspaceId, query, open]);

  function addName(name: string) {
    const normalized = name.trim();
    if (!normalized || value.length >= 10) return;
    if (value.some((t) => t.name.toLowerCase() === normalized.toLowerCase())) return;
    onChange([...value.map((t) => t.name), normalized]);
    setQuery("");
  }

  function removeName(name: string) {
    onChange(value.filter((t) => t.name.toLowerCase() !== name.toLowerCase()).map((t) => t.name));
  }

  const visibleSuggestions = suggestions.filter(
    (s) => !value.some((t) => t.name.toLowerCase() === s.name.toLowerCase()),
  );

  return (
    <div className="flex flex-col gap-1.5">
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {value.map((t) => (
            <span
              key={t.id}
              style={{ backgroundColor: t.color }}
              className="flex items-center gap-1 rounded-full px-2.5 py-1 text-xs text-white"
            >
              {t.name}
              {!disabled && (
                <button type="button" aria-label={`Remove ${t.name}`} onClick={() => removeName(t.name)} className="leading-none">
                  ×
                </button>
              )}
            </span>
          ))}
        </div>
      )}
      {!disabled && (
        <div className="relative">
          <input
            type="text"
            value={query}
            placeholder="Add a tag"
            disabled={value.length >= 10}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 150)}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addName(query);
              }
            }}
            className="w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm"
          />
          {open && visibleSuggestions.length > 0 && (
            <ul className="absolute z-10 mt-1 max-h-40 w-full overflow-auto rounded-lg border border-border bg-background shadow">
              {visibleSuggestions.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => addName(s.name)}
                    className="flex w-full items-center gap-2 px-2.5 py-1.5 text-left text-sm hover:bg-muted"
                  >
                    <span style={{ backgroundColor: s.color }} className="size-2 rounded-full" />
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
