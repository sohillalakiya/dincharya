const SLUG_PATTERN = /^[a-z0-9-]{2,40}$/;

/** A URL-safe slug from a free-text name: lowercased, non-alphanumerics collapsed to `-`, capped at 40 chars. */
export function slugify(name: string): string {
  const base = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base.slice(0, 40).replace(/-+$/g, "");
}

/** Matches the `workspaces_slug_format` DB check constraint: lowercase letters, digits and hyphens, 2-40 chars. */
export function isValidSlug(s: string): boolean {
  return SLUG_PATTERN.test(s);
}
