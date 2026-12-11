# Scheduler: `runDueChecks(now)` and the tick

The scheduler sends the time-based alerts: the morning "no plan" alert and the end-of-day digest. Instant alerts (blockers, work item assignments and notes) are sent by the request that causes them, not by the scheduler.

## Trigger

One function, `runDueChecks(now)`, runs **every 2 hours**. How it is called depends on the host. The code is the same everywhere.

| Host | Trigger |
|---|---|
| Vercel Hobby (pilot) | A GitHub Actions scheduled workflow calls `POST /api/cron/tick` every 2 hours (agent's call). Vercel Hobby cron runs at most once a day, so it cannot be used. Fallback: cron-job.org. See [configuration.md](configuration.md#github-actions). |
| Vercel Pro | Vercel Cron on the same 2-hour schedule. Vercel Cron sends `GET`; the route answers `GET` the same way as `POST`, with the same `CRON_SECRET` check (added 2026-12-11, `ISSUES.md` B8), so only `vercel.json`'s `crons` entry is missing. |
| Own server (Docker) | `pnpm tick:loop` in a container calls the function on the same schedule. |
| Local development | `pnpm tick` runs once (optional `--at` time). `pnpm tick:loop` repeats every 2 hours. |

`POST /api/cron/tick` requires `Authorization: Bearer $CRON_SECRET`, compared in constant time (`src/server/cron-auth.ts`). It returns a JSON summary of what ran: `{ ranAt, workspaces: [{ slug, checks: [{ projectKey, date, kind, sent }], error? }] }`, where `sent` counts the notifications written (0 when the check already ran or had nothing to report).

## Schedule (agent's call)

- Runs at minute 15 of every odd hour, Asia/Kolkata time: 01:15, 03:15, 05:15, 07:15, 09:15, 11:15, 13:15, 15:15, 17:15, 19:15, 21:15, 23:15.
- In UTC, which GitHub Actions uses, this is `45 1-23/2 * * *` (01:15 IST is 19:45 UTC the day before).
- With the default due times (plan 10:30, EOD 19:00), `plan_missing` arrives at 11:15 and `eod_digest` at 19:15.
- **Delay:** a scheduled alert can arrive up to 2 hours after its due time. This is the user's choice, in exchange for fewer runs. GitHub can delay a scheduled run further under load. Instant alerts are not delayed.

## What it does

For each workspace, in that workspace's timezone, for **today and the previous working day**:

1. Skip today if it is not a working day or is a holiday. The previous working day is always checked.
2. Find eligible members for each project: a member of the project on that date (see [data-model.md](data-model.md#calculated-values)), not deactivated, and not on full-day leave. Half-day leave counts as working. Leads are eligible too, because leads are participants.
3. **After plan-due:** for each project, collect the eligible members with no submitted plan. If there are any, send one `plan_missing` notification to each lead, and, for today only, one `plan_reminder` to each of those members.
4. **After EOD-due:** for each project, build the digest. If it has anything to report, send one `eod_digest` to each lead. An empty digest is not sent (agent's call). Over-estimate items still private to their creator (`shared_at` not set) are left out of the digest.
5. A project with no lead sends its alerts to the workspace admins (agent's call).
6. Archived projects are skipped.

What each notification contains is in [notifications](../features/notifications/functionality.md).

### Why the previous working day is included (agent's call)

With 2 hours between runs, a workspace whose EOD-due is after the last run of the day would otherwise never get that day's digest. The next morning's first run sends it. `plan_reminder` is not sent for a past day, because a reminder to plan yesterday is useless.

### State at send time (agent's call)

- A notification shows the state when it was sent. A later plan, EOD update or leave does not change or re-send it.
- The day lock is calculated when read, so the scheduler writes nothing to `plan_entries`. See [data-model.md](data-model.md#calculated-values).

## Idempotency

- In one transaction: `INSERT INTO check_runs ... ON CONFLICT DO NOTHING`, then write the notifications only if the row was inserted.
- `check_runs` is unique on (project_id, date, kind), so each check runs at most once per project per day. The row is written even when there is nothing to send.
- If the transaction fails, it rolls back and the next run retries.
- Catch-up covers today and the previous working day. Older missed checks are not sent.

## Failure isolation

A failure in one workspace (for example an unknown timezone) is logged and reported as `error` on that workspace in the JSON summary. It does not stop the checks for the other workspaces. The tick then answers 500 with the full summary, so the workflow's `curl --fail-with-body` fails, still printing it, and the GitHub Actions run turns red (2026-12-11, `ISSUES.md` B4). The summary in the run's log names the failing workspace.

## Housekeeping (2026-12-11)

After the workspaces, every tick deletes AI assistant rows it no longer needs: rate-limit windows older than an hour (`mcp_rate_limits`) write log rows older than 90 days (`mcp_write_log`), and OAuth apps nobody allowed, a day after they registered (`oauth_client`; apps someone disconnected are kept). See [mcp](../features/mcp/functionality.md). A failure here is logged and never fails the tick.

## Database compute budget

Neon Free stops the database after 5 minutes without queries and gives 100 CU-hours per project per month (about 400 hours at the smallest size, 0.25 CU). A run every 5 minutes would keep it awake all month, about 180 CU-hours. With 12 runs a day, each waking the database for about 5 minutes, the scheduler uses about 30 hours a month, about 7.5 CU-hours, plus normal daytime use. Sources: https://neon.com/docs/introduction/plans , https://neon.com/pricing (checked 2026-12-02).

## Time helper

`src/server/time.ts` holds all timezone logic, so it can be tested on its own:
- `localDate(ws, now)`: the calendar date in the workspace's timezone.
- `dueAt(ws, kind, date)`: the instant plan-due or EOD-due falls on a local date.
- `isPastDue(ws, kind, now, date?)`: whether plan-due or EOD-due has passed for `date` (default: today) in the workspace's local time.
- `isWorkingDay(ws, date, holidays)`: a working weekday that is not a holiday.
- `previousWorkingDay(ws, date, holidays)` and `nextWorkingDay(ws, date, holidays)`: the nearest working day before or after `date`, skipping non-working days and holidays.
- `isLocked(ws, date, holidays, now)`: whether the day lock has passed (the next working day's plan-due).

It uses date-fns v4 with `@date-fns/tz` (agent's call).

## Edge cases

| Case | Expected behaviour |
|---|---|
| Two runs at once | The unique `check_runs` row lets only one run send alerts |
| A run is missed or delayed | The next run sends the due checks for today and the previous working day, once |
| EOD-due after the day's last run | The next morning's first run sends that day's `eod_digest` |
| Nothing to report | No `plan_missing` or `eod_digest`; the `check_runs` row is still written |
| Member removed from the project before the check | Not eligible from the removal date on |
| Workspace timezone changed | Applies from the next run, using the new local date |
| DST change | Due times follow the local wall clock |
| Workspace with no working days | Nothing is due; the workspace is skipped |

## Acceptance criteria

- [x] Running `runDueChecks` twice for the same day and project sends no duplicates.
- [x] `POST /api/cron/tick` without the correct bearer secret returns 401.
- [x] A run on the next morning sends the previous working day's missing `eod_digest` once, and a later run does not send it again.
- [x] For a project where every eligible member submitted a plan and an EOD update with all entries done, and there are no open blockers or over-estimate items, no `plan_missing` and no `eod_digest` are sent.
