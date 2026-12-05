# Configuration and deploy

How the app is configured, set up locally and deployed for the pilot. Hosting and repository choices are in [decisions.md](decisions.md#decided-by-the-user).

## Environment variables

| Variable | Needed by | Value | Owner |
|---|---|---|---|
| `DATABASE_URL` | app, migrations, seed | Postgres connection string. Local: the Docker Compose database. Pilot: the Neon connection string. Verify at bootstrap whether migrations need Neon's direct (unpooled) string. | project owner |
| `BETTER_AUTH_SECRET` | app | Random, at least 32 bytes, for example `openssl rand -base64 32`. Changing it logs everyone out. | project owner |
| `BETTER_AUTH_URL` | app | Public base URL, for example `http://localhost:3000` or `https://<app>.vercel.app` | project owner |
| `CRON_SECRET` | app, GitHub Actions | Random, at least 32 bytes. The same value goes in Vercel and in the GitHub Actions secret. | project owner |
| `TEST_DATABASE_URL` | tests only | The local `dinacharya_test` database, or the Postgres service in CI. Never the pilot database. | developer |
| `ORG_NAME` | seed only | The organisation name | project owner |
| `SUPERADMIN_EMAIL` | seed only | Email of the first Super Admin | project owner |
| `SUPERADMIN_PASSWORD` | seed only | Temporary password, at least 10 characters. The Super Admin must change it at first login. | project owner |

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
| `pnpm db:seed:demo` | Loads a demo organisation with workspaces, projects, users and plans. Local only: it refuses a non-local `DATABASE_URL`. |
| `pnpm tick` | Runs `runDueChecks` once; `--at <ISO time>` sets `now` |
| `pnpm tick:loop` | Runs `runDueChecks` now, then at minute 15 of every odd hour IST (the [schedule](scheduler.md#schedule-agents-call)), until stopped (local development, or a server without an external cron) |
| `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e` | Checks, see [testing.md](testing.md) |
| `pnpm test:smoke` | Read-only smoke test against `BASE_URL` (the live app) |
| `pnpm user:reset-password` | Sets a temporary password for `USER_EMAIL` (operator only, no permission check). See [operations.md](../operations.md#reset-a-password). |

Package manager: pnpm (agent's call).

### `pnpm db:seed` rules

- It creates the organisation named `ORG_NAME` if no organisation exists.
- It creates a Super Admin from `SUPERADMIN_EMAIL` and `SUPERADMIN_PASSWORD` if no Super Admin exists, with `must_change_password` set.
- It is idempotent: a second run changes nothing. It never resets a password or creates a second Super Admin.
- The app itself never seeds at start-up.

## Local setup

1. `docker compose up -d` starts Postgres.
2. Copy `.env.example` to `.env.local` and fill in the values.
3. `pnpm install`, then `pnpm db:migrate`.
4. `pnpm db:seed`, or `pnpm db:seed:demo` for demo data.
5. `pnpm dev`, then log in as the Super Admin.

## Pilot deploy

Pilot hosting is Vercel Hobby with Neon Free, chosen by the user. See [decisions.md](decisions.md#decided-by-the-user).

1. Create a **private** GitHub repository. GitHub disables scheduled workflows in public repositories after 60 days without activity, so the repository stays private.
2. Create a Neon Free project, in the region closest to the team. Pick the nearest Vercel function region to match, and set it in `vercel.json` (`"regions": ["sin1"]` for Singapore); a region chosen only in the dashboard is easy to lose, and the default is Washington (`iad1`). Verify the available regions at deploy time.
3. Import the repository into Vercel Hobby and set `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` and `CRON_SECRET` for Production.
4. From a local shell with `DATABASE_URL` pointing at Neon, run `pnpm db:migrate`, then `pnpm db:seed` with the seed-only variables.
5. In GitHub, add the Actions secrets `CRON_SECRET` and `TICK_URL` (`https://<app>/api/cron/tick`).
6. Run the tick workflow once by hand (`workflow_dispatch`) and check that its log shows the JSON summary.
7. Log in as the Super Admin, change the password, then create the pilot workspace, its admins, projects and holidays.

### Later deploys

Day-to-day tasks (rotating `CRON_SECRET`, migrations, logs, password resets, moving host) are in [operations.md](../operations.md).

- Pushing to the main branch deploys to Vercel.
- A schema change runs `pnpm db:migrate` against Neon before the deploy that needs it. Migrations add before they remove, so the running version keeps working in between (agent's call).

## GitHub Actions

| Workflow | Trigger | Steps |
|---|---|---|
| `ci.yml` | every push and pull request | install with pnpm, `pnpm lint`, `pnpm typecheck`, `pnpm test` against a Postgres service container |
| `tick.yml` | `schedule: "45 1-23/2 * * *"` (UTC), plus `workflow_dispatch` | `curl -fsS -X POST -H "Authorization: Bearer $CRON_SECRET" "$TICK_URL"` |

- `45 1-23/2 * * *` in UTC is minute 15 of every odd hour in Asia/Kolkata (19:45 UTC is 01:15 IST). See [scheduler.md](scheduler.md#schedule-agents-call).
- The tick runs at minute 45 UTC, away from the start of the hour, when GitHub is busiest. Scheduled runs can still be delayed, or dropped under very high load. The next run catches up. See [scheduler.md](scheduler.md#idempotency).
- `curl -f` fails the run on any non-2xx answer, so a failed tick shows as a failed workflow run in GitHub.
- A schedule stops if the account that last changed it is suspended or removed. Then someone with write access must commit a change to the schedule.
- Fallback if GitHub Actions does not work out: cron-job.org calling the same URL with the same header.
- Each run uses about 1 billed minute, about 360 minutes a month, within the free minutes for private repositories. Verify the current allowance at bootstrap.

## Logs

The app logs to the host's runtime logs (Vercel logs on the pilot). There is no external monitoring in the MVP (agent's call). Vercel Hobby keeps runtime logs only for a short time; verify the retention at bootstrap.

## Owner inputs needed at deploy time

These are needed at deploy time, not before:
- the organisation name (`ORG_NAME`)
- the first Super Admin's email
- the pilot team: workspace name and slug, timezone, working days, plan-due and EOD-due times, holidays, projects, leads and members

## Sources (checked 2026-12-02)

- GitHub Actions `schedule` event (delays under load, 60-day disable in public repositories): https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
- Scheduled workflow stops when its actor is suspended: https://docs.github.com/en/actions/how-tos/troubleshoot-workflows
