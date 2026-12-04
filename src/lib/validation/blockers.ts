import { z } from "zod";

const descriptionField = z.string().trim().min(1, "Description is required").max(1000, "Description is too long");

/**
 * `now` is never client-supplied (same reasoning as `day-plans.ts`/`eod.ts`'s schemas), so it's
 * split out here and omitted from `raiseBlockerActionSchema`, which is what the Server Action
 * validates; the action handler fills in `now: new Date()` itself.
 */
export const raiseBlockerSchema = z.object({
  workItemId: z.string(),
  description: descriptionField,
  now: z.date(),
});
export type RaiseBlockerInput = z.infer<typeof raiseBlockerSchema>;
export const raiseBlockerActionSchema = raiseBlockerSchema.omit({ now: true });

/** `now` split out the same way as `raiseBlockerSchema` above. */
export const resolveBlockerSchema = z.object({
  blockerId: z.string(),
  now: z.date(),
});
export type ResolveBlockerInput = z.infer<typeof resolveBlockerSchema>;
export const resolveBlockerActionSchema = resolveBlockerSchema.omit({ now: true });
