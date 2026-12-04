import { z } from "zod";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

/** `DATE_RE`-shaped, but also a real calendar date (rejects e.g. `2026-02-30`, which Postgres's `date` type would otherwise 500 on). */
function isRealDate(d: string): boolean {
  const dt = new Date(`${d}T00:00:00Z`);
  return !Number.isNaN(dt.getTime()) && dt.toISOString().slice(0, 10) === d;
}

const dateField = z.string().regex(DATE_RE, "Invalid date").refine(isRealDate, "Invalid date");
const nameField = z.string().trim().min(1, "Name is required").max(100, "Name is too long");

export const addHolidaySchema = z.object({
  workspaceId: z.string(),
  date: dateField,
  name: nameField,
});
export type AddHolidayInput = z.infer<typeof addHolidaySchema>;

export const removeHolidaySchema = z.object({
  holidayId: z.string(),
});
export type RemoveHolidayInput = z.infer<typeof removeHolidaySchema>;
