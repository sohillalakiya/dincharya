"use server";

import { createProjectSchema, projectIdSchema, renameProjectSchema } from "@/lib/validation/projects";
import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { archiveProject, createProject, renameProject, unarchiveProject } from "../services/projects";

export const createProjectAction = defineAction(createProjectSchema, async (actor, input) => {
  const project = await createProject(db, actor, input);
  return ok({ projectId: project.id });
});

export const renameProjectAction = defineAction(renameProjectSchema, async (actor, input) => {
  await renameProject(db, actor, input);
  return ok(null);
});

export const archiveProjectAction = defineAction(projectIdSchema, async (actor, input) => {
  await archiveProject(db, actor, input);
  return ok(null);
});

export const unarchiveProjectAction = defineAction(projectIdSchema, async (actor, input) => {
  await unarchiveProject(db, actor, input);
  return ok(null);
});
