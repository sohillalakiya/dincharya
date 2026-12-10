import { z } from "zod";

/** `expiresInDays`: how long a new token lasts; `null` means it never expires. */
export const createApiTokenSchema = z.object({
  name: z.string().trim().min(1, "Give the token a name").max(60, "Name is too long"),
  expiresInDays: z.union([z.literal(30), z.literal(90), z.literal(365), z.null()]),
  now: z.date(),
});
export type CreateApiTokenInput = z.infer<typeof createApiTokenSchema>;
export const createApiTokenActionSchema = createApiTokenSchema.omit({ now: true });

export const revokeApiTokenSchema = z.object({
  id: z.uuid("Not found"),
  now: z.date(),
});
export const revokeApiTokenActionSchema = revokeApiTokenSchema.omit({ now: true });
