"use server";

import { z } from "zod";
import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { createWsAdmin, deactivateUser, reactivateUser, resetPassword, setWorkspaceRole } from "../services/users";

const createWsAdminSchema = z.object({
  workspaceId: z.string(),
  name: z.string().trim().min(1, "Name is required"),
  email: z.string().email(),
  tempPassword: z.string().min(10, "Password must be at least 10 characters"),
});

export const createWsAdminAction = defineAction(createWsAdminSchema, async (actor, input) => {
  const result = await createWsAdmin(db, actor, input);
  return ok(result);
});

const setWorkspaceRoleSchema = z.object({
  workspaceId: z.string(),
  userId: z.string(),
  role: z.enum(["admin", "member"]),
});

export const setWorkspaceRoleAction = defineAction(setWorkspaceRoleSchema, async (actor, input) => {
  await setWorkspaceRole(db, actor, input);
  return ok(null);
});

const resetPasswordSchema = z.object({
  userId: z.string(),
  newPassword: z.string().min(10, "Password must be at least 10 characters"),
});

export const resetPasswordAction = defineAction(resetPasswordSchema, async (actor, input) => {
  await resetPassword(db, actor, input);
  return ok(null);
});

const userIdSchema = z.object({ userId: z.string() });

export const deactivateUserAction = defineAction(userIdSchema, async (actor, input) => {
  await deactivateUser(db, actor, input);
  return ok(null);
});

export const reactivateUserAction = defineAction(userIdSchema, async (actor, input) => {
  await reactivateUser(db, actor, input);
  return ok(null);
});
