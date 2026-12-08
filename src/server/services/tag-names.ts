import { and, eq, sql } from "drizzle-orm";
import { isValidTagName, normalizeTagName, pickTagColor } from "@/lib/tags";
import type { createDb } from "@/server/db";
import { tags, workItemTags } from "@/server/db/schema";
import { AppError } from "@/server/result";

type Db = ReturnType<typeof createDb>;
// The callback parameter type of `db.transaction(...)` (same precedent as `memberships.ts`).
export type Tx = Parameters<Db["transaction"]>[0] extends (tx: infer T) => Promise<unknown> ? T : never;

/** A work item has at most this many tags. */
export const MAX_TAGS_PER_ITEM = 10;

/** True for the Postgres unique-violation raised by `tags_workspace_id_lower_name_idx`. */
function isUniqueViolation(error: unknown): boolean {
  return (error as { cause?: { code?: string } })?.cause?.code === "23505";
}

/**
 * The names a work item's tags will have: each trimmed and validated (`VALIDATION` on the first bad
 * one), one per name ignoring letter case (the first spelling wins), and at most
 * `MAX_TAGS_PER_ITEM` (`VALIDATION` beyond that). Shared by setting an item's tags and by creating
 * an item with tags, so both follow the same rules.
 */
export function distinctTagNames(names: string[]): string[] {
  const distinctByLower = new Map<string, string>();
  for (const raw of names) {
    const name = normalizeTagName(raw);
    if (!isValidTagName(name)) throw new AppError("VALIDATION", `Invalid tag name: "${name}"`);
    const lower = name.toLowerCase();
    if (!distinctByLower.has(lower)) distinctByLower.set(lower, name);
  }
  if (distinctByLower.size > MAX_TAGS_PER_ITEM) throw new AppError("VALIDATION", `A work item can have at most ${MAX_TAGS_PER_ITEM} tags`);
  return [...distinctByLower.values()];
}

/**
 * Finds a tag by case-insensitive name within the workspace, or creates one in the workspace's
 * least-used preset color (`pickTagColor`).
 */
async function findOrCreateTag(tx: Tx, orgId: string, workspaceId: string, name: string): Promise<string> {
  const find = () =>
    tx
      .select({ id: tags.id })
      .from(tags)
      .where(and(eq(tags.workspaceId, workspaceId), sql`lower(${tags.name}) = lower(${name})`));

  const [existing] = await find();
  if (existing) return existing.id;

  const used = await tx.select({ color: tags.color }).from(tags).where(eq(tags.workspaceId, workspaceId));
  const color = pickTagColor(used.map((t) => t.color));

  try {
    const [created] = await tx.insert(tags).values({ orgId, workspaceId, name, color }).returning({ id: tags.id });
    return created.id;
  } catch (error) {
    if (!isUniqueViolation(error)) throw error;
    const [row] = await find(); // Another request won the race; reuse what it created.
    if (!row) throw error;
    return row.id;
  }
}

/**
 * Replaces a work item's tags with `names` (already passed through `distinctTagNames`), reusing the
 * workspace's existing tags or creating them. Runs inside the caller's transaction. Returns the tag ids.
 */
export async function replaceItemTags(
  tx: Tx,
  scope: { orgId: string; workspaceId: string; workItemId: string },
  names: string[],
): Promise<string[]> {
  const tagIds: string[] = [];
  for (const name of names) tagIds.push(await findOrCreateTag(tx, scope.orgId, scope.workspaceId, name));

  await tx.delete(workItemTags).where(eq(workItemTags.workItemId, scope.workItemId));
  if (tagIds.length > 0) {
    await tx.insert(workItemTags).values(tagIds.map((tagId) => ({ orgId: scope.orgId, workItemId: scope.workItemId, tagId })));
  }
  return tagIds;
}
