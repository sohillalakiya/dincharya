/** Work items per page on the Work items tab (user's call, 2026-12-08). */
export const PAGE_SIZE = 25;

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** A `yyyy-MM-dd` value that names a real calendar day, or undefined. */
export function parseDateParam(value: string | string[] | undefined): string | undefined {
  if (typeof value !== "string" || !DATE_RE.test(value)) return undefined;
  const [y, m, d] = value.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d ? value : undefined;
}

/** From/To dates from the URL: bad values are dropped, and a From after To is swapped. */
export function parseDateRange(
  from: string | string[] | undefined,
  to: string | string[] | undefined,
): { from?: string; to?: string } {
  const f = parseDateParam(from);
  const t = parseDateParam(to);
  if (f && t && f > t) return { from: t, to: f };
  return { ...(f ? { from: f } : {}), ...(t ? { to: t } : {}) };
}

/**
 * Which slice of `total` rows page `requested` shows. A missing, bad or too-large page is clamped
 * to the nearest real page, so a stale link never shows an empty list.
 */
export function pageWindow(total: number, requested: string | string[] | undefined, size = PAGE_SIZE) {
  const pageCount = Math.max(1, Math.ceil(total / size));
  const n = typeof requested === "string" && /^\d+$/.test(requested) ? Number(requested) : 1;
  const page = Math.min(Math.max(n, 1), pageCount);
  const start = (page - 1) * size;
  return { page, pageCount, start, end: Math.min(start + size, total) };
}
