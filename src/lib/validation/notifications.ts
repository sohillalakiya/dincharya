import { z } from "zod";

export const markReadSchema = z.object({
  ids: z.array(z.uuid()).min(1).max(100),
});
export type MarkReadInput = z.infer<typeof markReadSchema>;

export const markAllReadSchema = z.object({});
