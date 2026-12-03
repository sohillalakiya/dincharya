import { z } from "zod";

const nameField = z.string().trim().min(1, "Name is required").max(100, "Name is too long");

// No transform: a lower-case key fails here rather than being upper-cased. The form upper-cases while typing.
const keyField = z.string().regex(/^[A-Z]{2,6}$/, "Key must be 2-6 capital letters");

export const createProjectSchema = z.object({
  workspaceId: z.string(),
  name: nameField,
  key: keyField,
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;

// No `key` field: a project's key never changes, whatever a caller's input carries (Zod strips unknown keys).
export const renameProjectSchema = z.object({
  projectId: z.string(),
  name: nameField,
});

export type RenameProjectInput = z.infer<typeof renameProjectSchema>;

export const projectIdSchema = z.object({ projectId: z.string() });

export type ProjectIdInput = z.infer<typeof projectIdSchema>;

const projectMemberRoleField = z.enum(["lead", "member"]);

export const addProjectMemberSchema = z.object({
  projectId: z.string(),
  userId: z.string(),
  role: projectMemberRoleField,
});

export type AddProjectMemberInput = z.infer<typeof addProjectMemberSchema>;

export const setProjectRoleSchema = z.object({
  projectId: z.string(),
  userId: z.string(),
  role: projectMemberRoleField,
});

export type SetProjectRoleInput = z.infer<typeof setProjectRoleSchema>;

export const removeProjectMemberSchema = z.object({
  projectId: z.string(),
  userId: z.string(),
});

export type RemoveProjectMemberInput = z.infer<typeof removeProjectMemberSchema>;
