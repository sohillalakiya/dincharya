import { sql } from "drizzle-orm";
import { createDb } from "../../src/server/db";

export const testDb = createDb(process.env.TEST_DATABASE_URL!);

const APP_AND_AUTH_TABLES = [
  "api_tokens",
  "oauth_access_token",
  "oauth_refresh_token",
  "oauth_consent",
  "oauth_client",
  "mcp_rate_limits",
  "mcp_write_log",
  "account",
  "session",
  "user",
  "verification",
  "blockers",
  "day_plans",
  "plan_entries",
  "holidays",
  "leaves",
  "notifications",
  "organizations",
  "check_runs",
  "tags",
  "work_item_notes",
  "work_item_tags",
  "work_items",
  "project_members",
  "projects",
  "workspace_members",
  "workspaces",
];

export async function resetDb(): Promise<void> {
  const tableList = APP_AND_AUTH_TABLES.map((name) => `"${name}"`).join(", ");
  await testDb.execute(sql.raw(`TRUNCATE TABLE ${tableList} RESTART IDENTITY CASCADE`));
}
