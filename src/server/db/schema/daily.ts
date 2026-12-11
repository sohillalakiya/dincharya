import {
  boolean,
  date,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { user } from "./auth";
import { organizations } from "./org";
import { workItems } from "./work-items";
import { projects } from "./workspaces";

export const dayPlans = pgTable(
  "day_plans",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id),
    userId: text("user_id")
      .notNull()
      .references(() => user.id),
    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id),
    date: date("date").notNull(),
    noWork: boolean("no_work").notNull().default(false),
    planSubmittedAt: timestamp("plan_submitted_at", { withTimezone: true }),
    eodSubmittedAt: timestamp("eod_submitted_at", { withTimezone: true }),
    latePlan: boolean("late_plan").notNull().default(false),
    lateEod: boolean("late_eod").notNull().default(false),
    /** Submitted through an AI assistant (MCP `submit_plan`), shown on the Board as "via assistant". */
    planByAssistant: boolean("plan_by_assistant").notNull().default(false),
    /** Submitted through an AI assistant (MCP `submit_eod`). */
    eodByAssistant: boolean("eod_by_assistant").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("day_plans_user_id_project_id_date_idx").on(t.userId, t.projectId, t.date),
  ],
);

export const planEntryStatusEnum = pgEnum("plan_entry_status", [
  "planned",
  "done",
  "partial",
  "not_done",
]);

export const planEntries = pgTable(
  "plan_entries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id),
    dayPlanId: uuid("day_plan_id")
      .notNull()
      .references(() => dayPlans.id),
    workItemId: uuid("work_item_id")
      .notNull()
      .references(() => workItems.id),
    todayNote: text("today_note"),
    position: integer("position").notNull(),
    status: planEntryStatusEnum("status").notNull().default("planned"),
    eodNote: text("eod_note"),
    itemCompleted: boolean("item_completed").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("plan_entries_day_plan_id_work_item_id_idx").on(t.dayPlanId, t.workItemId)],
);
