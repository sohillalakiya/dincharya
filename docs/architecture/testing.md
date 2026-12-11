# Testing

## Test levels

- **Vitest unit tests** (`tests/unit`, Vitest project `unit`, `pnpm test:unit`):
  - the `can()` permission matrix, and which work item controls a page shows
  - `time.ts`: DST, timezones, working days, `previousWorkingDay` across weekends and holidays
  - the digest builder, including the empty digest
  - the over-estimate rule (including 0.5-day estimates) and estimate validation
  - the day lock: entries still `planned` on a locked day read as `not_done`
  - board plan and EOD states, including non-working days, and the 30-day summary maths
  - tag name rules, a new tag's colour (the workspace's least-used preset), workspace slug rules, password rules and membership dates
  - the action wrapper, result helpers, environment parsing, the cron secret check, logs and the next tick time
  - the demo seed's local-database guard
  - the create forms' required tags (an empty or blank-only tag list fails)
  - the paged lists' parameters: page sizes 10, 25 and 50 (`?size=`, default 10), bad dates dropped, From after To swapped, pages clamped (`paging.test.ts`)
  - date and time formatting in the workspace's timezone, including Today's clock with seconds
  - AI assistant tokens: the `dct_` format, hashing, the shown prefix and reading a `Bearer` header (`api-token-hash.test.ts`)
  - migrating on build: only Vercel production builds or `MIGRATE_ON_BUILD=1`, and Neon's pooled host turned into the direct one (`migrate-on-build.test.ts`)
- **Vitest integration tests on a real Postgres** (`tests/integration`, Vitest project `integration`, `pnpm test:integration`). They run against `TEST_DATABASE_URL`, one file at a time; `tests/global-setup.ts` applies the migrations first. Locally the database runs in Docker Compose; in GitHub Actions it is a Postgres service container.
  - server actions and services: users, workspaces, projects, members, work items (create, status, notes, delete, editing fields and tags in one save), tags (a new tag's colour rotation), plans, EOD updates, blockers, leave and holidays
  - changing your own name (`update-my-name.test.ts`): only the signed-in user, trimmed, email unchanged
  - deleting a planned work item: entries leave open plans, and today's emptied submitted plan goes back to not submitted
  - `pnpm db:seed` run twice, and the demo seed
  - `runDueChecks` with a fixed `now`, eligibility, idempotency, and catch-up of the previous working day
  - next-morning suggestions and the day lock
  - 30-day member summary counts (expected days, on-time %, completed items) against seeded data, including a member who joined or was removed inside the range
  - the board for a past date filtered to one member, and a plain member seeing only their own row
  - Your open items: the member's own open items, including a created-only one the lead can't see yet; excluding unassigned, other people's, closed, deleted, planned and suggested items; the cap and total (`my-open-items.test.ts`)
  - the Work items created-date filter in the workspace's timezone, the assignee filter's `mine` and `none`, and a past day on Today (only the member's own plans, no suggestions or pending yesterday)
  - adding and removing Super Admins: promote or create, both flags set and cleared, not yourself, never the last active one, two removing each other at once, and resetting another Super Admin's password
  - an item created from Today stays private to its creator until it is in a submitted plan, gets a blocker or is assigned to someone else; an item from the Work items page is shared at once (`work-item-visibility.test.ts`)
  - which work items a plain member sees (own, reported or unassigned, not someone else's) against leads, WS admins and the Super Admin
  - EOD Done closes the work item (and ignores a stray new estimate); Partial and Not done leave it open
  - a submitted EOD is final: a second submit, or two racing ones, is refused; Today then offers no suggestions for that project, and Yesterday shows only a missing EOD
  - leave and holiday skips
  - cross-project access
  - the tick route's secret check
  - AI assistant tokens (`api-tokens.test.ts`): shown once and stored hashed, own tokens only, the 10-token cap, revoking (someone else's is `NOT_FOUND`), and a token refused when revoked, expired, unknown, its owner deactivated or due a password change, or after an admin password reset; `last_used_at` written at most every 5 minutes
  - the MCP server (`mcp-route.test.ts`), through the official MCP client: `401` without a valid token or after revoking, the 2025 `initialize` handshake, the read tools and their instructions, a member seeing only their own items and board row while a lead sees all, `KEY` vs `slug/KEY` when a key is in two workspaces, and errors returned as tool errors; and its write tools (`mcp-write-tools.test.ts`): a whole day through MCP (plan, submit, blocker raised and resolved by the lead, EOD closing a Done item), the app's refusals as tool errors, another person's plan, a tag required on create, and no work and its undo. Shared helpers are in `tests/helpers/mcp.ts`
  - server rules Today relied on (2026-12-09): a locked day's entries can't be changed, an EOD needs a submitted plan (and Yesterday skips a draft), a cancelled item can't be started or marked done
- **Playwright end-to-end tests** (`tests/e2e`, `pnpm test:e2e`). Playwright starts its own dev server on port 3100 against `TEST_DATABASE_URL`, resets that database and loads fixtures in `tests/e2e/global-setup.ts`, and runs one spec at a time (one worker), because the specs share the database and Better Auth's login rate limiter.
  - The seeded Super Admin logs in and is forced to change the password.
  - **Create only** keeps a new item out of the plan; it shows in Your open items, and **Add** puts it in the plan (`daily-plan.spec.ts`).
  - Drop on a suggestion asks first: Cancel keeps it, confirming hides it (`daily-plan.spec.ts`).
  - The calendar leaf opens an earlier day, read-only, with its entries and "Sent" EOD; a future date goes back to Today (`eod.spec.ts`).
  - The Work items tab shows 10 a page by default, 25 or 50 on request, and narrows by created date, in its own Paging Team workspace (`work-items-paging.spec.ts`).
  - A Super Admin adds another Super Admin, who logs in, changes the temporary password and has the Admin console; once removed, their Admin link is gone (`super-admins.spec.ts`).
  - A WS admin creates a user, adds them to a project, and later removes them from the workspace.
  - A member keeps a suggestion, picks an item from search, creates a work item (with a tag), and submits the plan; a work item created after submitting is added only with "Add to plan & submit". The project's name links to its board.
  - A work item is created with tags, filtered by tag, re-estimated, and the lead sees it over estimate and edits it and its tags from the list's row menu; another item is deleted from the row menu.
  - A member submits an EOD update: with no status picked it asks for one, Partial needs a note, Done closes its work item, and an over-estimate item takes an overrun reason and new estimate; the project then shows "Day closed" and links to the member's row on the board, which holds the EOD. They then raise a blocker that alerts the lead.
  - A tick runs, and the lead sees the digest in the bell; a member with no plan gets a `plan_reminder`.
  - The board's date and member filters and Summary sort; a plain member sees only their own row on both tabs.
  - Leave from `/leave` and from the board, and schedule settings.
  - A member makes an AI assistant token on `/profile`, sees it once with the setup to paste, copies it, sees only its prefix in the list, sees a change made with it under Recent activity, and revokes it after confirming (`profile-tokens.spec.ts`).
  - An AI app reads the OAuth discovery without a session, registers itself, sends Asha through `/login` to the consent page, gets a code when she allows it, and is disconnected on `/profile` after confirming (`oauth-connect.spec.ts`).
- **Production smoke test** (`tests/e2e/smoke-prod.spec.ts`, `pnpm test:smoke` with `BASE_URL`, `playwright.prod.config.ts`): read-only checks against the live app. It never logs in and writes nothing.

`runDueChecks(now)` takes `now` as a parameter, so tests can run any time of day without a fake clock.

## Acceptance criteria

Each feature's `functionality.md` lists its acceptance criteria, and each criterion becomes at least one test. The scheduler's criteria are in [scheduler.md](scheduler.md#acceptance-criteria).

## Build verification

- **Each change:** `pnpm lint && pnpm typecheck && pnpm test` pass locally and in GitHub Actions CI, with integration tests against Postgres.
- **End to end:** `pnpm test:e2e` (Playwright) runs locally and as its own CI job. It covers user creation, the forced password change, plan, EOD, tick and the lead's digest.
- **Manual:** `pnpm db:migrate && pnpm db:seed:demo` loads a demo organisation. Then run `pnpm tick --at "2026-12-03T19:05:00+05:30"` and check the lead's bell.
- **Deploy:** `curl -X POST -H "Authorization: Bearer $CRON_SECRET" https://<app>/api/cron/tick` returns a JSON summary, and the same call without the header returns 401. A manual run of the `tick.yml` workflow succeeds. See [configuration.md](configuration.md#pilot-deploy).
