# Data model

## Common columns

- Every app table has `id uuid`, `org_id` and `created_at`. The `org_id` column lets a second company be added later without a data migration. The MVP has one organisation.
- Tables whose rows change also have `updated_at`. Rows in `work_item_tags` and `check_runs` never change, so these two tables have no `updated_at`.
- Better Auth tables keep the columns Better Auth defines, plus the extra `user` columns below. `user.org_id` ties each account to its organisation.

## Tables

| Table | Columns | Constraints and notes |
|---|---|---|
| `organizations` | name | `pnpm db:seed` creates the one row. See [configuration.md](configuration.md#pnpm-dbseed-rules) |
| Better Auth tables (`user`, `session`, `account`, `verification`) | plus `user.org_id`, `user.is_super_admin`, `user.must_change_password`; the admin plugin's `user.role`, `banned`, `ban_reason`, `ban_expires` and `session.impersonated_by` | `user.email` unique. Deactivation uses Better Auth ban, which revokes sessions. Reactivation lifts the ban |
| `workspaces` | name, slug, timezone (IANA), working_days (int[], ISO 1-7), plan_due_time, eod_due_time (`HH:MM` text) | slug unique per org; lower-case letters, digits and `-`, 2-40 chars (a check constraint); cannot change after creation |
| `workspace_members` | workspace_id, user_id, role `admin \| member`, joined_at, removed_at | unique (workspace_id, user_id); removal sets removed_at; adding again clears removed_at and sets a new joined_at |
| `projects` | workspace_id, name, key (2-6 upper-case letters), next_item_number (starts at 1), archived_at | key unique per workspace (format is a check constraint); key cannot change after creation |
| `project_members` | project_id, user_id, role `lead \| member`, joined_at, removed_at | unique (project_id, user_id); same removal rule as `workspace_members`; adding a user to a project also adds them (or adds them again) to the workspace as a member |
| `work_items` | project_id, number, type `task \| bug \| feature \| improvement \| research \| support`, title (1-200), description (1-10 000), priority `high \| medium \| low`, status `open \| in_progress \| done \| cancelled`, assignee_id, assigned_by, assignee_ack_at, reporter_id, estimate_days (0.5-60, step 0.5), original_estimate_days, completed_at, deleted_at, shared_at | unique (project_id, number); shared_at is `null` while an item created from Today is private to its creator, set when it is first in a submitted plan, gets a blocker or is assigned to someone else, and never cleared (defaults to now for items created elsewhere; migration `0001` set it to `created_at` on existing rows); shown as `WEB-12`; check constraints keep both estimates in 0.5-60, step 0.5; days worked and "over estimate" are calculated, not stored; assigned_by (who last set the assignee) and assignee_ack_at (when the assignee answered the offer on Today) were added by migration `0003` on 2026-12-10, `null` on older rows; changing the assignee resets both |
| `work_item_notes` | work_item_id, author_id, kind `comment \| progress \| overrun \| re_estimate`, body (1-5 000), old_estimate_days, new_estimate_days, deleted_at | estimate columns used by `overrun` and `re_estimate` only; on an `overrun` note, new_estimate_days is empty when the item was completed at the same EOD |
| `tags` | workspace_id, name (1-30), color | unique (workspace_id, lower(name)); shared by all projects in the workspace |
| `work_item_tags` | work_item_id, tag_id | unique (work_item_id, tag_id); at most 10 per work item; rows removed when the tag is deleted; the create forms need at least one tag (checked in the action schemas, not the database) |
| `day_plans` | user_id, project_id, date, no_work (bool), plan_submitted_at, eod_submitted_at, late_plan, late_eod, plan_by_assistant, eod_by_assistant | unique (user_id, project_id, date); `no_work` sets both submitted times and never sets `late_plan` or `late_eod`; late flags are set only on a working day; when today's submitted plan (EOD not submitted) loses its last entry, plan_submitted_at and late_plan are cleared; plan_by_assistant and eod_by_assistant (migration `0004`, 2026-12-11) are set when the MCP tools submitted them, and cleared with the submission |
| `plan_entries` | day_plan_id, work_item_id, today_note (up to 2000), position, status `planned \| done \| partial \| not_done` (default `planned`), eod_note, item_completed (bool, default false) | unique (day_plan_id, work_item_id); work_item_id required; item_completed is set when the EOD status is Done, which closes the work item (before 2026-12-09 it recorded a separate "Work item complete" toggle); removing an entry from a plan deletes the row |
| `blockers` | work_item_id, description, raised_by, raised_at, raised_on (date), resolved_at, resolved_by | raised_on is the date in the workspace's timezone when the blocker was raised |
| `leaves` | user_id, date, part `full \| am \| pm` | unique (user_id, date) |
| `holidays` | workspace_id, date, name | unique (workspace_id, date) |
| `notifications` | recipient_id, type, payload jsonb, link, read_at | |
| `check_runs` | project_id, date, kind `plan_missing \| eod_digest` | unique (project_id, date, kind), for idempotency |
| `api_tokens` | user_id, name (1-60), token_hash, token_prefix, last_used_at, expires_at, revoked_at | personal access tokens for the MCP server (`/api/mcp`); token_hash (SHA-256 of the `dct_` token) unique, the token itself is never stored; at most 10 active per user; an admin password reset revokes them all; last_used_at is written at most every 5 minutes; added in migration `0002` |
| `mcp_rate_limits` | token_key, window_start, count | primary key (token_key, window_start); one row per token and clock minute; token_key is `api:<api_tokens.id>` or `oauth:<oauth_client.client_id>:<user.id>`; windows older than an hour are deleted by the tick; migration `0004` |
| `mcp_write_log` | user_id, token_key, token_label, tool, target, ok, code, created_at | one row per write tool call through MCP, kept 90 days (the tick deletes older ones); token_label is the token's name at the time; target is e.g. `WEB-12`; no other input is kept; migration `0004` |
| `oauth_client` | client_id (unique), name, redirect_uris, public, scopes, grant_types, disabled, created_at, … | apps registered with the OAuth server (`@better-auth/oauth-provider`, `ISSUES.md` M2), usually by themselves; columns are the plugin's fields; apps with no consent are deleted by the tick a day after registering, unless someone disconnected them (`disconnected_at`, ours, migration `0006`); migration `0005` |
| `oauth_access_token`, `oauth_refresh_token` | token (unique), client_id, user_id, session_id, scopes, expires_at (refresh: revoked) | `token` is the SHA-256 hex of the `dca_`/`dcr_` token without its prefix; access tokens last an hour and work on `/api/mcp` only with the `mcp` scope and a consent row for the same app and person; deleted (with unexchanged codes in `verification`) on Disconnect, an admin password reset and a deactivation; migration `0005` |
| `oauth_consent` | client_id, user_id, scopes, created_at | a person's Allow for an app; `/profile` Connected apps lists these; migration `0005` |

## Calculated values

- **Days worked** for a work item: `COUNT(DISTINCT day_plans.date)` over its `plan_entries`, counting only day plans that were submitted (`plan_submitted_at` is set).
- **Over estimate:** days worked > `ceil(estimate_days)`.
- **Completed at:** `work_items.completed_at` is set when the status becomes `done` and cleared if the item is reopened. The 30-day member summary uses it.
- **Day lock:** a day locks at the next working day's plan-due time. An entry still `planned` on a locked day is shown and counted as `not_done`, with the note "no EOD". This is calculated when read. Nothing is written to the row (agent's call).
- **Member of a project on a date:** the local date is on or after `joined_at` and, if `removed_at` is set, before it. The board and the 30-day summary use this.

These values are calculated in queries, and the 30-day member summary is also calculated when the page is read. They can be cached later if the board gets slow.

## Relationships

- An organisation has many workspaces, and a workspace has many projects.
- A user can belong to many workspaces (`workspace_members`) and many projects (`project_members`). The role is per membership, so one user can be a lead in project A and a member in project B.
- A project has many work items. A work item has many notes and many blockers.
- A workspace has many tags. A work item has up to 10 tags through `work_item_tags`, and a tag can be on many work items in any project of its workspace.
- A user has one `day_plans` row per project per date. Each day plan has many `plan_entries`, and each entry points to exactly one work item in the same project.
- `check_runs` records which scheduled checks already ran. See [scheduler.md](scheduler.md#idempotency).

## Soft delete and soft remove

- `work_items` and `work_item_notes` use `deleted_at`. Deleted rows are hidden from lists but stay in the database.
- Any work item can be deleted, planned or not (user's call, 2026-12-07; before, only an item with no `plan_entries` rows). In the same transaction its `plan_entries` rows in day plans with no EOD update yet are deleted, and today's submitted plan left with no entries goes back to not submitted. Its entries in EOD-submitted plans stay as history; the board, the summary and Today skip deleted items. Cancelling instead keeps the item's history visible.
- One hard delete: if "+ New work item" on Today creates an item and then cannot add it to the plan (for example the plan is closed), `createAndPlanWorkItem` deletes the new item and its tags outright before returning the error (`src/server/services/day-plans.ts`). Nothing else can refer to a row created moments before in the same call.
- Only `comment` and `progress` notes can be deleted.
- Projects use `archived_at` instead of deletion. Un-archiving clears it.
- Memberships use `removed_at` instead of deletion, so past plans keep their member. A membership has one period: adding the person again starts a new period from the new `joined_at` (agent's call).

## Feature docs that own each table

| Tables | Feature |
|---|---|
| `organizations`, Better Auth tables | [users-and-auth](../features/users-and-auth/functionality.md) |
| `workspaces`, `workspace_members`, `projects`, `project_members` | [workspaces-and-projects](../features/workspaces-and-projects/functionality.md) |
| `work_items`, `work_item_notes`, `tags`, `work_item_tags` | [work-items](../features/work-items/functionality.md) |
| `day_plans`, `plan_entries` | [daily-plan-and-eod](../features/daily-plan-and-eod/functionality.md) |
| `blockers` | [blockers](../features/blockers/functionality.md) |
| `notifications`, `check_runs` | [notifications](../features/notifications/functionality.md), [scheduler](scheduler.md) |
| `leaves`, `holidays` | [leave-and-holidays](../features/leave-and-holidays/functionality.md) |
| `api_tokens`, `mcp_rate_limits`, `mcp_write_log`, `oauth_*` | [mcp](../features/mcp/functionality.md) (written with the MCP server) |
