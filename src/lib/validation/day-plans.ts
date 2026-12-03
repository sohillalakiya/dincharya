import { z } from "zod";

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
});
export type ReorderEntriesInput = z.infer<typeof reorderEntriesSchema>;

export const setTodayNoteSchema = z.object({
  entryId: z.string(),
  todayNote: todayNoteField.nullable(),
});
export type SetTodayNoteInput = z.infer<typeof setTodayNoteSchema>;

export const setEntryDoneSchema = z.object({
  entryId: z.string(),
  done: z.boolean(),
});
export type SetEntryDoneInput = z.infer<typeof setEntryDoneSchema>;

export const submitPlanSchema = z.object({
  projectId: z.string(),
  now: z.date(),
});
export type SubmitPlanInput = z.infer<typeof submitPlanSchema>;
export const submitPlanActionSchema = submitPlanSchema.omit({ now: true });

export const markNoWorkSchema = z.object({
  projectId: z.string(),
  now: z.date(),
});
export type MarkNoWorkInput = z.infer<typeof markNoWorkSchema>;
export const markNoWorkActionSchema = markNoWorkSchema.omit({ now: true });

export const undoNoWorkSchema = z.object({
  projectId: z.string(),
  now: z.date(),
});
export type UndoNoWorkInput = z.infer<typeof undoNoWorkSchema>;
export const undoNoWorkActionSchema = undoNoWorkSchema.omit({ now: true });
