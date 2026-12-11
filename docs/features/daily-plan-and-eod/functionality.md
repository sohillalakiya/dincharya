# Daily plan and EOD: functionality

Screens: [screens.md](screens.md). Tables: `day_plans`, `plan_entries` in [data-model.md](../../architecture/data-model.md).

## Work items first

Every plan entry points to a work item. There are no free-text tasks. A work item must exist before it can be planned. It is created on the Work items screen or through the "+ New work item" pop-up on `/today`. The pop-up assigns the item to the member. While today's plan is not yet submitted, **Create & add to plan** adds it to the plan in the same step, and **Create only** does not (user's call, 2026-12-08): the item stays private to the member until it is in a submitted plan, and is listed under **Your open items** on Today to add later. See [work-items](../work-items/functionality.md).

## Who posts

Every project member posts a daily plan and an EOD update for each of their projects. This includes leads: leads are participants and are checked like any member (agent's call).

## Daily flow

1. **Morning:** the member picks work items for each project and submits the plan, which sets `plan_submitted_at`. A plan submitted after plan-due sets `late_plan = true`, but only on a working day: a weekend or a workspace holiday has no due times, so a plan made then is never late.
2. **During the day:** the member adds and removes entries and marks today's goals done.
3. **End of day:** the member sets a status for each entry, with a note where one is needed, which sets `eod_submitted_at`. An EOD update submitted after EOD-due sets `late_eod = true`, on a working day only, as for plans.
4. **After the EOD:** the update is the day's record, on the project board for the member (their own row) and for leads and admins (every row). It leaves the member's `/today`: the project shows only a "Day closed" summary with a link to that record (user's call, 2026-12-08).

There is one `day_plans` row per user, project and date, and one `plan_entries` row per planned work item on that day.

## What can be planned

- Work items in the same project that are assigned to the member or unassigned, and whose status is `open` or `in_progress`.
- Planning an unassigned item assigns it to the member (agent's call).
- The first time an item is planned, its status moves from `open` to `in_progress`.
- One work item can appear only once in a day plan.
- Entries are always added to today's plan, by the workspace's local date. There is no planning ahead or back-filling.
- Days worked count only submitted plans, so entries in a plan that was never submitted do not add days worked.

## Suggestions

The next morning, the plan form suggests the member's work items that were in their submitted plan on the previous working day, are still `in_progress` and are not already in today's plan. The member keeps or drops each one. Drop asks for confirmation first (user's call, 2026-12-08). It only hides the suggestion on the page: nothing is saved, so it shows again on reload while it still qualifies (agent's call). There is no copying of tasks: the work item itself carries the history.

## EOD

- **Status** per entry: `done`, `partial` or `not_done`. A note is required for `partial` and `not_done`.
- **Done means the work item is finished** (user's call, 2026-12-09): it sets the work item to `done` with `completed_at`, and `item_completed` on the entry. `partial` and `not_done` leave the item open, so a multi-day item is reported as Partial until its last day. There is no separate "Work item complete" toggle any more (before 2026-12-09 there was, and Done only described today's goal). An item that is already `done` keeps its first `completed_at`, so the 30-day summary doesn't move it; a cancelled item still in the plan becomes `done` (user's call, 2026-12-10).
- Every entry in the plan needs a status. The form checks this before sending and marks each row without one "Pick a status". On the server a missing row fails with `VALIDATION` "Every entry needs a status".
- **Overrun prompt:** an entry whose work item is over estimate needs an overrun reason and a new estimate greater than days worked. The new estimate is not needed when the status is Done; the overrun note then has no new estimate, and any new estimate sent is ignored. See [work-items](../work-items/functionality.md#overrun).
- **Submitting is final** (user's call, 2026-12-08). A day's EOD update is submitted once; a second submit fails with `VALIDATION` "This EOD is already submitted" and changes nothing. Before 2026-12-08 a submitted EOD could be edited until the next working day's plan-due.

## Edit windows (agent's call)

- The plan can be edited until the EOD update is submitted: add, remove and reorder entries, today's notes and the goal-done toggle. After that each change fails with `VALIDATION` "The plan is closed", and `/today` no longer shows the plan.
- A locked day can't be edited either, even without an EOD: removing, reordering, noting or ticking its entries fails with `VALIDATION` "This day is locked" (fixed 2026-12-09, `ISSUES.md` B9; before, only Today's screen stopped it).
- Once the plan is submitted, there is no second submit. Each change saves at once, and an item added then is part of the submitted plan straight away, so leads see it on the board. `late_plan` keeps the value it got at submit.
- Because of that, after submitting, the "+ New work item" pop-up only creates the item. The member then chooses to add it to the plan or not (user's call, 2026-12-07). Before submitting, the pop-up adds the new item to the draft plan unless the member picks **Create only**.
- A submitted plan needs at least one work item. If today's submitted plan loses its last item (removed from the plan, or the work item is deleted), it goes back to "not submitted" on Today and the board, and the member submits it again. Submitting again is marked late if it is after plan-due (user's report, 2026-12-07). A past day's plan stays submitted.
- A missing EOD update can be submitted until the next working day's plan-due time, from the "Yesterday" section of `/today`. A submitted one cannot be changed (see [EOD](#eod)).
- Deleting a planned work item (reporter, leads and admins can) removes its entries from every plan whose EOD is not yet submitted. Entries in EOD-submitted plans stay in the database as history, but Today, the board and the summary skip deleted items. See [work-items](../work-items/functionality.md).

## Yesterday's EOD and day lock (agent's call)

- Until that day locks (the next working day's plan-due: today's on a working day, Monday's all weekend for a Friday; 2026-12-11, `ISSUES.md` B3), `/today` offers the EOD form for the previous working day if its plan was submitted and its EOD update is missing. A submitted EOD is not shown (user's call, 2026-12-08), nor is a plan that was never submitted (2026-12-09, `ISSUES.md` B2).
- An EOD needs a submitted plan: submitting one for a plan that was never submitted fails with `VALIDATION` "Submit the plan before the EOD" (2026-12-09).
- At plan-due, that day locks. Nothing is written when it locks. Entries still `planned` are shown and counted as `not_done`, with the note "no EOD", wherever they are read: the board, the work item's daily log, the EOD digest and the 30-day summary.
- A day locks at the plan-due time of the next working day after it. Submitting or editing its EOD after that fails with `VALIDATION` "This day is locked".
- The locked day still counts toward the item's days worked if the plan was submitted.

## "No work on this project today"

- Marks the project as having both plan and EOD submitted for today, with `no_work = true`. The member is not listed under "no plan" or "missing EOD".
- It never sets `late_plan` or `late_eod`, even after the due times (agent's call).
- It works only on a plan with no entries; otherwise `VALIDATION` "This plan already has entries". It closes the plan, so nothing can be added while it is on.
- It can be undone the same day. Undoing clears `no_work` and both submitted times, so the plan is back to not submitted.

## Several workspaces (agent's call)

`/today` groups projects by workspace. Each group uses that workspace's local date and due times, so one user can be in a different "today" in different workspaces.

## Your open items (user's call, 2026-12-08)

- Under Pick work item, Today lists the member's own items in the project: assigned to them, `open` or `in_progress`, not deleted, not in today's plan, and not already shown as Suggestions. Newest first, at most 20, with the total.
- It includes items made with **Create only**, which only their creator can see until they are in a submitted plan. Unassigned items are not listed; the search finds them.
- Not shown on a past day or once the day's EOD is in. Built by `listMyOpenItems` in `src/server/queries/plannable.ts`.

## Past days (user's call, 2026-12-08)

- `/today?date=yyyy-MM-dd` shows an earlier day, read-only: the member's own plan, entries and EOD for each project they belong to now. Nobody else's plans show.
- "Today" is the first workspace's local date. That date itself, a future date or a malformed one goes back to `/today`.
- Nothing can be changed there: no suggestions, no pending yesterday, no forms. Entries are day-locked as everywhere, so an entry never closed reads its locked status.
- A plan never sent on a working day reads "Missed". An EOD reads "Missed" only when the plan was sent; otherwise "Not sent". A late EOD reads "Sent 19:40 · late".
- Built on `getTodayView(db, actor, now, { date })` in `src/server/queries/today.ts`.

## Inputs

| Input | Type | Required | Constraints | Default |
|---|---|---|---|---|
| entry.work_item_id | uuid | yes | item in the same project, assigned to me or unassigned, status open or in_progress, not deleted, not already in today's plan | none |
| entry.today_note | string | no | up to 2000 chars (user's call, 2026-12-10) | empty |
| eod.status | enum | yes | done, partial, not_done | none |
| eod.note | string | if partial or not_done | 1-1 000 chars | none |
| eod.overrun_reason | string | if the item is over estimate | 1-1 000 chars | none |
| eod.new_estimate_days | number | if over estimate and status is not done | greater than days worked, up to 60, step 0.5 | none |

## Edge cases

| Case | Expected behaviour |
|---|---|
| Member in no projects | `/today` shows an empty state; no alerts |
| Plan submitted after plan-due but before the tick | Not listed under "no plan"; flagged late |
| "No work today" on a project | Counts as plan and EOD submitted; never late |
| Plan or EOD submitted on a weekend or holiday, after the due time | Not late. Fixed on 2026-12-06: before, these were marked late and the board showed "Missing EOD" on days off |
| Item assigned to someone else | Not offered in the picker; planning it fails with `VALIDATION` |
| Item cancelled after it was planned today | Entry stays; EOD still allowed |
| Entry marked Done at EOD | Item becomes `done`, `item_completed` is set on the entry, and the item is not suggested again |
| EOD submitted a second time (another tab, double click) | `VALIDATION` "This EOD is already submitted"; nothing changes |
| Today's submitted plan loses its last entry (Remove, or the item is deleted) | Plan goes back to not submitted and `late_plan` is cleared; submitting again works out lateness afresh |
| A past day's submitted plan loses its last entry | Plan stays submitted |
| Planned work item deleted | Its entries leave every plan whose EOD is not submitted; entries in EOD-submitted plans stay as hidden history |
| "No work today" on a plan that has entries | `VALIDATION` |
| Plan entries saved but plan never submitted | No days worked; member listed as having no plan |
| Yesterday's EOD missing at plan-due | Day locks; its `planned` entries read as `not_done` ("no EOD") |
| EOD submitted after the day locked | `VALIDATION` "This day is locked" |
| Entry removed, reordered, noted or ticked after the day locked | `VALIDATION` "This day is locked" |
| EOD submitted for a plan that was never submitted | `VALIDATION` "Submit the plan before the EOD"; nothing changes |

## Acceptance criteria

- [x] A user in projects P1 and P2 sees both on `/today`; submitting creates two `day_plans`.
- [x] Saving a plan entry without a work item, or with an item assigned to someone else, fails with `VALIDATION`.
- [x] Planning an unassigned `open` item assigns it to the planner and sets it to `in_progress`.
- [x] On the next working day, my `in_progress` items from yesterday that are not done appear as suggestions.
- [x] Submitting an EOD update with a Partial or Not-done entry and an empty note fails with `VALIDATION`.
- [x] Marking an entry Done at EOD sets the work item to `done`, sets `item_completed` on the entry, and the item is no longer offered for planning. Partial and Not done leave it open.
- [x] After the next working day's plan-due, an entry left `planned` shows as Not done ("no EOD") on the board and counts as not done in the 30-day summary, and the EOD form for that day is no longer offered. The `plan_entries` row is unchanged.
- [x] Marking "No work on this project today" after plan-due does not set `late_plan`.
- [x] A plan or EOD submitted after its due time on a non-working day or a holiday is not late.
- [x] A lead in a project gets a `plan_reminder` like any member when they have not submitted a plan.
- [x] Removing the last entry of today's submitted plan puts it back to not submitted; with entries left it stays submitted, and a past day's plan stays submitted.
- [x] Deleting the only work item in today's submitted plan puts the plan back to not submitted.
- [x] A second EOD submit for the same day fails with `VALIDATION` "This EOD is already submitted" and changes nothing; a first submit after the next working day's plan-due fails as locked.
- [x] A locked day's entries can't be removed, reordered, noted or ticked, and an EOD for a never-submitted plan is refused; Yesterday's EOD is not offered for such a plan.
- [x] After the EOD is submitted, `/today` shows the project as "Day closed" with a link to the member's row on the board, which shows the submitted EOD; yesterday's section is shown only while that EOD is missing.
