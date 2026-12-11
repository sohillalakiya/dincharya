import { z } from "zod";
import { createWorkItemSchema, requiredTagsField } from "@/lib/validation/work-items";

const todayNoteField = z.string().trim().max(2000, "Note is too long");

/**
 * `now` is never client-supplied (a client clock has no business deciding which day's plan an
 * entry lands in), so every schema below that needs it is split into this full shape — parsed by
 * the service function itself — and an `*ActionSchema` derived from it with `now` omitted, which
 * is what the Server Action validates; the action handler fills in `now: new Date()` itself.
 */
export const addEntrySchema = z.object({
  projectId: z.string(),
  workItemId: z.string(),
  todayNote: todayNoteField.nullish(),
  now: z.date(),
});
export type AddEntryInput = z.infer<typeof addEntrySchema>;
export const addEntryActionSchema = addEntrySchema.omit({ now: true });

export const removeEntrySchema = z.object({
  entryId: z.string(),
  now: z.date(),
});
export type RemoveEntryInput = z.infer<typeof removeEntrySchema>;
export const removeEntryActionSchema = removeEntrySchema.omit({ now: true });

export const reorderEntriesSchema = z.object({
  dayPlanId: z.string(),
  entryIds: z.array(z.string()).min(1),
  now: z.date(),
});
export type ReorderEntriesInput = z.infer<typeof reorderEntriesSchema>;
export const reorderEntriesActionSchema = reorderEntriesSchema.omit({ now: true });

export const setTodayNoteSchema = z.object({
  entryId: z.string(),
  todayNote: todayNoteField.nullable(),
  now: z.date(),
});
export type SetTodayNoteInput = z.infer<typeof setTodayNoteSchema>;
export const setTodayNoteActionSchema = setTodayNoteSchema.omit({ now: true });

export const setEntryDoneSchema = z.object({
  entryId: z.string(),
  done: z.boolean(),
  now: z.date(),
});
export type SetEntryDoneInput = z.infer<typeof setEntryDoneSchema>;
export const setEntryDoneActionSchema = setEntryDoneSchema.omit({ now: true });

export const submitPlanSchema = z.object({
  projectId: z.string(),
  now: z.date(),
  /** Set by the MCP `submit_plan` tool only, so the Board can print "via assistant" (`ISSUES.md` M3). */
  viaAssistant: z.boolean().optional(),
});
export type SubmitPlanInput = z.infer<typeof submitPlanSchema>;
export const submitPlanActionSchema = submitPlanSchema.omit({ now: true, viaAssistant: true });

export const markNoWorkSchema = z.object({
  projectId: z.string(),
  now: z.date(),
  /** Set by the MCP `mark_no_work` tool only (`ISSUES.md` M3). */
  viaAssistant: z.boolean().optional(),
});
export type MarkNoWorkInput = z.infer<typeof markNoWorkSchema>;
export const markNoWorkActionSchema = markNoWorkSchema.omit({ now: true, viaAssistant: true });

export const undoNoWorkSchema = z.object({
  projectId: z.string(),
  now: z.date(),
});
export type UndoNoWorkInput = z.infer<typeof undoNoWorkSchema>;
export const undoNoWorkActionSchema = undoNoWorkSchema.omit({ now: true });

/**
 * `searchPlannableItems` is a read, not a mutation, but it's still exposed to the client through a
 * Server Action (`searchPlannableItemsAction`, in `actions/day-plans.ts`) — no existing client
 * component calls a query function directly, they all go through `defineAction` (actor-loading +
 * error-mapping), so this reuses that same machinery rather than inventing a second calling
 * convention. `date` is not split out like `now` above: it's the plan date the picker already
 * received as a server-computed prop (not a client clock decision), just echoed back to scope the
 * "already in today's plan" exclusion.
 */
export const searchPlannableItemsSchema = z.object({
  projectId: z.string(),
  q: z.string(),
  date: z.string(),
});
export type SearchPlannableItemsInput = z.infer<typeof searchPlannableItemsSchema>;

/**
 * `createWorkItemSchema` (Task 4.1) minus `assigneeId` (meaningless here: `createAndPlanWorkItem`
 * always calls `createWorkItem` with `source: "today"`, which forces `assigneeId = actor.userId`
 * regardless of input) plus `now`, split out the same way `addEntry`'s `now` is above. No
 * `todayNote` field either — screens.md's "+ New work item" pop-up has only type/title/
 * description/estimate, no note field, so one isn't added here even though `addEntry` supports it.
 */
export const createAndPlanWorkItemSchema = createWorkItemSchema.omit({ assigneeId: true }).extend({ now: z.date() });
export type CreateAndPlanWorkItemInput = z.infer<typeof createAndPlanWorkItemSchema>;
export const createAndPlanWorkItemActionSchema = createAndPlanWorkItemSchema.omit({ now: true }).extend({ tags: requiredTagsField });
