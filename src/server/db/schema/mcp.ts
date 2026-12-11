import { boolean, index, integer, pgTable, primaryKey, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "./auth";
import { organizations } from "./org";

/**
 * One row per token and minute: how many `/api/mcp` requests that token made in the minute starting
 * at `window_start` (`ISSUES.md` M1). The tick deletes windows older than an hour.
 */
export const mcpRateLimits = pgTable(
  "mcp_rate_limits",
  {
    /** `api:<api_tokens.id>`, or `oauth:<clientId>` for an OAuth app. */
    tokenKey: text("token_key").notNull(),
    windowStart: timestamp("window_start", { withTimezone: true }).notNull(),
    count: integer("count").notNull(),
  },
  (t) => [primaryKey({ columns: [t.tokenKey, t.windowStart] })],
);

/**
 * Every write tool call an AI assistant made, kept 90 days (`ISSUES.md` M3). Read tools are not
 * recorded. Shown to its owner on `/profile` as Recent activity.
 */
export const mcpWriteLog = pgTable(
  "mcp_write_log",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orgId: uuid("org_id")
      .notNull()
      .references(() => organizations.id),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    tokenKey: text("token_key").notNull(),
    /** The token's (or app's) name when the call was made, so a later rename or revoke keeps it readable. */
    tokenLabel: text("token_label").notNull(),
    tool: text("tool").notNull(),
    /** What the call acted on, e.g. `WEB-12` or `WEB`, when the tool names one. */
    target: text("target"),
    ok: boolean("ok").notNull(),
    /** The error code when `ok` is false, e.g. `VALIDATION`. */
    code: text("code"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("mcp_write_log_user_id_created_at_idx").on(t.userId, t.createdAt.desc())],
);
