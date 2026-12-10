# Sprint 10: Pilot deploy

**Goal:** the app runs on Vercel Hobby with Neon Free, the GitHub Actions workflow calls the tick every 2 hours, and the pilot team can log in.
**Depends on:** sprint 9.
**Design:** [configuration.md](../architecture/configuration.md), [overview.md](../architecture/overview.md#constraints), [decisions.md](../architecture/decisions.md#decided-by-the-user).

Several steps need the owner's accounts and secrets (GitHub, Vercel, Neon). They are marked **owner**. The agent prepares everything else and guides those steps.

## Coverage (deploy checks)

| Check | Source |
|---|---|
| `POST https://<app>/api/cron/tick` with the secret returns a JSON summary; without it returns 401 | [testing.md](../architecture/testing.md#build-verification-future-work) |
| A manual run of `tick.yml` succeeds and its log shows the JSON summary | [configuration.md](../architecture/configuration.md#pilot-deploy) |
| The seed ran once on Neon: one organisation, one Super Admin | [configuration.md](../architecture/configuration.md#pnpm-dbseed-rules) |
| The production smoke test passes against the live URL | this sprint |
| Preview deployments cannot reach the pilot database | [configuration.md](../architecture/configuration.md#environment-variables) |

## Progress

As of 2026-12-10. The pilot runs at https://my-dincharya.vercel.app. Every deploy check passes, the pilot workspace is set up, and the owner accepted the pilot launch on 2026-12-10. Sprint 10 is closed.

| Check | State |
|---|---|
| Tick with the secret returns a JSON summary; without it, 401 | Passed |
| A manual run of `tick.yml` is green and logs the JSON summary | Passed |
| The seed ran once on Neon: one organisation, one Super Admin | Passed |
| The production smoke test passes against the live URL | Passed (5 of 5), also after the UI polish deploy, and again on 2026-12-10 |
| Preview deployments cannot reach the pilot database | Passed: the owner confirmed on 2026-12-10 that the Vercel variables are set for Production only |

Tasks:
- **10.1, 10.2, 10.5:** done, merged in PR #8.
- **10.3:** done. Neon Free in Singapore (Postgres 17), Vercel Hobby with functions in `sin1`, migrated and seeded. All three migrations, `0002_api_tokens` included, are applied on the pilot database (checked 2026-12-10).
- **10.4:** done. Manual run green. The red run (step 3) happened on 2026-12-05, when the first manual run used the wrong secret and failed with `curl: (22) … 401`. The first scheduled run (step 4) was green on 2026-12-05 at 18:26 UTC, and every scheduled run since has been green. Known limitation, accepted by the owner on 2026-12-10: GitHub delays or skips scheduled runs, so the tick runs about twice a day (gaps of 9 to 13 hours), not every 2 hours. Catch-up still sends each check once, but late.
- **10.6:** done. Workspace `invinsense` (Asia/Kolkata) with 3 workspace admins, 5 members and project `WEB` (2 leads, 8 members); every account has logged in. Holidays added on 2026-12-10: Republic Day (2027-01-26), Independence Day (2027-08-15) and Gandhi Jayanti (2027-10-02); admins add the company's other holidays under Settings → Holidays. Two unused accounts, created by mistake while adding Mehul (one with a mistyped domain), were deleted the same day; they had no activity.

Found during the deploy:
- `BETTER_AUTH_URL` first held the wrong URL, so every login failed with `Invalid origin`. The smoke test now signs in with the production origin to catch this.
- The first manual tick run was red (401): the GitHub secret was copied from `.env.local`, whose `CRON_SECRET` is a local value. The GitHub secret must be the Vercel value. [operations.md](../operations.md#rotate-cron_secret) now says so.
- The UI polish (PR #9) shipped alongside this sprint: real menus, toasts, loading states, password visibility, confirmations, workspace timezones for times, and hiding actions the user may not use.

## Review focus

- `BETTER_AUTH_URL` must be the exact production URL, or login cookies and redirects fail.
- Seed-only variables must not be stored in Vercel.
- The tick workflow must fail visibly (red run) on a 401 or 500, not pass silently.
- `pnpm db:seed:demo` must never run against Neon: the script refuses when `DATABASE_URL` does not point to `localhost` (agent's call).
- Neon's pooled connection string may not work for migrations; use the direct string for `pnpm db:migrate` if it fails.

## Tasks

### Task 10.1: Tick workflow

**Files:** `.github/workflows/tick.yml`
- `on: schedule: - cron: '45 1-23/2 * * *'` and `workflow_dispatch`.
- One step: `curl -fsS -X POST -H "Authorization: Bearer ${{ secrets.CRON_SECRET }}" "${{ secrets.TICK_URL }}"`, with a 60-second timeout.
- **Check:** `actionlint` (or the GitHub workflow editor) reports no errors.
- **Commit:** `ci: add scheduled tick workflow`

### Task 10.2: Production guards

**Files:** `scripts/seed-demo.ts` (extend), `next.config.ts`, `tests/unit/seed-guard.test.ts`, `tests/e2e/smoke-prod.spec.ts`, `playwright.prod.config.ts`
**Produces:** `assertLocalDatabase(url: string): void` (throws unless the host is `localhost` or `127.0.0.1`)

- `next.config.ts`: `poweredByHeader: false`.
- `smoke-prod.spec.ts` runs against `BASE_URL` with no login: `/login` loads; a wrong login shows the generic message; `POST /api/cron/tick` with no header returns 401; `/api/notifications` with no session returns 401.
- Add a script `test:smoke` that runs it with `playwright.prod.config.ts`.
- **Tests:** unit: `assertLocalDatabase('postgres://u:p@localhost:5432/x')` passes; a `neon.tech` host throws "Demo seed runs only on a local database".
- **Commit:** `chore: add production guards and smoke test`

### Task 10.3: Neon and Vercel (owner, guided)

1. **Owner:** create a Neon Free project in the region nearest the team; copy the connection strings.
2. **Owner:** import the GitHub repository into Vercel Hobby; set the Vercel function region nearest the Neon region.
3. **Owner:** in Vercel, set `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` (the production URL) and `CRON_SECRET` for **Production only**. Turn off preview deployments for the pilot, or leave previews without database variables.
4. **Owner:** from a local shell, with `DATABASE_URL` set to Neon, run `pnpm db:migrate`. Then run `ORG_NAME=... SUPERADMIN_EMAIL=... SUPERADMIN_PASSWORD=... pnpm db:seed`. Expected: `{ orgCreated: true, superAdminCreated: true }`. Run the seed again. Expected: both false.
5. Deploy `main`. Expected: the build passes and `/login` loads at the production URL.

### Task 10.4: Tick on GitHub (owner, guided)

1. **Owner:** in the GitHub repository, add Actions secrets `CRON_SECRET` (same value as Vercel) and `TICK_URL` (`https://<app>/api/cron/tick`).
2. Run **tick** from the Actions tab (**Run workflow**). Expected: a green run whose log shows the JSON summary.
3. Temporarily set a wrong `CRON_SECRET` secret and run it again. Expected: a red run (401). Put the right value back.
4. Check the next scheduled run in the Actions tab within about 2 hours. Expected: a green run at about minute 45 UTC.

### Task 10.5: Operations note

**Files:** `docs/operations.md`
- How to: rotate `CRON_SECRET` (Vercel and GitHub together); re-enable a disabled workflow; run a migration before a deploy; read Vercel runtime logs; reset a Super Admin password (another Super Admin, or `setUserPassword` from a local script); what to do if Vercel suspends the Hobby project (move to Vercel Pro or a company server; the code is portable).
- **Commit:** `docs: add operations note for the pilot`

### Task 10.6: Pilot set-up (owner, guided)

1. Log in as the Super Admin and change the temporary password.
2. Create the pilot workspace with its slug, timezone, working days and due times.
3. Add holidays, workspace admins, projects, leads and members.
4. Each pilot member logs in and changes their temporary password.

## Test plan

| What | Command or place | Expected |
|---|---|---|
| All earlier tests | `pnpm lint && pnpm typecheck && pnpm test && pnpm test:e2e` | pass |
| Production smoke | `BASE_URL=https://<app> pnpm test:smoke` | pass |
| Tick with secret | `curl -X POST -H "Authorization: Bearer $CRON_SECRET" https://<app>/api/cron/tick` | JSON summary |
| Tick without secret | `curl -i -X POST https://<app>/api/cron/tick` | `401` |
| Scheduled tick | GitHub Actions tab | green runs every 2 hours |

## Manual test script (on the live app)

1. Open the production URL. Expected: `/login`.
2. Log in as the Super Admin, change the password. Expected: `/today`.
3. Create a test workspace "Pilot Check" (`pilot-check`) with plan-due and EOD-due a few minutes in the past, a project `CHK`, and two test users.
4. As test user 1, create a work item and submit a plan. As test user 2, do nothing.
5. Run the **tick** workflow by hand. Expected: green run.
6. As the lead, open the bell. Expected: `plan_missing` for user 2 and a digest with user 1 under "Missing EOD".
7. Open the board for today. Expected: both users with the right states.
8. Archive `CHK` and deactivate the two test users. The "Pilot Check" workspace stays, because the MVP has no workspace delete.

## Done when

- [x] Every deploy check in the coverage table passes.
- [x] The pilot workspace is set up and the first scheduled tick ran green.
- [x] The owner accepts the pilot launch (2026-12-10).
