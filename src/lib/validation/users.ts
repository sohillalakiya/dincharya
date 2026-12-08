import { z } from "zod";

/** A person's display name: trimmed, 1-100 characters. Shared by creating users and renaming yourself. */
export const userNameSchema = z.string().trim().min(1, "Name is required").max(100, "Name is too long");

/** Renaming yourself (user's call, 2026-12-08): only the name; email is never changed from the app. */
export const updateMyNameSchema = z.object({ name: userNameSchema });
export type UpdateMyNameInput = z.infer<typeof updateMyNameSchema>;
