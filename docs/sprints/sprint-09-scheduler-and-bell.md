# Sprint 9: Scheduler and bell

**Goal:** the 2-hourly check sends `plan_missing`, `plan_reminder` and `eod_digest` once per project and day, catches up the previous working day, and skips holidays, leave and removed members. The bell in the header shows every notification.
**Depends on:** sprint 8.
**Design:** [scheduler.md](../architecture/scheduler.md), [notifications](../features/notifications/functionality.md), [notifications screens](../features/notifications/screens.md).

## Coverage

| Criterion | Feature doc |
|---|---|
| Running `runDueChecks` twice for one day and project sends no duplicates | scheduler #1 |
| `POST /api/cron/tick` without the right bearer secret returns 401 | scheduler #2 |
| A next-morning run sends the previous working day's missing digest once | scheduler #3 |
| Nothing to report: no `plan_missing` and no `eod_digest` | scheduler #4 |
| After plan-due, one `plan_missing` per lead per project with exactly the eligible members, and one `plan_reminder` each | notifications #1 |
| The digest lists "no plan" and "missing EOD" separately, plus unfinished entries, open blockers and over-estimate items | notifications #2 |
| No `eod_digest` for a project with nothing to report | notifications #3 |
| The bell shows the unread count, and marking read clears it | notifications #4 |
| On a holiday or non-working day nothing is sent; full-day leave members are never listed | leave-and-holidays #1 |
| A lead with no plan gets a `plan_reminder` like any member | daily-plan-and-eod #9 |

Also finishes the "checks" parts of users-and-auth #7 and workspaces-and-projects #3 and #4.

## Review focus

- A bearer header of a different length than `CRON_SECRET` must return 401 without throwing (compare SHA-256 digests with `timingSafeEqual`).
- A failure in one workspace (for example a bad timezone value) must be logged, reported in the JSON summary, and must not stop the other workspaces.
- A run that crashes after writing `check_runs` but before the notifications must roll back both (one transaction per project check).
- A deactivated user and a member removed from the project must not be listed, even if they have no plan.
- The bell must stop polling while the browser tab is hidden (agent's call), to save database compute.

## Tasks

### Task 9.1: Bell

**Files:** `src/server/queries/notifications.ts`, `src/app/api/notifications/route.ts`, `src/server/actions/notifications.ts`, `src/components/bell/*`, `src/components/app-header.tsx` (extend), `tests/integration/notifications.test.ts`
**Produces:** `listNotifications(db, userId, limit = 20): Promise<{ unreadCount: number; items: NotificationView[] }>`, `markRead(db, actor, { ids: string[] })`, `markAllRead(db, actor)`

- `GET /api/notifications` returns `listNotifications` for the session user; 401 without a session.
- Polls every 30 seconds while the tab is visible. Clicking an item marks it read and opens its link. Digest items expand into their sections; member names link to `boardLink(..., date, memberId)`.
- **Tests:** 25 notifications give 20 items, newest first, and `unreadCount` 25; `markRead` of 2 gives 23; marking another user's notification changes nothing; `markAllRead` gives 0.
- **Commit:** `feat: add notification bell and endpoint`

### Task 9.2: Eligible members and digest builder

**Files:** `src/server/scheduler/eligible.ts`, `src/server/scheduler/digest.ts`, `tests/unit/digest.test.ts`, `tests/integration/eligible.test.ts`
**Produces:**
- `getEligibleMembers(db, { projectId, date, ws }): Promise<Array<{ userId; name; isLead }>>` (member on that date, not banned, no full-day leave; leads included)
- `buildDigest(input: { noPlan; missingEod; unfinished; openBlockers; overEstimate }): DigestPayload | null` (null when every section is empty)

- **Tests:**
  - unit: all sections empty gives null; one open blocker gives a payload with that section only; "no plan" and "missing EOD" are separate keys
  - integration: a member with full-day leave, a deactivated user and a member removed yesterday are not eligible; a member with half-day leave and a lead are eligible
- **Commit:** `feat: add eligible members and digest builder`

### Task 9.3: `runDueChecks`

**Files:** `src/server/scheduler/run-due-checks.ts`, `tests/integration/run-due-checks.test.ts`
**Consumes:** `localDate`, `isPastDue`, `isWorkingDay`, `previousWorkingDay` (sprint 1), `getHolidaySet` (sprint 8), `leadRecipients`, `notify` (sprints 4, 6), `boardLink` (sprint 7)
**Produces:** `runDueChecks(now: Date, db = defaultDb): Promise<TickSummary>` where `TickSummary = { ranAt: string; workspaces: Array<{ slug: string; checks: Array<{ projectKey; date; kind: 'plan_missing' | 'eod_digest'; sent: number }>; error?: string }> }`; `claimCheck(tx, { projectId, date, kind }): Promise<boolean>` (`INSERT ... ON CONFLICT DO NOTHING RETURNING id`)

- Steps from [scheduler.md](../architecture/scheduler.md#what-it-does): for today and the previous working day; skip non-working days and holidays; skip archived projects; `plan_reminder` only for today; empty alerts not sent but the `check_runs` row is still written.
- Notification links: `plan_missing` and `eod_digest` use `boardLink(slug, key, date)`; `plan_reminder` uses `/today`.
- **Tests** (Web Team: Asia/Kolkata, Mon-Fri, plan 10:30, EOD 19:00; WEB has lead Leo and members Asha, Ravi):
  - `2026-12-02T05:45Z` (11:15 IST), Ravi and Leo without plans: Leo gets 1 `plan_missing` listing Leo and Ravi; Ravi and Leo each get 1 `plan_reminder` (scheduler, notifications #1, daily #9)
  - the same `now` again: no new rows (scheduler #1)
  - two calls at once with `Promise.all`: one set of rows
  - `2026-12-02T13:45Z` (19:15 IST): Asha has a plan with no EOD, Ravi has no plan: the digest has Ravi under "no plan" and Asha under "missing EOD" (notifications #2)
  - everyone planned, EOD done, all entries done, no blockers or over-estimate items: no `plan_missing`, no `eod_digest`, both `check_runs` rows exist (scheduler #4, notifications #3)
  - EOD-due 23:30: run at `2026-12-02T17:45Z` (23:15 IST) sends no digest; run at `2026-12-02T19:45Z` (Thursday 01:15 IST) sends Wednesday's digest; run at `21:45Z` sends nothing new (scheduler #3)
  - no runs on Wednesday at all; first run Thursday `2026-12-02T19:45Z`: Wednesday's `plan_missing` and `eod_digest` are sent, no `plan_reminder`
  - Wednesday is a holiday, or a Saturday: no rows (leave-and-holidays #1)
  - Asha on full-day leave is never listed (leave-and-holidays #1)
  - a project with no lead: alerts go to the WS admins
  - an archived project gets nothing; after `unarchiveProject` the next run checks it (workspaces #4)
  - a member removed from the project or the workspace is not listed (users #7, workspaces #3)
  - a workspace with timezone `Bad/Zone` is reported with `error` and the other workspace's checks still run
- **Commit:** `feat: add runDueChecks with idempotency and catch-up`

### Task 9.4: Tick route and scripts

**Files:** `src/app/api/cron/tick/route.ts`, `src/server/cron-auth.ts`, `scripts/tick.ts`, `tests/unit/cron-auth.test.ts`, `tests/integration/tick-route.test.ts`
**Produces:** `isValidCronAuth(header: string | null, secret: string): boolean`; `POST /api/cron/tick` (returns `TickSummary` as JSON, `dynamic = 'force-dynamic'`); `pnpm tick [--at <ISO>]`; `pnpm tick:loop`

- The route always uses the real clock. Only the script accepts `--at`.
- **Tests:** unit: no header, `Bearer wrong`, a header of another length, and `Basic <secret>` are false; `Bearer <secret>` is true. Integration: calling the route handler without the header returns 401 (scheduler #2); with it returns 200 and a JSON body with `ranAt`.
- **Commit:** `feat: add secret-protected tick route and tick scripts`

### Task 9.5: End-to-end flow

**Files:** `tests/e2e/global-setup.ts` (extend), `tests/e2e/digest.spec.ts`
- The e2e workspace works every day (ISO 1-7) with plan-due 00:01 and EOD-due 00:02 Asia/Kolkata, so both are past whenever the test runs (except in the first 2 minutes after midnight IST).
- E2E: Asha has a submitted plan and no EOD; Ravi has no plan. The test calls `POST /api/cron/tick` with the e2e `CRON_SECRET`. Leo logs in. Expected: the bell shows a count; the list has `plan_missing` and `eod_digest`; expanding the digest shows Ravi under "No plan" and Asha under "Missing EOD"; **Mark all read** clears the count (notifications #4).
- **Commit:** `test: e2e for tick and digest in the bell`

## Test plan

| Level | Files | Command |
|---|---|---|
| Unit | `digest`, `cron-auth` | `pnpm test:unit` |
| Integration | `notifications`, `eligible`, `run-due-checks`, `tick-route` | `pnpm test:integration` |
| E2E | `digest.spec.ts` | `pnpm test:e2e` |

## Manual test script

Setup: `pnpm db:seed:demo`, `pnpm dev`. As Wendy, set Web Team's plan-due and EOD-due to times a few minutes in the past.

1. Run `pnpm tick`. Expected: printed JSON lists Web Team with `plan_missing` and `eod_digest` checks and how many were sent.
2. Run `pnpm tick` again. Expected: the same checks with `sent: 0`.
3. Log in as `lead@demo.test`. Expected: the bell count is 2 or more within 30 seconds.
4. Open the bell. Click the digest. Expected: sections "No plan", "Missing EOD", unfinished entries, open blockers, over-estimate items; clicking a member opens the board filtered to them.
5. Click **Mark all read**. Expected: the count clears.
6. Log in as a member who had no plan. Expected: a `plan_reminder` that opens `/today`.
7. Run `curl -i -X POST http://localhost:3000/api/cron/tick`. Expected: `401`. Run it with `-H "Authorization: Bearer $CRON_SECRET"`. Expected: `200` and JSON.
8. Add today as a holiday in Web Team, delete today's `check_runs` rows in Drizzle Studio, and run `pnpm tick`. Expected: no checks for Web Team. Remove the holiday.
9. Run `pnpm tick --at "<tomorrow>T01:15:00+05:30"` after deleting today's `eod_digest` row. Expected: today's digest is sent as a catch-up, once.
10. Reset the due times to 10:30 and 19:00.

## Build notes (2026-12-05)

Where the build differs from the tasks above:
- **Tick route:** no `export const dynamic = 'force-dynamic'`. With Cache Components on (`next.config.ts`), Next.js 16 rejects that segment config, and a `POST` handler is never prerendered anyway.
- **`claimCheck`** also takes `orgId`, because `check_runs.org_id` is `NOT NULL` (same precedent as `notify`).
- **E2E users:** `digest.spec.ts` uses its own workspace (Digest Team / `DIG`) and users (lead Lata, Arun with a plan and no EOD, Rohan with no plan) instead of Leo, Asha and Ravi, so the spec does not change what the other specs see on `/today`.
- **Digest over-estimate section:** lists only Open and In progress items (agent's call, recorded in [notifications](../features/notifications/functionality.md#eod-digest-contents)).
- **Demo data:** `pnpm db:seed:demo` runs the previous working day's checks (clock set just before today's plan-due), so Leo's bell has a `plan_missing` and an `eod_digest`, and today's checks are left for `pnpm tick`.
- **Unrelated e2e fix:** `daily-plan.spec.ts` and `eod.spec.ts` failed on non-working days and on working days before plan-due, on `main` too, because the "Yesterday's EOD" section repeats some work items. Their locators are now scoped to the Suggestions and Pick work item sections.

## Done when

- [ ] All ten criteria in the coverage table pass.
- [ ] Definition of done in [README.md](README.md#definition-of-done-every-sprint) is met.
