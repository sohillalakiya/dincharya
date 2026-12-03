import { date, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "./auth";
import { organizations } from "./org";
import { workItems } from "./work-items";

export const blockers = pgTable("blockers", {
  id: uuid("id").primaryKey().defaultRandom(),
  orgId: uuid("org_id")
    .notNull()
    .references(() => organizations.id),
  workItemId: uuid("work_item_id")
    .notNull()
    .references(() => workItems.id),
  description: text("description").notNull(),
  raisedBy: text("raised_by")
    .notNull()
    .references(() => user.id),
  raisedAt: timestamp("raised_at", { withTimezone: true }).notNull(),
  raisedOn: date("raised_on").notNull(),
  resolvedAt: timestamp("resolved_at", { withTimezone: true }),
  resolvedBy: text("resolved_by").references(() => user.id),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});
