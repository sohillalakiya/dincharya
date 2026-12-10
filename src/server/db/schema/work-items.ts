import { sql } from "drizzle-orm";
import {
  check,
  integer,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";
import { user } from "./auth";
import { organizations } from "./org";
import { projects, workspaces } from "./workspaces";

export const workItemTypeEnum = pgEnum("work_item_type", [
  "task",
  "bug",
  "feature",
  "improvement",
  "research",
  "support",
]);
export const workItemPriorityEnum = pgEnum("work_item_priority", ["high", "medium", "low"]);
export const workItemStatusEnum = pgEnum("work_item_status", [
  "open",
  "in_progress",
  "done",
  "cancelled",
]);

export const workItems = pgTable(
  "work_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id),
    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id),
    number: integer("number").notNull(),
    type: workItemTypeEnum("type").notNull(),
    title: text("title").notNull(),
    description: text("description").notNull(),
    priority: workItemPriorityEnum("priority").notNull(),
    status: workItemStatusEnum("status").notNull().default("open"),
    assigneeId: text("assignee_id").references(() => user.id),
    reporterId: text("reporter_id")
      .notNull()
      .references(() => user.id),
    /** Who last set `assignee_id` (F1, 2026-12-10). Null on items assigned before then, or never assigned. */
    assignedBy: text("assigned_by").references(() => user.id),
    /**
     * When the assignee answered the offer on Today's "Assigned to you" (Add to plan or Not now), or
     * planned the item. Cleared whenever the assignee changes, so a new assignee is asked again.
     */
    assigneeAckAt: timestamp("assignee_ack_at", { withTimezone: true }),
    estimateDays: numeric("estimate_days", { precision: 3, scale: 1, mode: "number" }).notNull(),
    originalEstimateDays: numeric("original_estimate_days", {
      precision: 3,
      scale: 1,
      mode: "number",
    }),
    completedAt: timestamp("completed_at", { withTimezone: true }),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    /**
     * When the item became visible to the rest of the project. `null` = private to its reporter: an
     * item created from Today stays private until it is first in a submitted plan (user's call,
     * 2026-12-07). Items created on the Work items page are shared at once (the column's default).
     * Never cleared once set. See `src/server/work-item-visibility.ts`.
     */
    sharedAt: timestamp("shared_at", { withTimezone: true }).defaultNow(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("work_items_project_id_number_idx").on(t.projectId, t.number),
    check(
      "work_items_estimate_days_range",
      sql`${t.estimateDays} >= 0.5 AND ${t.estimateDays} <= 60 AND (${t.estimateDays} * 10)::int % 5 = 0`,
    ),
    check(
      "work_items_original_estimate_days_range",
      sql`${t.originalEstimateDays} IS NULL OR (${t.originalEstimateDays} >= 0.5 AND ${t.originalEstimateDays} <= 60 AND (${t.originalEstimateDays} * 10)::int % 5 = 0)`,
    ),
  ],
);

export const workItemNoteKindEnum = pgEnum("work_item_note_kind", [
  "comment",
  "progress",
  "overrun",
  "re_estimate",
]);

export const workItemNotes = pgTable("work_item_notes", {
  id: uuid("id").primaryKey().defaultRandom(),
  orgId: uuid("org_id")
    .notNull()
    .references(() => organizations.id),
  workItemId: uuid("work_item_id")
    .notNull()
    .references(() => workItems.id),
  authorId: text("author_id")
    .notNull()
    .references(() => user.id),
  kind: workItemNoteKindEnum("kind").notNull(),
  body: text("body").notNull(),
  oldEstimateDays: numeric("old_estimate_days", { precision: 3, scale: 1, mode: "number" }),
  newEstimateDays: numeric("new_estimate_days", { precision: 3, scale: 1, mode: "number" }),
  deletedAt: timestamp("deleted_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const tags = pgTable(
  "tags",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id),
    workspaceId: uuid("workspace_id")
      .notNull()
      .references(() => workspaces.id),
    name: text("name").notNull(),
    color: text("color").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("tags_workspace_id_lower_name_idx").on(t.workspaceId, sql`lower(${t.name})`),
  ],
);

export const workItemTags = pgTable(
  "work_item_tags",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id),
    workItemId: uuid("work_item_id")
      .notNull()
      .references(() => workItems.id),
    tagId: uuid("tag_id")
      .notNull()
      .references(() => tags.id),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("work_item_tags_work_item_id_tag_id_idx").on(t.workItemId, t.tagId)],
);
