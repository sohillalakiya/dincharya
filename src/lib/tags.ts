// Pure tag helpers, no DB access (same split as `src/lib/estimate.ts`).

// 8 presets as hex values (Tailwind's ~500 shades) rather than bare CSS color keywords, since
// `color` is rendered directly via `style={{ backgroundColor }}` and several Tailwind palette names
// (e.g. "slate", "amber") aren't valid CSS color keywords on their own. A newly created tag gets the
// least-used preset in its workspace (`pickTagColor`), so tags don't all start out the same grey.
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

/**
 * The color for a workspace's next tag: the preset its existing tags use least, earliest preset on a
 * tie. `used` is every existing tag's color; colors outside the presets are ignored.
 */
export function pickTagColor(used: readonly string[]): TagColor {
  const counts = new Map<string, number>(TAG_COLORS.map((c) => [c, 0]));
  for (const color of used) {
    const n = counts.get(color);
    if (n !== undefined) counts.set(color, n + 1);
  }
  let best: TagColor = TAG_COLORS[0];
  for (const color of TAG_COLORS) if (counts.get(color)! < counts.get(best)!) best = color;
  return best;
}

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
