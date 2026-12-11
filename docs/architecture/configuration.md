# Configuration and deploy

How the app is configured, set up locally and deployed for the pilot. Hosting and repository choices are in [decisions.md](decisions.md#decided-by-the-user).

## Environment variables

| Variable | Needed by | Value | Owner |
|---|---|---|---|
| `DATABASE_URL` | app, migrations, seed | Postgres connection string. Local: the Docker Compose database. Pilot: the Neon connection string. Run migrations with Neon's direct (unpooled) string; they can fail through the pooler. | project owner |
| `BETTER_AUTH_SECRET` | app | Random, at least 32 bytes, for example `openssl rand -base64 32`. Changing it logs everyone out. | project owner |
| `BETTER_AUTH_URL` | app | Public base URL, for example `http://localhost:3000` or `https://<app>.vercel.app`. It is also the OAuth issuer and the MCP resource (`<url>/api/mcp`) that AI apps sign in for, so it must be the URL people and apps use | project owner |
| `CRON_SECRET` | app, GitHub Actions | Random, at least 32 bytes. The same value goes in Vercel and in the GitHub Actions secret. | project owner |
| `TEST_DATABASE_URL` | tests only | The local `dinacharya_test` database, or the Postgres service in CI. Never the pilot database. | developer |
| `ORG_NAME` | seed only | The organisation name | project owner |
| `SUPERADMIN_EMAIL` | seed only | Email of the first Super Admin | project owner |
| `SUPERADMIN_PASSWORD` | seed only | Temporary password, at least 10 characters. The Super Admin must change it at first login. | project owner |
| `USER_EMAIL`, `NEW_PASSWORD` | `pnpm user:reset-password` only | The account to reset and its new temporary password | operator |
| `BASE_URL` | `pnpm test:smoke` only | The live app's URL | developer |
| `DB_PORT` | Docker Compose only | Host port for the local Postgres; default `5432` | developer |

- The app checks `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` and `CRON_SECRET` when the server starts (`src/server/env.ts`, loaded from `src/instrumentation.ts`) and refuses to start if one is missing or invalid: both secrets need at least 32 characters, and `BETTER_AUTH_URL` must be a URL.
- Scripts (`pnpm db:seed`, `pnpm tick`, migrations and the others) and the tests read `.env.local`. A variable set in the shell wins over the file.
- The seed-only variables are set in the shell that runs `pnpm db:seed`. They are not stored in Vercel (agent's call).
- Secrets never go in the repository. A `.env.example` lists the names with empty values.
- In Vercel, set the app variables for **Production only**. Preview deployments are not used in the pilot, so a branch preview can never reach the pilot database (agent's call).
- Changing `CRON_SECRET` means updating Vercel and GitHub at the same time.

## Commands

| Command | What it does |
|---|---|
| `pnpm db:generate` | Generates a SQL migration from schema changes |
| `pnpm db:migrate` | Applies drizzle-kit migrations to `DATABASE_URL` |
| `pnpm db:seed` | Creates the organisation and the first Super Admin (see below) |
| `pnpm db:seed:demo` | Loads a demo organisation with workspaces, projects, users and 30 days of plans. Local only: it refuses a `DATABASE_URL` whose host is not `localhost`, `127.0.0.1` or `::1`. |
| `pnpm tick` | Runs `runDueChecks` once; `--at <ISO time>` sets `now` |
| `pnpm tick:loop` | Runs `runDueChecks` now, then at minute 15 of every odd hour IST (the [schedule](scheduler.md#schedule-agents-call)), until stopped (local development, or a server without an external cron) |
| `pnpm dev`, `pnpm build`, `pnpm start` | Next.js dev server, production build, production server. `pnpm build` first runs `scripts/migrate-on-build.ts`, which applies pending migrations only on a Vercel production build or with `MIGRATE_ON_BUILD=1` (see [operations.md](../operations.md#migrations)) |
| `pnpm lint`, `pnpm typecheck` (`next typegen` then `tsc --noEmit`) | Checks |
| `pnpm test` (`pnpm test:unit` and `pnpm test:integration` run one half), `pnpm test:e2e` | Tests, see [testing.md](testing.md) |
| `pnpm test:smoke` | Read-only smoke test against `BASE_URL` (the live app) |
| `pnpm user:reset-password` | Sets `NEW_PASSWORD` as a temporary password for `USER_EMAIL`, revokes their sessions and makes them change it at the next login (operator only, no permission check). See [operations.md](../operations.md#reset-a-password). |

Package manager: pnpm (agent's call).

### `pnpm db:seed` rules

- It creates the organisation named `ORG_NAME` if no organisation exists.
- It creates a Super Admin from `SUPERADMIN_EMAIL` and `SUPERADMIN_PASSWORD` if no Super Admin exists, with `must_change_password` set.
- It is idempotent: a second run changes nothing. It never resets a password or creates a second Super Admin. More Super Admins are added on `/admin` by an existing one.
- The app itself never seeds at start-up.

## Local setup

1. `docker compose up -d` starts Postgres 17 with two databases: `dinacharya` for the app and `dinacharya_test` for tests (created by `docker/init.sql` when the volume is first set up).
2. Copy `.env.example` to `.env.local` and fill in the values.
3. `pnpm install`, then `pnpm db:migrate`.
4. `pnpm db:seed`, or `pnpm db:seed:demo` for demo data.
5. `pnpm dev`, then log in as the Super Admin.

## Pilot deploy

Pilot hosting is Vercel Hobby with Neon Free, chosen by the user. See [decisions.md](decisions.md#decided-by-the-user).

1. Create a **private** GitHub repository. GitHub disables scheduled workflows in public repositories after 60 days without activity, so the repository stays private.
2. Create a Neon Free project, in the region closest to the team. Pick the nearest Vercel function region to match, and set it in `vercel.json` (the pilot uses `"regions": ["sin1"]`, Singapore); a region chosen only in the dashboard is easy to lose, and the default is Washington (`iad1`). Verify the available regions at deploy time.
3. Import the repository into Vercel Hobby and set `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` and `CRON_SECRET` for Production.
4. From a local shell with `DATABASE_URL` pointing at Neon (the direct string), run `pnpm db:migrate`, then `pnpm db:seed` with the seed-only variables.
5. In GitHub, add the Actions secrets `CRON_SECRET` and `TICK_URL` (`https://<app>/api/cron/tick`).
6. Run the tick workflow once by hand (`workflow_dispatch`) and check that its log shows the JSON summary.
7. Log in as the Super Admin, change the password, then create the pilot workspace, its admins, projects and holidays.

### Later deploys

Day-to-day tasks (rotating `CRON_SECRET`, migrations, logs, password resets, moving host) are in [operations.md](../operations.md).

- Pushing to the main branch deploys to Vercel.
- A Vercel production build applies pending migrations to Neon before `next build` (from 2026-12-10, user's call): merging a schema change migrates and deploys in one go. It uses the existing `DATABASE_URL`, switched to Neon's direct host. Preview builds never migrate. Migrations add before they remove, so the version still live keeps working while the new one builds (agent's call).

## GitHub Actions

| Workflow | Trigger | Steps |
|---|---|---|
| `ci.yml` | every push and pull request | Two jobs, each with a Postgres 17 service container and Node from `.nvmrc`. `check`: install with pnpm, `pnpm lint`, `pnpm typecheck`, `pnpm test`. `e2e`: install, `pnpm db:migrate`, install Playwright's Chromium, `pnpm test:e2e`. Test-only values for the app variables are set in the workflow. |
| `tick.yml` | `schedule: "45 1-23/2 * * *"` (UTC), plus `workflow_dispatch` | `curl --fail-with-body -sS --max-time 60 -X POST -H "Authorization: Bearer $CRON_SECRET" "$TICK_URL"`, with a 2-minute job timeout and one run at a time (`concurrency: tick`) |

- `45 1-23/2 * * *` in UTC is minute 15 of every odd hour in Asia/Kolkata (19:45 UTC is 01:15 IST). See [scheduler.md](scheduler.md#schedule-agents-call).
- The tick runs at minute 45 UTC, away from the start of the hour, when GitHub is busiest. Scheduled runs can still be delayed, or dropped under very high load. The next run catches up. See [scheduler.md](scheduler.md#idempotency).
- `curl -f` fails the run on any non-2xx answer, so a failed tick shows as a failed workflow run in GitHub.
- A schedule stops if the account that last changed it is suspended or removed. Then someone with write access must commit a change to the schedule.
- Fallback if GitHub Actions does not work out: cron-job.org calling the same URL with the same header.
- Each run uses about 1 billed minute, about 360 minutes a month, within the free minutes for private repositories. Verify the current allowance at bootstrap.

## Logs

The app logs one JSON line per event to the host's runtime logs (Vercel logs on the pilot), through `src/server/log.ts`. There is no external monitoring in the MVP (agent's call). Vercel Hobby keeps runtime logs only for a short time; see [operations.md](../operations.md#read-vercel-runtime-logs).

## Owner inputs needed at deploy time

These are needed at deploy time, not before:
- the organisation name (`ORG_NAME`)
- the first Super Admin's email
- the pilot team: workspace name and slug, timezone, working days, plan-due and EOD-due times, holidays, projects, leads and members

## Sources (checked 2026-12-02)

- GitHub Actions `schedule` event (delays under load, 60-day disable in public repositories): https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
- Scheduled workflow stops when its actor is suspended: https://docs.github.com/en/actions/how-tos/troubleshoot-workflows
