"use server";

import { z } from "zod";
import { userNameSchema } from "@/lib/validation/users";
import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import {
  addExistingUser,
  createUser,
  createWsAdmin,
  deactivateUser,
  grantSuperAdmin,
  reactivateUser,
  removeFromWorkspace,
  resetPassword,
  revokeSuperAdmin,
  setWorkspaceRole,
} from "../services/users";
import { searchUsersToAdd } from "../queries/workspace-members";

// The same limits as `createUserSchema` (`ISSUES.md` B6).
const createWsAdminSchema = z.object({
  workspaceId: z.string(),
  name: userNameSchema,
  email: z.string().trim().toLowerCase().email(),
  tempPassword: z
    .string()
    .min(10, "Password must be at least 10 characters")
    .max(128, "Password must be at most 128 characters"),
});

export const createWsAdminAction = defineAction(createWsAdminSchema, async (actor, input) => {
  const result = await createWsAdmin(db, actor, input);
  return ok(result);
});

const grantSuperAdminSchema = z.object({
  name: userNameSchema,
  email: z.string().trim().toLowerCase().email(),
  tempPassword: z
    .string()
    .min(10, "Password must be at least 10 characters")
    .max(128, "Password must be at most 128 characters"),
});

export const grantSuperAdminAction = defineAction(grantSuperAdminSchema, async (actor, input) => {
  const result = await grantSuperAdmin(db, actor, input);
  return ok(result);
});

export const revokeSuperAdminAction = defineAction(z.object({ userId: z.string() }), async (actor, input) => {
  await revokeSuperAdmin(db, actor, input);
  return ok(null);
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

/** The new person's role in the workspace; member unless the form asks for admin. */
const roleSchema = z.enum(["admin", "member"]).default("member");

const createUserSchema = z.object({
  workspaceId: z.string(),
  name: userNameSchema,
  email: z.string().trim().toLowerCase().email(),
  tempPassword: z
    .string()
    .min(10, "Password must be at least 10 characters")
    .max(128, "Password must be at most 128 characters"),
  role: roleSchema,
});

export const createUserAction = defineAction(createUserSchema, async (actor, input) => {
  const result = await createUser(db, actor, input);
  return ok(result);
});

const addExistingUserSchema = z.object({
  workspaceId: z.string(),
  email: z.string().trim().toLowerCase().email(),
  role: roleSchema,
});

export const addExistingUserAction = defineAction(addExistingUserSchema, async (actor, input) => {
  const result = await addExistingUser(db, actor, input);
  return ok(result);
});

const searchUsersToAddSchema = z.object({ workspaceId: z.string(), q: z.string().max(200) });

/** Suggestions while typing in "Add existing user" (a read, so the page isn't refreshed after it). */
export const searchUsersToAddAction = defineAction(searchUsersToAddSchema, async (actor, input) => {
  const users = await searchUsersToAdd(db, actor, input);
  return ok(users);
});

const removeFromWorkspaceSchema = z.object({ workspaceId: z.string(), userId: z.string() });

export const removeFromWorkspaceAction = defineAction(removeFromWorkspaceSchema, async (actor, input) => {
  await removeFromWorkspace(db, actor, input);
  return ok(null);
});
