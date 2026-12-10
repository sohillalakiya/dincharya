# Notifications: functionality

Screen: [screens.md](screens.md). Table: `notifications` in [data-model.md](../../architecture/data-model.md). Timing of scheduled alerts: [scheduler.md](../../architecture/scheduler.md).

The MVP sends in-app notifications only. There is no email, Slack, Teams or browser push.

## Notification types

| Type | Sent by | Recipient | Content |
|---|---|---|---|
| `plan_missing` | scheduler, after plan-due | each project lead | members with no plan that day |
| `plan_reminder` | scheduler, after plan-due, today only | each member with no plan | reminder to submit today's plan |
| `eod_digest` | scheduler, after EOD-due | each project lead | see below |
| `blocker_raised` | raising a blocker | each project lead, except the raiser | member, work item, blocker text |
| `blocker_resolved` | resolving a blocker | the person who raised it, unless they resolved it | work item, who resolved it |
| `work_item_assigned` | creating a work item with an assignee, or assigning one | the new assignee, unless they assigned themselves | item number and title, who assigned it |
| `work_item_noted` | adding a comment or progress note, or re-estimating | reporter and assignee, not the note author | item number, who wrote it, note kind, excerpt |

A project with no lead sends lead alerts to the workspace admins (agent's call).

The instant types save what they show when they are sent (user's call, 2026-12-10): who acted, the item's key, number and title, and the blocker text or note excerpt (whitespace flattened, up to 140 characters). A later rename, or losing sight of the item, doesn't change a notification already sent. Notifications sent before 2026-12-10 hold only the key and number, and show only those.

Overrun notes, written by the EOD's overrun prompt, send no `work_item_noted` (user's call, 2026-12-10). Overruns arrive in bulk at EOD, and the lead already sees them on the board, in the digest's Over estimate section and on the item.

Scheduled alerts (`plan_missing`, `plan_reminder`, `eod_digest`) come from the check that runs every 2 hours. Each run checks today (when it is a working day) and the previous working day, so a missed run is caught up later. A catch-up run for a day that is over sends `plan_missing` and `eod_digest` but no `plan_reminder`: a reminder to plan a past day is useless. Scheduled alerts can arrive up to 2 hours after a due time. With the default due times they arrive at 11:15 and 19:15. See [scheduler.md](../../architecture/scheduler.md#schedule-agents-call). The other types are sent at once.

Going over estimate does not send an instant alert. It appears in the EOD digest, to avoid alert spam.

## EOD digest contents

One `eod_digest` per lead per project per day, listing, each as its own section:
- **No plan:** members with no submitted plan that day
- **Missing EOD:** members with a submitted plan (not "no work") but no EOD update
- **Unfinished entries:** Partial and Not-done entries in those members' submitted plans, with their work items and EOD notes
- **Open blockers**, whatever their date, with who raised them and when
- **Over estimate:** work items that are still Open or In progress, with original estimate, current estimate, days worked and the latest overrun reason. Done and Cancelled items are left out (agent's call, 2026-12-05): they need no follow-up, and would otherwise put the same item in every digest forever.

Work items that were deleted are left out of every section. Work items still private to their creator (made on Today and not yet in a submitted plan) are left out of Over estimate; the other sections only hold shared items anyway, since submitting a plan or raising a blocker shares the item. See [work-items](../work-items/functionality.md#private-until-submitted-users-call-2026-12-07).

Sections with nothing in them are left out of the digest. Entry statuses are read through the day lock, like the board: a catch-up digest sent after the lock shows a still-planned entry as Not done with the note "no EOD".

One digest per project, never one alert per entry.

## Empty alerts are not sent (agent's call)

- No `plan_missing` is sent when every eligible member has a plan.
- No `eod_digest` is sent when all its sections are empty.

## State at send time (agent's call)

A notification shows the state when it was sent. A later plan, EOD update or leave does not change it or send it again. See [scheduler.md](../../architecture/scheduler.md#state-at-send-time-agents-call).

## Who is checked

- Every member of the project on that date, including leads. Leads are participants. Half-day leave still counts as working.
- The scheduler skips non-working days, holidays, members on full-day leave, deactivated users, members removed from the project, and archived projects. See [leave-and-holidays](../leave-and-holidays/functionality.md).

## Bell endpoint

- `GET /api/notifications` returns the unread count and the latest notifications for the logged-in user, read or not, 20 by default (agent's call). A user only ever gets their own. Without a session it returns 401 `UNAUTHENTICATED`.
- The bell polls it every 30 seconds while the browser tab is visible, and once more when the tab becomes visible again (agent's call). A hidden tab does not poll, so it does not keep the database awake. Realtime updates are out of scope.
- Marking read sets `read_at`. Opening a notification marks it read; **Mark all read** marks every unread one. Marking someone else's notification does nothing.

## Edge cases

| Case | Expected behaviour |
|---|---|
| Lead is also a member with no plan | Gets their own `plan_reminder` and the lead's `plan_missing` |
| Scheduler missed a day | The next run sends that day's `plan_missing` and `eod_digest`, but no `plan_reminder` |
| Project has no lead | Lead alerts go to the workspace admins |
| Scheduler runs twice | No duplicates (see [scheduler.md](../../architecture/scheduler.md#idempotency)) |
| Nothing to report | No digest |

## Acceptance criteria

- [x] `runDueChecks` after plan-due on a working day sends one `plan_missing` per lead per project, listing exactly the eligible members without a plan, and one `plan_reminder` to each of those members.
- [x] `eod_digest` lists members with no plan and members missing an EOD update as separate sections, plus Partial and Not-done entries with notes, open blockers, and over-estimate work items with their latest overrun reason.
- [x] No `eod_digest` is sent for a project with nothing to report.
- [x] A project with no lead sends its scheduled alerts to the workspace admins.
- [x] Members on full-day leave, deactivated members and members removed from the project are not listed; half-day leave still counts.
- [x] No alerts are sent for a holiday, a non-working day or an archived project.
- [x] Running the check twice, or two runs at once, sends nothing twice.
- [x] The bell shows the unread count, and marking notifications read clears it.
