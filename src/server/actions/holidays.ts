"use server";

import { addHolidaySchema, removeHolidaySchema } from "@/lib/validation/holidays";
import { defineAction } from "../action";
import { db } from "../db";
import { ok } from "../result";
import { addHoliday, removeHoliday } from "../services/holidays";

export const addHolidayAction = defineAction(addHolidaySchema, async (actor, input) => {
  const holiday = await addHoliday(db, actor, input);
  return ok(holiday);
});

export const removeHolidayAction = defineAction(removeHolidaySchema, async (actor, input) => {
  await removeHoliday(db, actor, input);
  return ok(null);
});
