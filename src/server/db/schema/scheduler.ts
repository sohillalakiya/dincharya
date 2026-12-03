import { date, pgEnum, pgTable, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";
import { organizations } from "./org";
import { projects } from "./workspaces";

export const checkRunKindEnum = pgEnum("check_run_kind", ["plan_missing", "eod_digest"]);

export const checkRuns = pgTable(
  "check_runs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id),
    projectId: uuid("project_id")
      .notNull()
      .references(() => projects.id),
    date: date("date").notNull(),
    kind: checkRunKindEnum("kind").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("check_runs_project_id_date_kind_idx").on(t.projectId, t.date, t.kind)],
);
