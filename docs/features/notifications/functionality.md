# Notifications: functionality

Screen: [screens.md](screens.md). Table: `notifications` in [data-model.md](../../architecture/data-model.md). Timing of scheduled alerts: [scheduler.md](../../architecture/scheduler.md).

The MVP sends in-app notifications only. There is no email, Slack, Teams or browser push.

## Notification types

| Type | Sent by | Recipient | Content |
|---|---|---|---|
| `plan_missing` | scheduler, after plan-due | each project lead | members with no plan today |
| `plan_reminder` | scheduler, after plan-due | each member with no plan | reminder to submit today's plan |
| `eod_digest` | scheduler, after EOD-due | each project lead | see below |
| `blocker_raised` | raising a blocker | each project lead | member, work item, blocker text |
| `blocker_resolved` | resolving a blocker | the person who raised it | work item, who resolved it |
| `work_item_assigned` | assigning a work item | the new assignee | item number and title |
| `work_item_noted` | adding a note (comment, progress, overrun, re-estimate) | reporter and assignee, not the note author | item number, note kind, excerpt |

A project with no lead sends lead alerts to the workspace admins (agent's call).

Scheduled alerts (`plan_missing`, `plan_reminder`, `eod_digest`) come from the check that runs every 2 hours, so they can arrive up to 2 hours after a due time. With the default due times they arrive at 11:15 and 19:15. See [scheduler.md](../../architecture/scheduler.md#schedule-agents-call). The other types are sent at once.

Going over estimate does not send an instant alert. It appears in the EOD digest, to avoid alert spam.

## EOD digest contents

One `eod_digest` per lead per project per day, listing, each as its own section:
- **No plan:** members with no submitted plan that day
- **Missing EOD:** members with a submitted plan (not "no work") but no EOD update
- Partial and Not-done entries, with their work items and notes
- open blockers, whatever their date
- over-estimate work items that are still Open or In progress, with original estimate, current estimate, days worked and the latest overrun reason. Done and Cancelled items are left out (agent's call, 2026-12-05): they need no follow-up, and would otherwise put the same item in every digest forever.

Sections with nothing in them are left out of the digest. Entry statuses are read through the day lock, like the board: a catch-up digest sent after the lock shows a still-planned entry as Not done with the note "no EOD".

One digest per project, never one alert per entry.

## Empty alerts are not sent (agent's call)

- No `plan_missing` is sent when every eligible member has a plan.
- No `eod_digest` is sent when all its sections are empty.

## State at send time (agent's call)

A notification shows the state when it was sent. A later plan, EOD edit or leave does not change it or send it again. See [scheduler.md](../../architecture/scheduler.md#state-at-send-time-agents-call).

## Who is checked

- Every member of the project on that date, including leads. Leads are participants.
- The scheduler skips non-working days, holidays, members on full-day leave, deactivated users, members removed from the project, and archived projects. See [leave-and-holidays](../leave-and-holidays/functionality.md).

## Bell endpoint

- `GET /api/notifications` returns the unread count and the latest notifications for the logged-in user, 20 by default (agent's call).
- The bell polls it every 30 seconds while the browser tab is visible, and once more when the tab becomes visible again (agent's call). A hidden tab does not poll, so it does not keep the database awake. Realtime updates are out of scope.
- Marking read sets `read_at`.

## Edge cases

| Case | Expected behaviour |
|---|---|
| Lead is also a member with no plan | Gets their own `plan_reminder` and the lead's `plan_missing` |
| Project has no lead | Lead alerts go to the workspace admins |
| Scheduler runs twice | No duplicates (see [scheduler.md](../../architecture/scheduler.md#idempotency)) |
| Nothing to report | No digest |
| EOD edited after the digest | Digest not re-sent |

## Acceptance criteria

- [x] `runDueChecks` after plan-due on a working day sends one `plan_missing` per lead per project, listing exactly the eligible members without a plan, and one `plan_reminder` to each of those members.
- [x] `eod_digest` lists members with no plan and members missing an EOD update as separate sections, plus Partial and Not-done entries with notes, open blockers, and over-estimate work items with their latest overrun reason.
- [x] No `eod_digest` is sent for a project with nothing to report.
- [x] The bell shows the unread count, and marking notifications read clears it.
