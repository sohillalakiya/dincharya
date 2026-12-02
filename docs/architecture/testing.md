# Testing

## Test levels

- **Vitest unit tests:**
  - the `can()` permission matrix
  - `time.ts`: DST, timezones, working days
  - the digest builder, including the empty digest
  - days worked (submitted plans only) and the over-estimate rule (including 0.5-day estimates)
  - the day lock: entries still `planned` on a locked day read as `not_done`
  - next-morning suggestions
  - tag name rules and case-insensitive reuse of existing tags
  - workspace slug rules
  - `previousWorkingDay` across weekends and holidays
- **Vitest integration tests on a real Postgres in Docker** (a Postgres service container in GitHub Actions):
  - server actions
  - `pnpm db:seed` run twice
  - `runDueChecks` with a fixed `now`
  - idempotency, and catch-up of the previous working day
  - 30-day member summary counts (expected days, on-time %, completed items) against seeded data, including a member who joined or was removed inside the range
  - the board for a past date filtered to one member
  - leave and holiday skips
  - cross-project access
- **Playwright end-to-end tests:**
  - An admin creates a user, who is forced to change the password.
  - A member creates a work item, plans it, then submits an EOD update.
  - A work item goes over estimate, and the EOD form demands a reason and a new estimate.
  - A tick runs, and the lead sees the digest in the bell.

`runDueChecks(now)` takes `now` as a parameter, so tests can run any time of day without a fake clock.

## Acceptance criteria

Each feature's `functionality.md` lists its acceptance criteria, and each criterion becomes at least one test. The scheduler's criteria are in [scheduler.md](scheduler.md#acceptance-criteria).

## Build verification (future work)

- **Each phase:** `pnpm lint && pnpm typecheck && pnpm test` pass locally and in GitHub Actions CI, with integration tests against Postgres.
- **End to end:** `pnpm test:e2e` (Playwright) covers user creation, the forced password change, plan, EOD, tick and the lead's digest.
- **Manual:** `pnpm db:migrate && pnpm db:seed:demo` loads a demo organisation. Then run `pnpm tick --at "2026-12-03T19:05:00+05:30"` and check the lead's bell.
- **Deploy:** `curl -X POST -H "Authorization: Bearer $CRON_SECRET" https://<app>/api/cron/tick` returns a JSON summary, and the same call without the header returns 401. A manual run of the `tick.yml` workflow succeeds. See [configuration.md](configuration.md#pilot-deploy).
