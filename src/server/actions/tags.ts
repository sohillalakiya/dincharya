"use server";

import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import {
  deleteTag,
  deleteTagSchema,
  recolorTag,
  recolorTagSchema,
  renameTag,
  renameTagSchema,
  searchTags,
  searchTagsSchema,
  setItemTags,
  setItemTagsSchema,
} from "../services/tags";

export const setItemTagsAction = defineAction(setItemTagsSchema, async (actor, input) => {
  const tags = await setItemTags(db, actor, input);
  return ok(tags);
});

export const searchTagsAction = defineAction(searchTagsSchema, async (actor, input) => {
  const tags = await searchTags(db, actor, input.workspaceId, input.q);
  return ok(tags);
});

export const renameTagAction = defineAction(renameTagSchema, async (actor, input) => {
  const tag = await renameTag(db, actor, input);
  return ok(tag);
});

export const recolorTagAction = defineAction(recolorTagSchema, async (actor, input) => {
  const tag = await recolorTag(db, actor, input);
  return ok(tag);
});

export const deleteTagAction = defineAction(deleteTagSchema, async (actor, input) => {
  const tag = await deleteTag(db, actor, input);
  return ok(tag);
});
