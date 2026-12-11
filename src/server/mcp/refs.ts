import { and, asc, eq, inArray, isNull, or } from "drizzle-orm";
import { dayPlans, planEntries, projectMembers, projects, user, workItems, workspaceMembers, workspaces } from "@/server/db/schema";
import { listSwitcher } from "@/server/queries/switcher";
import { listActiveProjectMembers } from "@/server/queries/work-items";
import { AppError } from "@/server/result";
import { localDate, type WsClock } from "@/server/time";
import { visibleWorkItem } from "@/server/work-item-visibility";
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

/**
 * A project's active member from `me`, their email (exact, case-insensitive) or their name
 * (case-insensitive; an exact match wins, else a unique partial one). Several matches give
 * `VALIDATION` listing them; none gives `VALIDATION` naming the project (F1).
 */
export async function resolveProjectMember(ctx: McpContext, project: ResolvedProject, ref: string): Promise<{ userId: string; name: string }> {
  const wanted = ref.trim().toLowerCase();
  const members = await listActiveProjectMembers(ctx.db, ctx.actor, project.id);
  if (wanted === "me") {
    const me = members.find((m) => m.userId === ctx.actor.userId);
    if (!me) throw new AppError("VALIDATION", `You are not a member of ${project.key}, so "me" can't be its assignee`);
    return { userId: me.userId, name: me.name };
  }
  const byEmail = members.filter((m) => m.email.toLowerCase() === wanted);
  const exact = members.filter((m) => m.name.toLowerCase() === wanted);
  const partial = members.filter((m) => m.name.toLowerCase().includes(wanted));
  const matches = byEmail.length > 0 ? byEmail : exact.length > 0 ? exact : partial;
  if (matches.length === 0) throw new AppError("VALIDATION", `No active member of ${project.key} matches "${ref}"`);
  if (matches.length > 1) {
    const choices = matches.map((m) => `${m.name} <${m.email}>`).join(", ");
    throw new AppError("VALIDATION", `"${ref}" matches more than one member of ${project.key}: use an email, one of ${choices}`);
  }
  return { userId: matches[0].userId, name: matches[0].name };
}

/** Splits a work item reference, `KEY-12` or `workspace-slug/KEY-12`, into its project part and number. */
export function parseItemRef(ref: string): { project: string; number: number } {
  const match = /^\s*((?:[a-z0-9-]+\/)?[a-z]{2,6})-(\d+)\s*$/i.exec(ref);
  if (!match) throw new AppError("VALIDATION", `"${ref}" is not a work item reference like WEB-12 (or web-team/WEB-12)`);
  return { project: match[1], number: Number(match[2]) };
}

/**
 * A work item from `KEY-12` or `workspace-slug/KEY-12`, among the items the person can see in the app
 * (`visibleWorkItem`; deleted ones never). `NOT_FOUND` otherwise, as the item page gives.
 */
export async function resolveWorkItem(ctx: McpContext, ref: string): Promise<{ project: ResolvedProject; id: string; ref: string }> {
  const parsed = parseItemRef(ref);
  const project = await resolveProject(ctx, parsed.project);
  const [row] = await ctx.db
    .select({ id: workItems.id })
    .from(workItems)
    .where(and(eq(workItems.projectId, project.id), eq(workItems.number, parsed.number), isNull(workItems.deletedAt), visibleWorkItem(ctx.actor)));
  if (!row) throw new AppError("NOT_FOUND", `No work item ${project.key}-${parsed.number} that you can see`);
  return { project, id: row.id, ref: `${project.key}-${parsed.number}` };
}

/** The person's plan entry for a work item in today's plan (the workspace's local date). `VALIDATION` when it isn't planned today. */
export async function resolveTodaysEntry(ctx: McpContext, ref: string, now: Date): Promise<{ entryId: string; dayPlanId: string; ref: string }> {
  const item = await resolveWorkItem(ctx, ref);
  const [row] = await ctx.db
    .select({ entryId: planEntries.id, dayPlanId: dayPlans.id })
    .from(planEntries)
    .innerJoin(dayPlans, eq(planEntries.dayPlanId, dayPlans.id))
    .where(
      and(
        eq(dayPlans.userId, ctx.actor.userId),
        eq(dayPlans.projectId, item.project.id),
        eq(dayPlans.date, localDate(item.project.ws, now)),
        eq(planEntries.workItemId, item.id),
      ),
    );
  if (!row) throw new AppError("VALIDATION", `${item.ref} is not in today's plan`);
  return { ...row, ref: item.ref };
}

/**
 * Turns each EOD row's `entry` into a plan entry id: an id is kept as it is, and `KEY-12` is looked up
 * among the entries of `dayPlanId`. `submitEod` still checks the plan is the person's own.
 */
export async function entryIdsForPlan(ctx: McpContext, dayPlanId: string, refs: string[]): Promise<Map<string, string>> {
  const rows = await ctx.db
    .select({ entryId: planEntries.id, number: workItems.number, key: projects.key })
    .from(planEntries)
    .innerJoin(workItems, eq(planEntries.workItemId, workItems.id))
    .innerJoin(projects, eq(workItems.projectId, projects.id))
    .where(and(eq(planEntries.dayPlanId, dayPlanId), eq(planEntries.orgId, ctx.actor.orgId)));
  const byRef = new Map(rows.map((r) => [`${r.key}-${r.number}`.toUpperCase(), r.entryId]));
  const result = new Map<string, string>();
  for (const ref of refs) {
    const bare = ref.trim().replace(/^[a-z0-9-]+\//i, "").toUpperCase();
    result.set(ref, byRef.get(bare) ?? ref);
  }
  return result;
}

/**
 * A person whose leave the actor manages, from `me`, an email (exact, case-insensitive) or a name
 * (an exact match wins, else a unique partial one). Only people the actor could record leave for are
 * candidates: themselves, members of projects they lead and of workspaces they administer, or anyone
 * in the organisation for the Super Admin; so a member can't use this to look up other names.
 * `addLeave`/`removeLeave`/`listLeaveFor` still check access.
 */
export async function resolveLeavePerson(ctx: McpContext, ref: string | undefined): Promise<{ userId: string; name: string }> {
  const wanted = (ref ?? "me").trim().toLowerCase();
  const { actor } = ctx;
  const [me] = await ctx.db.select({ name: user.name }).from(user).where(eq(user.id, actor.userId));
  if (wanted === "me") return { userId: actor.userId, name: me?.name ?? "" };

  const ledProjects = Object.entries(actor.projectRoles).filter(([, r]) => r === "lead").map(([id]) => id);
  const adminWorkspaces = Object.entries(actor.workspaceRoles).filter(([, r]) => r === "admin").map(([id]) => id);
  let candidateIds: string[] | null = null;
  if (!actor.isSuperAdmin) {
    const [viaProjects, viaWorkspaces] = await Promise.all([
      ledProjects.length
        ? ctx.db.select({ id: projectMembers.userId }).from(projectMembers).where(and(inArray(projectMembers.projectId, ledProjects), isNull(projectMembers.removedAt)))
        : Promise.resolve([]),
      adminWorkspaces.length
        ? ctx.db
            .select({ id: workspaceMembers.userId })
            .from(workspaceMembers)
            .where(and(inArray(workspaceMembers.workspaceId, adminWorkspaces), isNull(workspaceMembers.removedAt)))
        : Promise.resolve([]),
    ]);
    candidateIds = [...new Set([actor.userId, ...viaProjects.map((r) => r.id), ...viaWorkspaces.map((r) => r.id)])];
  }
  const people = await ctx.db
    .select({ userId: user.id, name: user.name, email: user.email })
    .from(user)
    .where(and(eq(user.orgId, actor.orgId), or(isNull(user.banned), eq(user.banned, false)), candidateIds ? inArray(user.id, candidateIds) : undefined))
    .orderBy(asc(user.name));

  const byEmail = people.filter((p) => p.email.toLowerCase() === wanted);
  const exact = people.filter((p) => p.name.toLowerCase() === wanted);
  const partial = people.filter((p) => p.name.toLowerCase().includes(wanted));
  const matches = byEmail.length > 0 ? byEmail : exact.length > 0 ? exact : partial;
  if (matches.length === 0) throw new AppError("VALIDATION", `No one whose leave you manage matches "${ref}"`);
  if (matches.length > 1) {
    const choices = matches.map((p) => `${p.name} <${p.email}>`).join(", ");
    throw new AppError("VALIDATION", `"${ref}" matches more than one person: use an email, one of ${choices}`);
  }
  return { userId: matches[0].userId, name: matches[0].name };
}

/** Today's plan for the person in `project` (the workspace's local date) with its entries as `KEY-12`, in plan order. */
export async function todaysPlanEntries(
  ctx: McpContext,
  project: ResolvedProject,
  now: Date,
): Promise<{ dayPlanId: string; entries: { entryId: string; ref: string }[] }> {
  const [plan] = await ctx.db
    .select({ id: dayPlans.id })
    .from(dayPlans)
    .where(and(eq(dayPlans.userId, ctx.actor.userId), eq(dayPlans.projectId, project.id), eq(dayPlans.date, localDate(project.ws, now))));
  if (!plan) throw new AppError("VALIDATION", `You have no plan for ${project.key} today`);
  const rows = await ctx.db
    .select({ entryId: planEntries.id, number: workItems.number })
    .from(planEntries)
    .innerJoin(workItems, eq(planEntries.workItemId, workItems.id))
    .where(eq(planEntries.dayPlanId, plan.id))
    .orderBy(asc(planEntries.position));
  return { dayPlanId: plan.id, entries: rows.map((r) => ({ entryId: r.entryId, ref: `${project.key}-${r.number}` })) };
}

/**
 * The plan's date and project key, and each entry's `KEY-12` and title, for the `submit_eod`
 * confirmation message (`ISSUES.md` M4). Call after `checkEod`, which checks the plan is the person's own.
 */
export async function eodPlanLabels(
  ctx: McpContext,
  dayPlanId: string,
): Promise<{ date: string; projectKey: string; entries: Map<string, { ref: string; title: string }> }> {
  const rows = await ctx.db
    .select({ entryId: planEntries.id, date: dayPlans.date, key: projects.key, number: workItems.number, title: workItems.title })
    .from(dayPlans)
    .innerJoin(projects, eq(dayPlans.projectId, projects.id))
    .leftJoin(planEntries, eq(planEntries.dayPlanId, dayPlans.id))
    .leftJoin(workItems, eq(planEntries.workItemId, workItems.id))
    .where(and(eq(dayPlans.id, dayPlanId), eq(dayPlans.orgId, ctx.actor.orgId)));
  const entries = new Map<string, { ref: string; title: string }>();
  for (const r of rows) if (r.entryId && r.number !== null) entries.set(r.entryId, { ref: `${r.key}-${r.number}`, title: r.title ?? "" });
  return { date: rows[0]?.date ?? "", projectKey: rows[0]?.key ?? "", entries };
}
