import { inputRequired, inputResponse, type McpServer } from "@modelcontextprotocol/server";
import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { estimateDays } from "@/lib/estimate";
import { requiredTagsField } from "@/lib/validation/work-items";
import { formatDateTime, formatDay } from "@/lib/format";
import { leaves } from "@/server/db/schema";
import { AppError } from "@/server/result";
import { raiseBlocker, resolveBlocker } from "@/server/services/blockers";
import {
  addEntry,
  createAndPlanWorkItem,
  markNoWork,
  removeEntry,
  reorderEntries,
  setEntryDone,
  setTodayNote,
  submitPlan,
  undoNoWork,
} from "@/server/services/day-plans";
import { checkEod, submitEod } from "@/server/services/eod";
import { addLeave, removeLeave } from "@/server/services/leave";
import { addNote, reEstimate } from "@/server/services/work-item-notes";
import { changeAssignee, changeStatus, createWorkItem, updateWorkItem } from "@/server/services/work-items";
import type { McpContext } from "../context";
import {
  entryIdsForPlan,
  eodPlanLabels,
  resolveLeavePerson,
  resolveProject,
  resolveProjectMember,
  resolveTodaysEntry,
  resolveWorkItem,
  todaysPlanEntries,
} from "../refs";
import { canConfirm, defineTool, NotConfirmed } from "../tool";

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

const leaveDateField = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use yyyy-MM-dd")
  .describe("The leave date, yyyy-MM-dd.");
const personField = z
  .string()
  .min(1)
  .optional()
  .describe('Whose leave: "me" (the default), or the email or name of someone whose leave you manage (members of projects you lead, or of workspaces you administer).');

/** The one field of `submit_eod`'s confirmation form (M4). */
const EOD_CONFIRM_SCHEMA = z.object({ confirm: z.boolean().describe("Submit this EOD now. It can't be changed afterwards.") });

/** A note or reason cut for the confirmation message. */
function clip(text: string, max = 80): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat;
}

/** The write tools: the daily cycle (plan, EOD), work items and notes, blockers, leave. */
export function registerWriteTools(server: McpServer, ctx: McpContext): void {
  /** What the person is asked to confirm: the day, then one line per row with its status, note and any overrun. */
  async function eodConfirmMessage(
    dayPlanId: string,
    rows: { entryId: string; status: string; note?: string; overrunReason?: string; newEstimateDays?: number }[],
  ): Promise<string> {
    const plan = await eodPlanLabels(ctx, dayPlanId);
    const lines = rows.map((row) => {
      const label = plan.entries.get(row.entryId);
      const parts = [`- ${label ? `${label.ref} ${label.title}` : row.entryId}: ${row.status.replace("_", " ")}`];
      if (row.note) parts.push(`"${clip(row.note)}"`);
      if (row.overrunReason) parts.push(`overrun: "${clip(row.overrunReason)}"`);
      if (row.newEstimateDays !== undefined && row.status !== "done") parts.push(`new estimate ${row.newEstimateDays}d`);
      return parts.join(" · ");
    });
    return [`Submit your EOD for ${plan.projectKey} on ${formatDay(plan.date)}? It's final.`, ...lines].join("\n");
  }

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
        "Submits the EOD update for one day plan (dayPlanId from get_today: today's, or yesterdayEodPending's). Give every entry a status: done (closes the work item), partial or not_done (both need a note). An item over estimate needs an overrunReason, and, unless done, a newEstimateDays above its days worked. FINAL: it cannot be changed afterwards, so confirm the statuses and notes with the person before calling. Clients that support confirmation forms also show the person the rows to confirm; if they decline, nothing is saved (NOT_CONFIRMED).",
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
    async ({ dayPlanId, rows }, now, sdk) => {
      const ids = await entryIdsForPlan(ctx, dayPlanId, rows.map((r) => r.entry));
      const input = { dayPlanId, rows: rows.map(({ entry, ...row }) => ({ ...row, entryId: ids.get(entry)! })), now, viaAssistant: true };
      // Every check first, so the person never confirms an EOD that would then be refused.
      await checkEod(ctx.db, ctx.actor, input);

      // The person's answer, when the client is retrying after the confirmation form (M4).
      const answer = inputResponse(sdk.mcpReq.inputResponses, "confirm");
      if (answer.kind === "elicit") {
        if (answer.action === "cancel") throw new NotConfirmed("The confirmation was dismissed. Nothing was saved.");
        if (answer.action !== "accept" || answer.content?.confirm !== true) {
          throw new NotConfirmed("The person declined. Nothing was saved: ask them what to change.");
        }
      } else if (canConfirm(sdk)) {
        return inputRequired({
          inputRequests: {
            confirm: inputRequired.elicit({ message: await eodConfirmMessage(dayPlanId, input.rows), requestedSchema: EOD_CONFIRM_SCHEMA }),
          },
        });
      }

      const plan = await submitEod(ctx.db, ctx.actor, input);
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

  // Member-level actions that were only in the app (ISSUES.md M5, 2026-12-11). Each calls the
  // service its Server Action calls, so the app's permission rules apply unchanged.

  defineTool(
    server,
    ctx,
    "reorder_plan",
    {
      title: "Reorder today's plan",
      description:
        "Puts today's plan for a project in a new order. List every item in the plan exactly once, in the order you want. Not possible once the day's EOD is submitted or the day is locked.",
      inputSchema: z.object({ project: projectField, items: z.array(itemField).min(1).describe("Every planned item, in the new order.") }),
      annotations: { ...WRITE, idempotentHint: true },
    },
    async ({ project: ref, items }, now) => {
      const project = await resolveProject(ctx, ref);
      const plan = await todaysPlanEntries(ctx, project, now);
      const byRef = new Map(plan.entries.map((e) => [e.ref, e.entryId]));
      const wanted = items.map((i) => i.trim().replace(/^[a-z0-9-]+\//i, "").toUpperCase());
      const unknown = wanted.filter((r) => !byRef.has(r));
      if (unknown.length > 0) throw new AppError("VALIDATION", `Not in today's ${project.key} plan: ${unknown.join(", ")}`);
      const missing = plan.entries.map((e) => e.ref).filter((r) => !wanted.includes(r));
      if (missing.length > 0 || new Set(wanted).size !== wanted.length) {
        throw new AppError("VALIDATION", `List every planned item once. Today's plan has: ${plan.entries.map((e) => e.ref).join(", ")}`);
      }
      await reorderEntries(ctx.db, ctx.actor, { dayPlanId: plan.dayPlanId, entryIds: wanted.map((r) => byRef.get(r)!), now });
      return { project: `${project.wsSlug}/${project.key}`, order: wanted };
    },
  );

  defineTool(
    server,
    ctx,
    "change_status",
    {
      title: "Change a work item's status",
      description:
        "Starts a work item (in_progress), marks it done, or reopens a done one (it goes back to in progress, or open if it was never planned). Allowed for its reporter or assignee, anyone when it is unassigned, and the project's leads. A cancelled item must be un-cancelled in the app first.",
      inputSchema: z.object({ item: itemField, to: z.enum(["in_progress", "done", "reopen"]) }),
      annotations: { ...WRITE, idempotentHint: true },
    },
    async ({ item: ref, to }) => {
      const item = await resolveWorkItem(ctx, ref);
      const row = await changeStatus(ctx.db, ctx.actor, { id: item.id, to });
      return { item: item.ref, status: row.status };
    },
  );

  defineTool(
    server,
    ctx,
    "change_assignee",
    {
      title: "Change a work item's assignee",
      description:
        'Assigns a work item to an active member of its project ("me", their email or name), or unassigns it with null. Allowed for its reporter or assignee, anyone when it is unassigned, and the project\'s leads. Someone else is notified and offered the item on their Today.',
      inputSchema: z.object({ item: itemField, assignee: z.string().min(1).nullable().describe('"me", a member\'s email or name, or null to unassign.') }),
      annotations: WRITE,
    },
    async ({ item: ref, assignee }) => {
      const item = await resolveWorkItem(ctx, ref);
      const member = assignee === null ? null : await resolveProjectMember(ctx, item.project, assignee);
      await changeAssignee(ctx.db, ctx.actor, { id: item.id, assigneeId: member?.userId ?? null });
      return { item: item.ref, assignee: member?.name ?? null };
    },
  );

  defineTool(
    server,
    ctx,
    "edit_work_item",
    {
      title: "Edit a work item",
      description:
        "Changes a work item's title, description, type, priority or tags; give only what changes. Tags replace the item's whole tag list (a new name creates the tag). Allowed for its reporter and the project's leads. To change the estimate, use re_estimate.",
      inputSchema: z.object({
        item: itemField,
        title: z.string().optional().describe("1-200 characters."),
        description: z.string().optional().describe("1-10 000 characters."),
        type: newItemFields.type.optional(),
        priority: z.enum(["high", "medium", "low"]).optional(),
        tags: z.array(z.string()).max(50).optional().describe("The full new list of tag names."),
      }),
      annotations: { ...WRITE, idempotentHint: true },
    },
    async ({ item: ref, ...changes }) => {
      const item = await resolveWorkItem(ctx, ref);
      if (Object.values(changes).every((v) => v === undefined)) throw new AppError("VALIDATION", "Give at least one field to change");
      await updateWorkItem(ctx.db, ctx.actor, { id: item.id, ...changes });
      return { item: item.ref, changed: Object.keys(changes).filter((k) => changes[k as keyof typeof changes] !== undefined) };
    },
  );

  defineTool(
    server,
    ctx,
    "re_estimate",
    {
      title: "Re-estimate a work item",
      description:
        "Sets a new estimate in days, with the reason (kept as a re-estimate note; the reporter and assignee are notified). It can't go below the days already worked. Allowed for its reporter or assignee and the project's leads.",
      inputSchema: z.object({
        item: itemField,
        estimateDays: estimateDays.describe("The new estimate: 0.5 to 60, in steps of 0.5."),
        reason: z.string().describe("Why the estimate changes, 1-1000 characters."),
      }),
      annotations: WRITE,
    },
    async ({ item: ref, estimateDays: newEstimateDays, reason }) => {
      const item = await resolveWorkItem(ctx, ref);
      const row = await reEstimate(ctx.db, ctx.actor, { workItemId: item.id, newEstimateDays, reason });
      return { item: item.ref, estimateDays: row.estimateDays };
    },
  );

  defineTool(
    server,
    ctx,
    "record_leave",
    {
      title: "Record leave",
      description:
        "Records a day's leave (full day, or the morning or afternoon) for you or, as a lead or workspace admin, for someone in your projects or workspaces. On leave, no plan or EOD is expected. One leave per person and date.",
      inputSchema: z.object({ date: leaveDateField, part: z.enum(["full", "am", "pm"]).describe("full, am or pm."), person: personField }),
      annotations: WRITE,
    },
    async ({ date, part, person }) => {
      const who = await resolveLeavePerson(ctx, person);
      const leave = await addLeave(ctx.db, ctx.actor, { userId: who.userId, date, part });
      return { person: who.name, date: leave.date, part: leave.part };
    },
  );

  defineTool(
    server,
    ctx,
    "remove_leave",
    {
      title: "Remove leave",
      description:
        "Removes the leave recorded on a date. Your own leave can be removed for today or later; a lead or workspace admin can remove anyone's they manage, past dates included.",
      inputSchema: z.object({ date: leaveDateField, person: personField }),
      annotations: { ...WRITE, destructiveHint: true },
    },
    async ({ date, person }, now) => {
      const who = await resolveLeavePerson(ctx, person);
      const [leave] = await ctx.db
        .select({ id: leaves.id })
        .from(leaves)
        .where(and(eq(leaves.userId, who.userId), eq(leaves.date, date), eq(leaves.orgId, ctx.actor.orgId)));
      if (!leave) throw new AppError("NOT_FOUND", `No leave recorded for ${who.name} on ${date}`);
      await removeLeave(ctx.db, ctx.actor, { leaveId: leave.id, now });
      return { person: who.name, removed: date };
    },
  );
}
