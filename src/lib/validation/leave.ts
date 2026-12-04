import { z } from "zod";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** `DATE_RE`-shaped, but also a real calendar date (rejects e.g. `2026-02-30`, which Postgres's `date` type would otherwise 500 on). */
function isRealDate(d: string): boolean {
  const dt = new Date(`${d}T00:00:00Z`);
  return !Number.isNaN(dt.getTime()) && dt.toISOString().slice(0, 10) === d;
}

const dateField = z.string().regex(DATE_RE, "Invalid date").refine(isRealDate, "Invalid date");

export const addLeaveSchema = z.object({
  userId: z.string(),
  date: dateField,
  part: z.enum(["full", "am", "pm"]),
});
export type AddLeaveInput = z.infer<typeof addLeaveSchema>;

/**
 * `now` is never client-supplied (same reasoning as `day-plans.ts`/`eod.ts`'s schemas): the
 * self-removal date floor needs the real clock, not whatever the client claims. Split out here and
 * omitted from `removeLeaveActionSchema`, which is what the Server Action validates; the action
 * handler fills in `now: new Date()` itself.
 */
export const removeLeaveSchema = z.object({
  leaveId: z.string(),
  now: z.date(),
});
export type RemoveLeaveInput = z.infer<typeof removeLeaveSchema>;
export const removeLeaveActionSchema = removeLeaveSchema.omit({ now: true });
