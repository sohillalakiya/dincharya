import { z } from "zod";
import { estimateDays } from "@/lib/estimate";

/**
 * Shape only — no business rules. "Note required for partial/not_done", the overrun fields'
 * requiredness, and first-submit-vs-edit all depend on DB state (the day plan's actual entries,
 * days worked, over-estimate) that Zod can't see, so those live in `submitEod` itself (see R5 in
 * the sprint's common-context).
 */
export const eodRowSchema = z.object({
  entryId: z.string(),
  // `done` also closes the work item (see `submitEod`); there is no separate "item complete" flag.
  status: z.enum(["done", "partial", "not_done"], { message: "Pick a status" }),
  note: z.string().trim().max(1000, "Note is too long").nullish(),
  overrunReason: z.string().trim().max(1000, "Reason is too long").optional(),
  newEstimateDays: estimateDays.optional(),
});
export type EodRowInput = z.infer<typeof eodRowSchema>;

/**
 * `now` is never client-supplied (same reasoning as `day-plans.ts`'s schemas), so it's split out
 * here and omitted from `submitEodActionSchema`, which is what the Server Action validates; the
 * action handler fills in `now: new Date()` itself.
 */
export const submitEodSchema = z.object({
  dayPlanId: z.string(),
  rows: z.array(eodRowSchema).min(1),
  now: z.date(),
  /** Set by the MCP `submit_eod` tool only, so the Board can print "via assistant" (`ISSUES.md` M3). */
  viaAssistant: z.boolean().optional(),
});
export type SubmitEodInput = z.infer<typeof submitEodSchema>;
export const submitEodActionSchema = submitEodSchema.omit({ now: true, viaAssistant: true });
