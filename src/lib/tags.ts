// Pure tag helpers, no DB access (same split as `src/lib/estimate.ts`).

// 8 presets as hex values (Tailwind's ~500 shades) rather than bare CSS color keywords, since
// `color` is rendered directly via `style={{ backgroundColor }}` and several Tailwind palette names
// (e.g. "slate", "amber") aren't valid CSS color keywords on their own. First is the default color a
// newly created tag gets.
export const TAG_COLORS = [
  "#64748b", // slate
  "#ef4444", // red
  "#f97316", // orange
  "#f59e0b", // amber
  "#22c55e", // green
  "#14b8a6", // teal
  "#3b82f6", // blue
  "#a855f7", // purple
] as const;

export type TagColor = (typeof TAG_COLORS)[number];

/** Trims, then collapses any run of whitespace to a single space. */
export function normalizeTagName(s: string): string {
  return s.trim().replace(/\s+/g, " ");
}

/**
 * Length 1-30 after normalizing, and only letters/digits (any script), spaces, `-` and `_` (no `/`,
 * no emoji).
 */
export function isValidTagName(s: string): boolean {
  const normalized = normalizeTagName(s);
  return normalized.length >= 1 && normalized.length <= 30 && /^[\p{L}\p{N} _-]+$/u.test(normalized);
}
