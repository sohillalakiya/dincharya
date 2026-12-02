# Sprint 1: Foundation

**Goal:** an empty app that boots, a database with every table from the data model, a test harness for all three test levels, and CI on GitHub.
**Depends on:** nothing.
**Design:** [overview.md](../architecture/overview.md), [data-model.md](../architecture/data-model.md), [configuration.md](../architecture/configuration.md), [testing.md](../architecture/testing.md).

## Global constraints

- Next.js 16 App Router, React 19.2, TypeScript strict, Tailwind 4, shadcn/ui, Drizzle ORM 0.45.x (not v1), drizzle-kit, Better Auth 1.6.x, Zod 4, Vitest 4, Playwright, date-fns v4 with `@date-fns/tz`. Pin exact versions with `pnpm view <pkg> version` at the start of the sprint, and record them in `package.json`.
- Package manager: pnpm. Node 22 LTS (agent's call; Next.js 16 needs Node 20.9 or later).
- No Vercel-only APIs.

## Review focus

- Estimate values such as 0.3, 0 or 60.5 must be rejected by the database check, not only by the form.
- `tags` uniqueness must ignore letter case (`Frontend` and `frontend` clash).
- `localDate` near midnight: 2026-12-02T19:00Z is already 2026-12-03 in Asia/Kolkata.
- DST: a 10:30 due time in America/New_York is 15:30Z before 2026-03-08 and 14:30Z after.
- A missing environment variable must stop the app at start-up with the variable's name in the message.

## Tasks

### Task 1.1: Repository and Next.js app

**Files:** `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `.nvmrc`, `.gitignore`, `.env.example`, `next.config.ts`, `eslint.config.mjs`, `src/app/layout.tsx`, `src/app/page.tsx`
**Produces:** package scripts `dev`, `build`, `start`, `lint`, `typecheck` (`tsc --noEmit`), `test`, `test:unit`, `test:integration`, `test:e2e`, `db:generate`, `db:migrate`, `db:seed`, `db:seed:demo`, `tick`, `tick:loop` (the last five point to scripts added in later tasks and sprints).

- Create the app with `create-next-app` (TypeScript, App Router, Tailwind, ESLint, `src/` folder), then initialise shadcn/ui.
- `src/app/page.tsx` shows "Dinacharya" for now. Sprint 2 replaces it with a redirect.
- `.env.example` lists every variable from [configuration.md](../architecture/configuration.md#environment-variables) plus `TEST_DATABASE_URL`, with empty values.
- **Check:** `pnpm lint && pnpm typecheck && pnpm build` succeed.
- **Commit:** `chore: create Next.js app with pnpm, Tailwind and shadcn/ui`

### Task 1.2: Environment and logging

**Files:** `src/server/env.ts`, `src/server/log.ts`, `tests/unit/env.test.ts`
**Produces:** `env` (parsed object), `parseEnv(source: Record<string, string | undefined>): Env`, `logError(requestId: string, error: unknown): void`, `logInfo(message: string, data?: object): void`

- `parseEnv` requires `DATABASE_URL`, `BETTER_AUTH_SECRET` (at least 32 characters), `BETTER_AUTH_URL` (a URL) and `CRON_SECRET` (at least 32 characters). Seed-only variables are read by the seed script, not here.
- Logs are JSON lines on stdout, for the host's runtime logs.
- **Tests:** `parseEnv({})` throws an error whose message contains `DATABASE_URL`; a `BETTER_AUTH_SECRET` of 10 characters throws; a full valid set returns the values.
- **Commit:** `feat: validate environment variables at start-up`

### Task 1.3: Local Postgres

**Files:** `docker-compose.yml`, `docker/init.sql`
- Postgres 17 on port 5432, volume `pgdata`, databases `dinacharya` and `dinacharya_test` (created by `init.sql`).
- **Check:** `docker compose up -d`, then `docker compose exec db psql -U postgres -d dinacharya_test -c 'select 1'` prints `1`.
- **Commit:** `chore: add Docker Compose Postgres for dev and tests`

### Task 1.4: Database schema and first migration

**Files:** `drizzle.config.ts`, `src/server/db/index.ts`, `src/server/db/schema/` (`auth.ts`, `org.ts`, `workspaces.ts`, `work-items.ts`, `daily.ts`, `blockers.ts`, `leave.ts`, `notifications.ts`, `scheduler.ts`, `index.ts`), `drizzle/0000_*.sql`, `tests/integration/schema.test.ts`
**Produces:** `db` (Drizzle client for `DATABASE_URL`), `createDb(url: string)`, every table object, for example `workspaces`, `workItems`, `planEntries`.

- Build every table, column, enum and unique constraint from [data-model.md](../architecture/data-model.md#tables), including:
  - `id uuid` default `gen_random_uuid()`, `org_id`, `created_at`, and `updated_at` except on `work_item_tags` and `check_runs`.
  - Unique indexes: (org_id, slug) on `workspaces`; (workspace_id, key) on `projects`; (workspace_id, user_id); (project_id, user_id); (project_id, number); (workspace_id, lower(name)) on `tags`; (work_item_id, tag_id); (user_id, project_id, date); (day_plan_id, work_item_id); (user_id, date) on `leaves`; (workspace_id, date) on `holidays`; (project_id, date, kind) on `check_runs`.
  - Check constraints: `estimate_days` and `original_estimate_days` between 0.5 and 60 and a multiple of 0.5; `projects.key` matches `^[A-Z]{2,6}$`; `workspaces.slug` matches `^[a-z0-9-]{2,40}$`.
  - Estimates use `numeric(3,1)` read as numbers. Verify that Drizzle 0.45 supports `numeric({ mode: 'number' })`; if not, convert in the query layer.
- Better Auth tables: generate them with the Better Auth CLI for the drizzle adapter and the admin plugin, then add `org_id`, `is_super_admin` and `must_change_password` to `user`. Verify the CLI command and the admin plugin's extra columns (`role`, `banned`, `ban_reason`, `ban_expires`, `session.impersonated_by`) against Better Auth 1.6.
- Generate the migration with `pnpm db:generate`, and apply it with `pnpm db:migrate`.
- **Tests** (`tests/integration/schema.test.ts`, on a freshly migrated test database):
  - inserting two workspaces with slug `web-team` in the same org fails with a unique violation
  - inserting tags `Frontend` and `frontend` in one workspace fails
  - inserting a work item with `estimate_days` 0.3, 0 or 60.5 fails; 0.5 and 60 succeed
  - inserting the same work item twice in one day plan fails
  - inserting the same (project_id, date, kind) into `check_runs` twice fails
- **Commit:** `feat: add full database schema and first migration`

### Task 1.5: Better Auth wiring

**Files:** `src/server/auth.ts`, `src/app/api/auth/[...all]/route.ts`, `src/lib/auth-client.ts`, `tests/integration/auth.test.ts`
**Produces:** `auth` (Better Auth instance)

- Drizzle adapter (`provider: 'pg'`), email and password with `minPasswordLength: 10` and sign-up disabled, the admin plugin, and the `user` additional fields `orgId`, `isSuperAdmin`, `mustChangePassword`. Keep the built-in rate limiter on. Verify the 1.6 option names (`disableSignUp`, `additionalFields`, rate-limit settings).
- **Tests:**
  - a user created through `auth.api.createUser` can sign in with email and password and gets a session
  - signing up through the public sign-up endpoint is rejected
  - a password of 9 characters is rejected
- **Commit:** `feat: wire Better Auth with email, password and admin plugin`

### Task 1.6: Result types

**Files:** `src/server/result.ts`, `tests/unit/result.test.ts`
**Produces:** `type ErrorCode = 'VALIDATION' | 'UNAUTHENTICATED' | 'NOT_FOUND' | 'CONFLICT' | 'INTERNAL'`, `type ActionResult<T>`, `ok<T>(data: T)`, `fail(code, message, fieldErrors?)`, `class AppError(code, message)`, `fromZodError(error: ZodError): ActionResult<never>`

- **Tests:** `fromZodError` returns code `VALIDATION` with `fieldErrors` keyed by field path (`{ title: ['...'] }`); `ok(1)` is `{ ok: true, data: 1 }`.
- **Commit:** `feat: add action result types`

### Task 1.7: Time helper

**Files:** `src/server/time.ts`, `tests/unit/time.test.ts`
**Produces:**
- `type WsClock = { timezone: string; workingDays: number[]; planDueTime: string; eodDueTime: string }` (times as `HH:MM`, working days ISO 1-7)
- `localDate(ws: WsClock, now: Date): string` (`YYYY-MM-DD`)
- `dueAt(ws: WsClock, kind: 'plan' | 'eod', date: string): Date`
- `isPastDue(ws: WsClock, kind: 'plan' | 'eod', now: Date, date?: string): boolean` (date defaults to `localDate(ws, now)`)
- `isWorkingDay(ws: WsClock, date: string, holidays: Set<string>): boolean`
- `previousWorkingDay(ws, date, holidays): string`, `nextWorkingDay(ws, date, holidays): string`
- `isLocked(ws, date, holidays, now): boolean` (true from `dueAt(ws, 'plan', nextWorkingDay(date))`)

Verify the date-fns v4 and `@date-fns/tz` API before writing the body.

- **Tests** (Asia/Kolkata, Mon-Fri, plan 10:30, EOD 19:00 unless stated):
  - `localDate` at `2026-12-02T19:00:00Z` is `2026-12-03`
  - `dueAt(ws, 'plan', '2026-12-02')` is `2026-12-02T05:00:00Z`
  - `isPastDue(ws, 'plan', 2026-12-02T05:01Z)` is true; at `04:59Z` it is false
  - `previousWorkingDay(ws, '2026-12-07', ∅)` is `2026-12-04` (Monday to Friday)
  - with holiday `2026-12-04`, `previousWorkingDay(ws, '2026-12-07')` is `2026-12-03`
  - `isWorkingDay(ws, '2026-12-05', ∅)` is false (Saturday)
  - `isLocked(ws, '2026-12-04', ∅, 2026-12-07T05:01Z)` is true; at `2026-12-07T04:59Z` it is false
  - America/New_York: `dueAt(ws, 'plan', '2026-03-06')` is `15:30Z`; `dueAt(ws, 'plan', '2026-03-09')` is `14:30Z`
- **Commit:** `feat: add timezone and working-day helper`

### Task 1.8: Test harness

**Files:** `vitest.config.ts`, `tests/global-setup.ts`, `tests/helpers/db.ts`, `tests/helpers/factories.ts`, `playwright.config.ts`, `tests/e2e/global-setup.ts`, `tests/e2e/smoke.spec.ts`
**Produces:** `testDb`, `resetDb(): Promise<void>`, `makeOrg(db, overrides?)`

- Vitest projects: `unit` (`tests/unit`) and `integration` (`tests/integration`, `fileParallelism: false`). The integration global setup runs the migrations on `TEST_DATABASE_URL`.
- `resetDb()` truncates every app and auth table with `RESTART IDENTITY CASCADE`.
- Playwright starts `pnpm dev` on port 3100 with `DATABASE_URL` set to the test database, Chromium only. Its global setup runs `resetDb()`.
- **Tests:** `smoke.spec.ts`: `/` responds with status 200 and shows "Dinacharya". Move the schema test from Task 1.4 to use `resetDb()`.
- **Check:** `pnpm test` and `pnpm test:e2e` pass.
- **Commit:** `test: add Vitest unit and integration projects and Playwright`

### Task 1.9: GitHub repository and CI

**Files:** `.github/workflows/ci.yml`
- Create a **private** GitHub repository and push `main`.
- `ci.yml` runs on every push and pull request. Job `check`: pnpm install (cached), `pnpm lint`, `pnpm typecheck`, `pnpm test` with a `postgres:17` service container and `TEST_DATABASE_URL`. Job `e2e`: installs Chromium and runs `pnpm test:e2e` with the same service.
- CI uses dummy values for `BETTER_AUTH_SECRET` and `CRON_SECRET`.
- **Check:** the pull request for this sprint shows both jobs green.
- **Commit:** `ci: run lint, typecheck, unit, integration and e2e tests`

## Test plan

| What | How | Expected |
|---|---|---|
| All tests | `pnpm test && pnpm test:e2e` | all pass |
| Fresh migration | `docker compose down -v && docker compose up -d && pnpm db:migrate` | finishes with no error |
| Table list | `docker compose exec db psql -U postgres -d dinacharya -c '\dt'` | 20 tables: `organizations`, `user`, `session`, `account`, `verification`, `workspaces`, `workspace_members`, `projects`, `project_members`, `work_items`, `work_item_notes`, `tags`, `work_item_tags`, `day_plans`, `plan_entries`, `blockers`, `leaves`, `holidays`, `notifications`, `check_runs` (plus the Drizzle migrations table) |
| CI | pull request page | `check` and `e2e` green |

## Manual test script

1. Clone the repository and run `pnpm install`.
2. Run `docker compose up -d`. Expected: one `db` container running.
3. Copy `.env.example` to `.env.local` and fill it in. Use `openssl rand -base64 32` for the two secrets.
4. Run `pnpm db:migrate`. Expected: the migration applies with no error.
5. Run `pnpm dev` and open http://localhost:3000. Expected: the page shows "Dinacharya".
6. Remove `DATABASE_URL` from `.env.local` and run `pnpm dev` again. Expected: start-up fails with a message naming `DATABASE_URL`. Put the variable back.
7. Run `pnpm drizzle-kit studio` and open the link. Expected: the 20 tables listed above.

## Acceptance (foundation checks)

- [ ] `pnpm db:migrate` on an empty database creates every table in the data model.
- [ ] The schema tests in Task 1.4 pass.
- [ ] The time helper tests in Task 1.7 pass.
- [ ] CI runs on the pull request and both jobs pass.
