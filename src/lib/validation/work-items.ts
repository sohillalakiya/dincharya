import { z } from "zod";
import { estimateDays } from "@/lib/estimate";

const typeField = z.enum(["task", "bug", "feature", "improvement", "research", "support"]);
const priorityField = z.enum(["high", "medium", "low"]);
const titleField = z.string().trim().min(1, "Title is required").max(200, "Title is too long");
const descriptionField = z
  .string()
  .trim()
  .min(1, "Description is required")
  .max(10000, "Description is too long");

export const createWorkItemSchema = z.object({
  projectId: z.string(),
  type: typeField,
  title: titleField,
  description: descriptionField,
  estimateDays,
  priority: priorityField.default("medium"),
  assigneeId: z.string().nullish(),
  /** Tag names to attach, saved in the same step as the item (`tag-names.ts` checks and dedupes them). */
  tags: z.array(z.string()).max(50).optional(),
});

export type CreateWorkItemInput = z.infer<typeof createWorkItemSchema>;

/**
 * Tags as the create forms send them: at least one non-blank name (user's call, 2026-12-08). Only
 * the Server Action schemas use it, so seeds and fixtures that call the services directly can still
 * make untagged items; editing an item's tags later may still leave it with none.
 */
export const requiredTagsField = z
  .array(z.string())
  .max(50)
  .refine((names) => names.some((n) => n.trim().length > 0), "Add at least one tag");

// No `estimateDays` in the shape: re-estimating is a separate flow (reEstimateSchema), so a stray
// estimateDays in the input is stripped rather than accepted here.
export const updateWorkItemSchema = z.object({
  id: z.string(),
  title: titleField.optional(),
  description: descriptionField.optional(),
  type: typeField.optional(),
  priority: priorityField.optional(),
  /** The item's full tag list, replacing the current one; left out = tags unchanged. */
  tags: z.array(z.string()).max(50).optional(),
});

export type UpdateWorkItemInput = z.infer<typeof updateWorkItemSchema>;

export const reEstimateSchema = z.object({
  workItemId: z.string(),
  newEstimateDays: estimateDays,
  reason: z.string().trim().min(1, "Reason is required").max(1000, "Reason is too long"),
});

export type ReEstimateInput = z.infer<typeof reEstimateSchema>;
