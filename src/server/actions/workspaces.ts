"use server";

import { createWorkspaceSchema, updateWorkspaceSchema } from "@/lib/validation/workspaces";
import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { createWorkspace, updateWorkspace } from "../services/workspaces";

export const createWorkspaceAction = defineAction(createWorkspaceSchema, async (actor, input) => {
  const workspace = await createWorkspace(db, actor, input);
  return ok(workspace);
});

export const updateWorkspaceAction = defineAction(updateWorkspaceSchema, async (actor, input) => {
  const workspace = await updateWorkspace(db, actor, input);
  return ok(workspace);
});
