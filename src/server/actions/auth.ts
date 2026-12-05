"use server";

import { headers } from "next/headers";
import { APIError } from "better-auth";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { auth } from "../auth";
import { defineAction } from "../action";
import { db } from "../db";
import { user } from "../db/schema";
import { fail, ok } from "../result";

const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1),
    newPassword: z.string().min(10, "Password must be at least 10 characters"),
    confirm: z.string(),
  })
  .refine((data) => data.newPassword !== data.currentPassword, {
    message: "New password must be different from the current password",
    path: ["newPassword"],
  })
  .refine((data) => data.newPassword === data.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });

export const changePassword = defineAction(
  changePasswordSchema,
  async (actor, input) => {
    try {
      await auth.api.changePassword({
        body: { currentPassword: input.currentPassword, newPassword: input.newPassword },
        headers: await headers(),
      });
    } catch (error) {
      // Better Auth's changePassword also throws APIError for PASSWORD_TOO_SHORT/TOO_LONG and a
      // stale-session UNAUTHORIZED; only INVALID_PASSWORD means the current password was wrong.
      if (error instanceof APIError && error.body?.code === "INVALID_PASSWORD") {
        return fail("VALIDATION", "Current password is incorrect", {
          currentPassword: ["Current password is incorrect"],
        });
      }
      throw error;
    }

    // changePassword only rotates the account's password hash; it does not touch mustChangePassword.
    await db.update(user).set({ mustChangePassword: false }).where(eq(user.id, actor.userId));

    // The form goes on to /today itself, with a full page load (see change-password/form.tsx).
    return ok(null);
  },
  { allowMustChangePassword: true },
);
