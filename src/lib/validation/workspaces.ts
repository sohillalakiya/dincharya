import { z } from "zod";
import { isValidSlug } from "@/lib/slug";

const timeSchema = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Must be HH:mm (24-hour)");

function isValidTimezone(tz: string): boolean {
  try {
    new Intl.DateTimeFormat(undefined, { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

// Optional, not `.default()`: defaults are applied in the service once resolved, after the
// plan-due/EOD-due comparison (which needs the resolved values, not the merely-present ones). This
// also keeps the schema's inferred type usable from the client with the schedule fields omitted —
// `defineAction` types its input as the schema's output, where `.default()` fields are required.
const scheduleFields = {
  timezone: z.string().refine(isValidTimezone, "Invalid timezone").optional(),
  workingDays: z
    .array(z.number().int().min(1).max(7))
    .min(1, "At least one working day is required")
    .max(7)
    .refine((days) => new Set(days).size === days.length, "Working days must not repeat")
    .optional(),
  planDueTime: timeSchema.optional(),
  eodDueTime: timeSchema.optional(),
};

const nameField = z.string().trim().min(1, "Name is required").max(100, "Name is too long");

export const createWorkspaceSchema = z.object({
  name: nameField,
  slug: z.string().refine(isValidSlug, "Use 2-40 lowercase letters, digits or hyphens"),
  ...scheduleFields,
});

export type CreateWorkspaceInput = z.infer<typeof createWorkspaceSchema>;

// No `slug` field: the slug is immutable after creation, so it can never be set through this schema
// regardless of what a caller's input object happens to carry (Zod strips unknown keys by default).
export const updateWorkspaceSchema = z.object({
  workspaceId: z.string(),
  name: nameField,
  ...scheduleFields,
});

export type UpdateWorkspaceInput = z.infer<typeof updateWorkspaceSchema>;
