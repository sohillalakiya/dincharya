import { inArray } from "drizzle-orm";
import { workspaces } from "@/server/db/schema";
import { listSwitcher } from "@/server/queries/switcher";
import { AppError } from "@/server/result";
import type { WsClock } from "@/server/time";
import type { McpContext } from "./context";

export type ResolvedProject = {
  id: string;
  key: string;
  name: string;
  workspaceId: string;
  wsSlug: string;
  ws: WsClock;
};

/** The person's projects they can see (not archived), with their workspace's clock. */
export async function listVisibleProjects(ctx: McpContext): Promise<ResolvedProject[]> {
  const switcher = await listSwitcher(ctx.db, ctx.actor);
  const ids = switcher.map((w) => w.workspace.id);
  const clocks = ids.length ? await ctx.db.select().from(workspaces).where(inArray(workspaces.id, ids)) : [];
  const clockById = new Map(clocks.map((w) => [w.id, w]));
  return switcher.flatMap((w) =>
    w.projects
      .filter((p) => !p.archivedAt)
      .map((p) => ({ id: p.id, key: p.key, name: p.name, workspaceId: w.workspace.id, wsSlug: w.workspace.slug, ws: clockById.get(w.workspace.id)! })),
  );
}

/**
 * A project from `KEY` or `workspace-slug/KEY` (case-insensitive), among the projects the person can
 * see. A key used in several of their workspaces needs the slug: the error lists the choices.
 */
export async function resolveProject(ctx: McpContext, ref: string): Promise<ResolvedProject> {
  const trimmed = ref.trim();
  const slash = trimmed.lastIndexOf("/");
  const slug = slash === -1 ? null : trimmed.slice(0, slash).toLowerCase();
  const key = (slash === -1 ? trimmed : trimmed.slice(slash + 1)).toUpperCase();

  const matches = (await listVisibleProjects(ctx)).filter((p) => p.key === key && (slug === null || p.wsSlug === slug));
  if (matches.length === 0) throw new AppError("NOT_FOUND", `No project "${ref}" that you can see. Call whoami for your projects.`);
  if (matches.length > 1) {
    const choices = matches.map((p) => `${p.wsSlug}/${p.key}`).join(", ");
    throw new AppError("VALIDATION", `"${ref}" is in more than one of your workspaces: use one of ${choices}`);
  }
  return matches[0];
}

/** Splits a work item reference, `KEY-12` or `workspace-slug/KEY-12`, into its project part and number. */
export function parseItemRef(ref: string): { project: string; number: number } {
  const match = /^\s*((?:[a-z0-9-]+\/)?[a-z]{2,6})-(\d+)\s*$/i.exec(ref);
  if (!match) throw new AppError("VALIDATION", `"${ref}" is not a work item reference like WEB-12 (or web-team/WEB-12)`);
  return { project: match[1], number: Number(match[2]) };
}
