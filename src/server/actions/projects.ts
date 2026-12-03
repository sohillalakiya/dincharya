"use server";

import {
  addProjectMemberSchema,
  createProjectSchema,
  projectIdSchema,
  removeProjectMemberSchema,
  renameProjectSchema,
  setProjectRoleSchema,
} from "@/lib/validation/projects";
import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { addMemberToProject, removeProjectMember, setProjectRole } from "../services/memberships";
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

export const addProjectMemberAction = defineAction(addProjectMemberSchema, async (actor, input) => {
  await addMemberToProject(db, actor, input);
  return ok(null);
});

export const setProjectRoleAction = defineAction(setProjectRoleSchema, async (actor, input) => {
  await setProjectRole(db, actor, input);
  return ok(null);
});

export const removeProjectMemberAction = defineAction(removeProjectMemberSchema, async (actor, input) => {
  await removeProjectMember(db, actor, input);
  return ok(null);
});
