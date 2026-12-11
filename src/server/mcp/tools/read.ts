import type { McpServer } from "@modelcontextprotocol/server";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { ASSIGNEE_MINE, ASSIGNEE_NONE } from "@/lib/links";
import { getBoardDay } from "@/server/board/day";
import { user, workItemStatusEnum, workItemTypeEnum, workItemPriorityEnum } from "@/server/db/schema";
import { searchPlannableItems } from "@/server/queries/plannable";
import { getTodayView } from "@/server/queries/today";
import { getWorkItemDetail, listWorkItems } from "@/server/queries/work-items";
import { listLeaveFor } from "@/server/services/leave";
import { localDate } from "@/server/time";
import type { McpContext } from "../context";
import { formatBoardDay, formatPlannable, formatToday, formatWorkItem, formatWorkItemList } from "../format";
import { listVisibleProjects, parseItemRef, resolveLeavePerson, resolveProject } from "../refs";
import { defineTool } from "../tool";

const READ_ONLY = { readOnlyHint: true, openWorldHint: false } as const;

const projectField = z
  .string()
  .min(1)
  .describe('The project key, e.g. "WEB", or "workspace-slug/WEB" when the key is in several of your workspaces.');
const dateField = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use yyyy-MM-dd")
  .describe("A date as yyyy-MM-dd, in the workspace's own calendar.");

/** The read-only tools: who am I, my day, work items and the project board. Each sees only what the person sees in the app. */
export function registerReadTools(server: McpServer, ctx: McpContext): void {
  defineTool(
    server,
    ctx,
    "whoami",
    {
      title: "Who am I",
      description:
        "Your name and email, and the workspaces and projects you belong to with your role in each and today's date there. Call this first to learn the project keys the other tools take.",
      inputSchema: z.object({}),
      annotations: READ_ONLY,
    },
    async (_input, now) => {
      const [me] = await ctx.db.select({ name: user.name, email: user.email }).from(user).where(eq(user.id, ctx.actor.userId));
      const projects = await listVisibleProjects(ctx);
      const bySlug = new Map<string, typeof projects>();
      for (const p of projects) bySlug.set(p.wsSlug, [...(bySlug.get(p.wsSlug) ?? []), p]);
      return {
        name: me?.name,
        email: me?.email,
        isSuperAdmin: ctx.actor.isSuperAdmin,
        workspaces: [...bySlug.entries()].map(([slug, ps]) => ({
          workspace: slug,
          role: ctx.actor.workspaceRoles[ps[0].workspaceId] ?? null,
          timezone: ps[0].ws.timezone,
          today: localDate(ps[0].ws, now),
          planDue: ps[0].ws.planDueTime,
          eodDue: ps[0].ws.eodDueTime,
          projects: ps.map((p) => ({ project: `${slug}/${p.key}`, key: p.key, name: p.name, role: ctx.actor.projectRoles[p.id] ?? null })),
        })),
      };
    },
  );

  defineTool(
    server,
    ctx,
    "get_today",
    {
      title: "My day",
      description:
        "Your day in every project, as Today shows it: the plan's state (not_started, draft, plan_submitted, plan_submitted_late, no_work, eod_submitted), the plan's entries with their status and notes, suggestions carried over from the previous working day, your open items not yet planned, and a pending EOD for the previous working day. Pass a past date to read that day instead (read-only).",
      inputSchema: z.object({ date: dateField.optional() }),
      annotations: READ_ONLY,
    },
    async ({ date }, now) => formatToday(await getTodayView(ctx.db, ctx.actor, now, date ? { date } : {})),
  );

  defineTool(
    server,
    ctx,
    "list_work_items",
    {
      title: "List work items",
      description:
        "Work items of one project, newest first, as the Work items list shows them. By default only open and in-progress items, and only those you can see (a member sees items assigned to them, reported by them, or unassigned).",
      inputSchema: z.object({
        project: projectField,
        status: z.array(z.enum(workItemStatusEnum.enumValues)).optional().describe("Defaults to open and in_progress."),
        assignee: z
          .enum(["me", "unassigned", "me_and_unassigned"])
          .optional()
          .describe("Only items assigned to you, unassigned ones, or both. Omit for every item you can see."),
        type: z.array(z.enum(workItemTypeEnum.enumValues)).optional(),
        priority: z.array(z.enum(workItemPriorityEnum.enumValues)).optional(),
        overEstimateOnly: z.boolean().optional(),
        limit: z.number().int().min(1).max(200).optional().describe("At most this many items (default 50)."),
      }),
      annotations: READ_ONLY,
    },
    async (input) => {
      const project = await resolveProject(ctx, input.project);
      const assigneeId =
        input.assignee === "me" ? ctx.actor.userId : input.assignee === "unassigned" ? ASSIGNEE_NONE : input.assignee === "me_and_unassigned" ? ASSIGNEE_MINE : undefined;
      const rows = await listWorkItems(ctx.db, ctx.actor, project.id, {
        statuses: input.status,
        assigneeId,
        types: input.type,
        priorities: input.priority,
        overEstimateOnly: input.overEstimateOnly,
      });
      return { project: `${project.wsSlug}/${project.key}`, ...formatWorkItemList(project.key, rows, input.limit ?? 50) };
    },
  );

  defineTool(
    server,
    ctx,
    "search_plannable_items",
    {
      title: "Search items to plan",
      description:
        "Work items you could add to today's plan in a project: assigned to you or unassigned, open or in progress, not already in today's plan. The query matches WEB-12, a bare number, a word of the title, or a tag name. At most 20 results.",
      inputSchema: z.object({ project: projectField, query: z.string().min(1).describe("What to look for.") }),
      annotations: READ_ONLY,
    },
    async ({ project: ref, query }, now) => {
      const project = await resolveProject(ctx, ref);
      const items = await searchPlannableItems(ctx.db, ctx.actor, { projectId: project.id, q: query, date: localDate(project.ws, now) });
      return { project: `${project.wsSlug}/${project.key}`, ...formatPlannable(project.key, items) };
    },
  );

  defineTool(
    server,
    ctx,
    "get_work_item",
    {
      title: "Work item details",
      description:
        "One work item in full: description, status, estimate and days worked, tags, blockers, its daily log (who planned it on which day and how it went) and its notes (the last 30 of each).",
      inputSchema: z.object({
        item: z.string().min(1).describe('A work item reference: "WEB-12", or "workspace-slug/WEB-12".'),
      }),
      annotations: READ_ONLY,
    },
    async ({ item }, now) => {
      const ref = parseItemRef(item);
      const project = await resolveProject(ctx, ref.project);
      const detail = await getWorkItemDetail(ctx.db, ctx.actor, project.wsSlug, project.key, ref.number, now);
      return formatWorkItem(project.key, detail, project.ws.timezone);
    },
  );

  defineTool(
    server,
    ctx,
    "get_board_day",
    {
      title: "Project board for a day",
      description:
        "The project board's Day tab for one date: each member's plan and EOD state, their entries with notes, items over estimate and open blockers. A member sees only their own row; leads and admins see everyone. Defaults to today.",
      inputSchema: z.object({
        project: projectField,
        date: dateField.optional(),
        member: z.string().optional().describe("Only members whose name contains this text."),
      }),
      annotations: READ_ONLY,
    },
    async ({ project: ref, date, member }, now) => {
      const project = await resolveProject(ctx, ref);
      const board = formatBoardDay(project.key, await getBoardDay(ctx.db, ctx.actor, { wsSlug: project.wsSlug, key: project.key, date, now }));
      const needle = member?.trim().toLowerCase();
      return {
        project: `${project.wsSlug}/${project.key}`,
        ...board,
        members: needle ? board.members.filter((m) => m.name.toLowerCase().includes(needle)) : board.members,
      };
    },
  );

  defineTool(
    server,
    ctx,
    "list_leave",
    {
      title: "List leave",
      description:
        'Lists the leave recorded for you, or for someone whose leave you manage as a lead or workspace admin: each date and whether it is the full day, morning (am) or afternoon (pm), latest first.',
      inputSchema: z.object({
        person: z.string().min(1).optional().describe('"me" (the default), or the email or name of someone whose leave you manage.'),
        from: dateField.optional().describe("Only leave on or after this date, yyyy-MM-dd."),
        to: dateField.optional().describe("Only leave on or before this date, yyyy-MM-dd."),
      }),
      annotations: READ_ONLY,
    },
    async ({ person, from, to }) => {
      const who = await resolveLeavePerson(ctx, person);
      const rows = await listLeaveFor(ctx.db, ctx.actor, who.userId, { from, to });
      return { person: who.name, leave: rows.map((r) => ({ date: r.date, part: r.part })) };
    },
  );
}
