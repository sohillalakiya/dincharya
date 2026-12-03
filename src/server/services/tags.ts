import { and, asc, eq, ilike, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import { isValidTagName, normalizeTagName, TAG_COLORS } from "@/lib/tags";
import { assertCan } from "@/server/authz";
import type { createDb } from "@/server/db";
import { tags, workItemTags } from "@/server/db/schema";
import type { ProjectTag } from "@/server/queries/work-items";
import { AppError } from "@/server/result";
import type { Actor } from "@/server/session";
import { loadWorkItemForActor } from "./work-items";

type Db = ReturnType<typeof createDb>;
// The callback parameter type of `db.transaction(...)` (same precedent as `memberships.ts`).
type Tx = Parameters<Db["transaction"]>[0] extends (tx: infer T) => Promise<unknown> ? T : never;

/** True for the Postgres unique-violation raised by `tags_workspace_id_lower_name_idx`. */
function isUniqueViolation(error: unknown): boolean {
  return (error as { cause?: { code?: string } })?.cause?.code === "23505";
}

/** Finds a tag by case-insensitive name within the workspace, or creates one with the default color. */
async function findOrCreateTag(tx: Tx, orgId: string, workspaceId: string, name: string): Promise<string> {
  const find = () =>
    tx
      .select({ id: tags.id })
      .from(tags)
      .where(and(eq(tags.workspaceId, workspaceId), sql`lower(${tags.name}) = lower(${name})`));

  const [existing] = await find();
  if (existing) return existing.id;

  try {
    const [created] = await tx.insert(tags).values({ orgId, workspaceId, name, color: TAG_COLORS[0] }).returning({ id: tags.id });
    return created.id;
  } catch (error) {
    if (!isUniqueViolation(error)) throw error;
    const [row] = await find(); // Another request won the race; reuse what it created.
    if (!row) throw error;
    return row.id;
  }
}

export const setItemTagsSchema = z.object({
  workItemId: z.string(),
  names: z.array(z.string()),
});
export type SetItemTagsInput = z.infer<typeof setItemTagsSchema>;

/**
 * Replaces a work item's tag set with exactly the given names (R6 — not an add). Requires
 * `workItem.tag` (any project member). Normalizes and validates every name (`VALIDATION` on the
 * first bad one), then `VALIDATION` if more than 10 distinct (case-insensitive) normalized names.
 * Each distinct name reuses an existing tag in the item's workspace (case-insensitive lookup) or
 * creates one with the default color, racing `23505` the same way `findOrCreateTag` does. The lookups
 * and the `work_item_tags` replace all run inside one transaction.
 */
export async function setItemTags(db: Db, actor: Actor, input: unknown): Promise<ProjectTag[]> {
  const parsed = setItemTagsSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { workItemId, names } = parsed.data;

  const item = await loadWorkItemForActor(db, actor, workItemId);
  assertCan(actor, "workItem.tag", { type: "project", projectId: item.projectId, workspaceId: item.workspaceId });

  const normalized = names.map(normalizeTagName);
  for (const name of normalized) {
    if (!isValidTagName(name)) throw new AppError("VALIDATION", `Invalid tag name: "${name}"`);
  }
  const distinctByLower = new Map<string, string>();
  for (const name of normalized) {
    const lower = name.toLowerCase();
    if (!distinctByLower.has(lower)) distinctByLower.set(lower, name);
  }
  if (distinctByLower.size > 10) throw new AppError("VALIDATION", "A work item can have at most 10 tags");

  return db.transaction(async (tx) => {
    const tagIds: string[] = [];
    for (const name of distinctByLower.values()) {
      tagIds.push(await findOrCreateTag(tx, actor.orgId, item.workspaceId, name));
    }

    await tx.delete(workItemTags).where(eq(workItemTags.workItemId, workItemId));
    if (tagIds.length > 0) {
      await tx.insert(workItemTags).values(tagIds.map((tagId) => ({ orgId: actor.orgId, workItemId, tagId })));
    }

    if (tagIds.length === 0) return [];
    return tx
      .select({ id: tags.id, name: tags.name, color: tags.color })
      .from(tags)
      .where(inArray(tags.id, tagIds))
      .orderBy(asc(tags.name));
  });
}

/** Loads a tag scoped to the actor's org and checks `tag.manage` on its workspace; `NOT_FOUND` otherwise (same for a tag from a workspace the actor doesn't administer, since `assertCan` always throws `NOT_FOUND` — R6). */
async function loadManagedTag(db: Db, actor: Actor, tagId: string): Promise<{ id: string; workspaceId: string }> {
  const [row] = await db.select({ id: tags.id, workspaceId: tags.workspaceId }).from(tags).where(and(eq(tags.id, tagId), eq(tags.orgId, actor.orgId)));
  if (!row) throw new AppError("NOT_FOUND", "Not found");
  assertCan(actor, "tag.manage", { type: "workspace", workspaceId: row.workspaceId });
  return row;
}

export const renameTagSchema = z.object({ tagId: z.string(), name: z.string() });
export type RenameTagInput = z.infer<typeof renameTagSchema>;

/** Renames a tag. Requires `tag.manage`. `VALIDATION` on a bad name, `CONFLICT` on a name already used in the workspace. */
export async function renameTag(db: Db, actor: Actor, input: unknown) {
  const parsed = renameTagSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { tagId, name } = parsed.data;

  await loadManagedTag(db, actor, tagId);

  const normalized = normalizeTagName(name);
  if (!isValidTagName(normalized)) throw new AppError("VALIDATION", "Invalid tag name");

  try {
    const [row] = await db.update(tags).set({ name: normalized, updatedAt: new Date() }).where(eq(tags.id, tagId)).returning();
    return row;
  } catch (error) {
    if (isUniqueViolation(error)) throw new AppError("CONFLICT", "A tag with this name already exists");
    throw error;
  }
}

export const recolorTagSchema = z.object({ tagId: z.string(), color: z.string() });
export type RecolorTagInput = z.infer<typeof recolorTagSchema>;

/** Recolors a tag. Requires `tag.manage`. `VALIDATION` unless `color` is one of `TAG_COLORS`. */
export async function recolorTag(db: Db, actor: Actor, input: unknown) {
  const parsed = recolorTagSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { tagId, color } = parsed.data;

  await loadManagedTag(db, actor, tagId);
  if (!(TAG_COLORS as readonly string[]).includes(color)) throw new AppError("VALIDATION", "Invalid color");

  const [row] = await db.update(tags).set({ color, updatedAt: new Date() }).where(eq(tags.id, tagId)).returning();
  return row;
}

export const deleteTagSchema = z.object({ tagId: z.string() });
export type DeleteTagInput = z.infer<typeof deleteTagSchema>;

/** Deletes a tag for real (tags have no `deletedAt`, unlike other sprint-4 rows). Requires `tag.manage`. Removes every `work_item_tags` row for it first (no FK cascade), inside one transaction. */
export async function deleteTag(db: Db, actor: Actor, input: unknown) {
  const parsed = deleteTagSchema.safeParse(input);
  if (!parsed.success) {
    throw new AppError("VALIDATION", parsed.error.issues[0]?.message ?? "Invalid input");
  }
  const { tagId } = parsed.data;

  await loadManagedTag(db, actor, tagId);

  return db.transaction(async (tx) => {
    await tx.delete(workItemTags).where(eq(workItemTags.tagId, tagId));
    const [row] = await tx.delete(tags).where(eq(tags.id, tagId)).returning();
    return row;
  });
}

export const searchTagsSchema = z.object({ workspaceId: z.string(), q: z.string().optional() });
export type SearchTagsInput = z.infer<typeof searchTagsSchema>;

/**
 * Tags in a workspace whose name contains `q` (case-insensitive), ordered by name — an empty/missing
 * `q` returns every tag in the workspace. Requires `workspace.view` (already granted to any member of
 * any project in the workspace, per sprint 3's R2 — the right check for the tag-input autocomplete,
 * no new action needed).
 */
export async function searchTags(db: Db, actor: Actor, workspaceId: string, q?: string): Promise<ProjectTag[]> {
  assertCan(actor, "workspace.view", { type: "workspace", workspaceId });

  const conditions = [eq(tags.workspaceId, workspaceId)];
  if (q) conditions.push(ilike(tags.name, `%${q}%`));

  return db
    .select({ id: tags.id, name: tags.name, color: tags.color })
    .from(tags)
    .where(and(...conditions))
    .orderBy(asc(tags.name));
}
