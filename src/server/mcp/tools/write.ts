import type { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";
import { estimateDays } from "@/lib/estimate";
import { requiredTagsField } from "@/lib/validation/work-items";
import { formatDateTime } from "@/lib/format";
import { raiseBlocker, resolveBlocker } from "@/server/services/blockers";
import {
  addEntry,
  createAndPlanWorkItem,
  markNoWork,
  removeEntry,
  setEntryDone,
  setTodayNote,
  submitPlan,
  undoNoWork,
} from "@/server/services/day-plans";
import { submitEod } from "@/server/services/eod";
import { addNote } from "@/server/services/work-item-notes";
import { createWorkItem } from "@/server/services/work-items";
import type { McpContext } from "../context";
import { entryIdsForPlan, resolveProject, resolveProjectMember, resolveTodaysEntry, resolveWorkItem } from "../refs";
import { defineTool } from "../tool";

// Each tool calls the service the matching Server Action calls, with the server clock, so every rule
// (permissions, visibility, edit windows, the day lock, a final EOD) is the app's own.

const WRITE = { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false } as const;

const projectField = z.string().min(1).describe('The project key, e.g. "WEB", or "workspace-slug/WEB".');
const itemField = z.string().min(1).describe('A work item reference: "WEB-12", or "workspace-slug/WEB-12".');
const newItemFields = {
  project: projectField,
  type: z.enum(["task", "bug", "feature", "improvement", "research", "support"]),
  title: z.string().describe("1-200 characters."),
  description: z.string().describe("1-10 000 characters: what the work is."),
  estimateDays: estimateDays.describe("Estimate in days: 0.5 to 60, in steps of 0.5."),
  priority: z.enum(["high", "medium", "low"]).optional().describe("Defaults to medium."),
  tags: requiredTagsField.describe("At least one tag name; a new name creates the tag in the workspace."),
};

/** The write tools: the daily cycle (plan, EOD), work items and notes, blockers. */
export function registerWriteTools(server: McpServer, ctx: McpContext): void {
  defineTool(
    server,
    ctx,
    "create_work_item",
    {
      title: "Create a work item",
      description:
        'Creates a work item in a project, as the Work items page does: visible to the project at once. assignee is "me", or a project member\'s email or name; left out, the item is unassigned (assignToMe: true is the older way to say "me"). Someone else as assignee is notified and offered the item on their Today. To create one and put it in today\'s plan, use create_and_plan_work_item instead.',
      inputSchema: z.object({
        ...newItemFields,
        assignee: z.string().min(1).optional().describe('"me", or a project member\'s email or name. Wins over assignToMe.'),
        assignToMe: z.boolean().optional(),
      }),
      annotations: WRITE,
    },
    async ({ project: ref, assignee, assignToMe, ...fields }) => {
      const project = await resolveProject(ctx, ref);
      const assigneeId = assignee
        ? (await resolveProjectMember(ctx, project, assignee)).userId
        : assignToMe
          ? ctx.actor.userId
          : null;
      const item = await createWorkItem(ctx.db, ctx.actor, {
        ...fields,
        projectId: project.id,
        assigneeId,
        source: "list",
      });
      return { created: `${project.key}-${item.number}`, workItemId: item.id };
    },
  );

  defineTool(
    server,
    ctx,
    "create_and_plan_work_item",
    {
      title: "Create a work item and plan it today",
      description:
        "Creates a work item assigned to you and adds it to today's plan for its project, as Today's New work item pop-up does. It stays private to you until it is in a submitted plan; if today's plan is already submitted, it joins it straight away.",
      inputSchema: z.object(newItemFields),
      annotations: WRITE,
    },
    async ({ project: ref, ...fields }, now) => {
      const project = await resolveProject(ctx, ref);
      const { item, entry } = await createAndPlanWorkItem(ctx.db, ctx.actor, { ...fields, projectId: project.id, now });
      return { created: `${project.key}-${item.number}`, workItemId: item.id, entryId: entry.id, dayPlanId: entry.dayPlanId };
    },
  );

  defineTool(
    server,
    ctx,
    "add_work_item_note",
    {
      title: "Add a note to a work item",
      description: "Adds a comment or a progress note to a work item. Its reporter and assignee are notified.",
      inputSchema: z.object({
        item: itemField,
        kind: z.enum(["comment", "progress"]),
        body: z.string().describe("1-5000 characters."),
      }),
      annotations: WRITE,
    },
    async ({ item: ref, kind, body }) => {
      const item = await resolveWorkItem(ctx, ref);
      const note = await addNote(ctx.db, ctx.actor, { workItemId: item.id, kind, body });
      return { item: item.ref, noteId: note.id, kind };
    },
  );

  defineTool(
    server,
    ctx,
    "add_plan_entry",
    {
      title: "Add a work item to today's plan",
      description:
        "Adds a work item to today's plan for its project. The item must be assigned to you or unassigned (planning it assigns it to you), open or in progress, and not already planned today. If today's plan is already submitted, the item joins it straight away.",
      inputSchema: z.object({ item: itemField, todayNote: z.string().max(2000).optional().describe("What you'll do on it today.") }),
      annotations: WRITE,
    },
    async ({ item: ref, todayNote }, now) => {
      const item = await resolveWorkItem(ctx, ref);
      const entry = await addEntry(ctx.db, ctx.actor, { projectId: item.project.id, workItemId: item.id, todayNote, now });
      return { item: item.ref, entryId: entry.id, dayPlanId: entry.dayPlanId };
    },
  );

  defineTool(
    server,
    ctx,
    "remove_plan_entry",
    {
      title: "Remove a work item from today's plan",
      description:
        "Takes a work item out of today's plan (the item itself stays). Not possible once the day's EOD is submitted. Removing the last item of a submitted plan puts the plan back to not submitted.",
      inputSchema: z.object({ item: itemField }),
      annotations: { ...WRITE, destructiveHint: true },
    },
    async ({ item: ref }, now) => {
      const entry = await resolveTodaysEntry(ctx, ref, now);
      await removeEntry(ctx.db, ctx.actor, { entryId: entry.entryId, now });
      return { removed: entry.ref };
    },
  );

  defineTool(
    server,
    ctx,
    "set_today_note",
    {
      title: "Set today's note on a planned item",
      description: "Sets (or, with an empty note, clears) what you plan to do today on a work item in today's plan.",
      inputSchema: z.object({ item: itemField, note: z.string().max(2000) }),
      annotations: { ...WRITE, idempotentHint: true },
    },
    async ({ item: ref, note }, now) => {
      const entry = await resolveTodaysEntry(ctx, ref, now);
      const trimmed = note.trim();
      await setTodayNote(ctx.db, ctx.actor, { entryId: entry.entryId, todayNote: trimmed ? trimmed : null, now });
      return { item: entry.ref, todayNote: trimmed || null };
    },
  );

  defineTool(
    server,
    ctx,
    "set_goal_done",
    {
      title: "Tick or untick Goal done",
      description:
        "Marks today's goal on a planned item as done (or not) during the day, as Today's Goal done tick does. It only pre-fills the EOD: the work item closes when the EOD says Done.",
      inputSchema: z.object({ item: itemField, done: z.boolean() }),
      annotations: { ...WRITE, idempotentHint: true },
    },
    async ({ item: ref, done }, now) => {
      const entry = await resolveTodaysEntry(ctx, ref, now);
      await setEntryDone(ctx.db, ctx.actor, { entryId: entry.entryId, done, now });
      return { item: entry.ref, goalDone: done };
    },
  );

  defineTool(
    server,
    ctx,
    "submit_plan",
    {
      title: "Submit today's plan",
      description:
        "Submits today's plan for a project (it needs at least one item). Leads then see it on the board; after plan-due it is marked late. Items added later join the submitted plan directly.",
      inputSchema: z.object({ project: projectField }),
      annotations: { ...WRITE, idempotentHint: true },
    },
    async ({ project: ref }, now) => {
      const project = await resolveProject(ctx, ref);
      const plan = await submitPlan(ctx.db, ctx.actor, { projectId: project.id, now, viaAssistant: true });
      return {
        project: `${project.wsSlug}/${project.key}`,
        dayPlanId: plan.id,
        submittedAt: formatDateTime(plan.planSubmittedAt ?? now, project.ws.timezone),
        late: plan.latePlan,
      };
    },
  );

  defineTool(
    server,
    ctx,
    "mark_no_work",
    {
      title: "No work on this project today",
      description:
        "Records that you have no work on a project today, so you aren't flagged as missing a plan or EOD there. Only for a plan with no items. It closes the day for that project; undo_no_work reopens it.",
      inputSchema: z.object({ project: projectField }),
      annotations: { ...WRITE, idempotentHint: true },
    },
    async ({ project: ref }, now) => {
      const project = await resolveProject(ctx, ref);
      const plan = await markNoWork(ctx.db, ctx.actor, { projectId: project.id, now, viaAssistant: true });
      return { project: `${project.wsSlug}/${project.key}`, dayPlanId: plan.id, noWork: true };
    },
  );

  defineTool(
    server,
    ctx,
    "undo_no_work",
    {
      title: "Undo no work today",
      description: "Reopens today's plan for a project that was marked no work, so items can be planned again. Nothing happens if it wasn't marked.",
      inputSchema: z.object({ project: projectField }),
      annotations: { ...WRITE, idempotentHint: true },
    },
    async ({ project: ref }, now) => {
      const project = await resolveProject(ctx, ref);
      const plan = await undoNoWork(ctx.db, ctx.actor, { projectId: project.id, now });
      return { project: `${project.wsSlug}/${project.key}`, dayPlanId: plan.id, noWork: plan.noWork };
    },
  );

  defineTool(
    server,
    ctx,
    "submit_eod",
    {
      title: "Submit the end-of-day update",
      description:
        "Submits the EOD update for one day plan (dayPlanId from get_today: today's, or yesterdayEodPending's). Give every entry a status: done (closes the work item), partial or not_done (both need a note). An item over estimate needs an overrunReason, and, unless done, a newEstimateDays above its days worked. FINAL: it cannot be changed afterwards, so confirm the statuses and notes with the person before calling.",
      inputSchema: z.object({
        dayPlanId: z.string().min(1),
        rows: z
          .array(
            z.object({
              entry: z.string().min(1).describe('The entry: "WEB-12", or its entryId from get_today.'),
              status: z.enum(["done", "partial", "not_done"]),
              note: z.string().max(1000).optional(),
              overrunReason: z.string().max(1000).optional(),
              newEstimateDays: estimateDays.optional(),
            }),
          )
          .min(1),
      }),
      annotations: { ...WRITE, destructiveHint: true },
    },
    async ({ dayPlanId, rows }, now) => {
      const ids = await entryIdsForPlan(ctx, dayPlanId, rows.map((r) => r.entry));
      const plan = await submitEod(ctx.db, ctx.actor, {
        dayPlanId,
        rows: rows.map(({ entry, ...row }) => ({ ...row, entryId: ids.get(entry)! })),
        now,
        viaAssistant: true,
      });
      return { dayPlanId: plan.id, date: plan.date, eodSubmitted: true, late: plan.lateEod };
    },
  );

  defineTool(
    server,
    ctx,
    "raise_blocker",
    {
      title: "Raise a blocker",
      description: "Raises a blocker on a work item. The project's leads are alerted at once. It stays open until resolved.",
      inputSchema: z.object({ item: itemField, description: z.string().describe("1-1000 characters: what is blocking the work.") }),
      annotations: WRITE,
    },
    async ({ item: ref, description }, now) => {
      const item = await resolveWorkItem(ctx, ref);
      const blocker = await raiseBlocker(ctx.db, ctx.actor, { workItemId: item.id, description, now });
      return { item: item.ref, blockerId: blocker.id };
    },
  );

  defineTool(
    server,
    ctx,
    "resolve_blocker",
    {
      title: "Resolve a blocker",
      description:
        "Resolves an open blocker (blockerId from get_work_item or get_board_day). Its raiser can resolve their own; leads and admins can resolve any in their projects.",
      inputSchema: z.object({ blockerId: z.string().min(1) }),
      annotations: { ...WRITE, idempotentHint: true },
    },
    async ({ blockerId }, now) => {
      const blocker = await resolveBlocker(ctx.db, ctx.actor, { blockerId, now });
      return { blockerId: blocker.id, resolved: true };
    },
  );
}
