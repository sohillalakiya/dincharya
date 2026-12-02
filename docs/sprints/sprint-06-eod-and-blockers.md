# Sprint 6: EOD, day lock and blockers

**Goal:** members post an end-of-day update per project, mark work items complete, explain overruns, and fix yesterday's update until plan-due, after which the day locks. Anyone in the project can raise a blocker on a work item, and leads are told at once.
**Depends on:** sprint 5.
**Design:** [daily-plan-and-eod](../features/daily-plan-and-eod/functionality.md), [work-items overrun](../features/work-items/functionality.md#overrun), [blockers](../features/blockers/functionality.md).

## Coverage

| Criterion | Feature doc |
|---|---|
| An EOD with a Partial or Not-done entry and an empty note gives `VALIDATION` | daily-plan-and-eod #5 |
| "Work item complete" sets the item `done`, sets `item_completed`, and it can no longer be planned | daily-plan-and-eod #6 |
| After the next working day's plan-due, a `planned` entry reads as Not done ("no EOD"); the row is unchanged | daily-plan-and-eod #7 (board and summary parts checked again in sprint 7) |
| An over-estimate item's EOD entry needs a reason and a new estimate, or a reason when completed | work-items #4 |
| Raising a blocker notifies every lead of the project in the same request | blockers #1 |

## Review focus

- An EOD that leaves out one of the plan's entries must give `VALIDATION`, "Every entry needs a status".
- A new estimate equal to days worked must give `VALIDATION` (it must be greater).
- Editing a submitted EOD must not ask for the overrun again or create a second overrun note (agent's call: the overrun prompt applies only to the first submit of an entry).
- Turning "Work item complete" off on an edit reopens the item: `in_progress`, `completed_at` cleared, `item_completed` false (agent's call).
- A project whose only lead raises a blocker: the lead does not notify themselves (agent's call), so nobody is notified; the blocker still shows on the board.

## Tasks

### Task 6.1: Submit and edit EOD

**Files:** `src/lib/validation/eod.ts`, `src/server/services/eod.ts`, `src/server/actions/eod.ts`, `src/components/today/eod-form.tsx`, `tests/integration/eod.test.ts`
**Consumes:** `getDaysWorked`, `isOverEstimate` (sprint 4), `isPastDue`, `isLocked` (sprint 1)
**Produces:** `submitEod(db, actor, { dayPlanId, rows: Array<{ entryId; status: 'done' | 'partial' | 'not_done'; note?; itemComplete?: boolean; overrunReason?; newEstimateDays? }>, now })`

- Rules from [daily-plan-and-eod EOD](../features/daily-plan-and-eod/functionality.md#eod). A note is 1-1 000 characters and required for `partial` and `not_done`.
- First submit sets `eod_submitted_at` and `late_eod = isPastDue(ws, 'eod', now, plan.date)`. Later submits are edits: they keep `eod_submitted_at` and `late_eod`.
- `itemComplete` sets the work item `done` and `completed_at`, and `item_completed` on the entry.
- Overrun on the first submit of an over-estimate item: requires `overrunReason`; requires `newEstimateDays` > days worked unless `itemComplete`. Writes an `overrun` note (old estimate, new estimate or null) and updates `estimate_days`.
- A locked day (`isLocked`) gives `VALIDATION`, "This day is locked".
- **Tests:**
  - partial with an empty note gives `VALIDATION` with `fieldErrors` on that row
  - a missing row gives `VALIDATION`
  - `itemComplete` sets the item `done`, `completed_at`, and `item_completed`; `searchPlannableItems` no longer returns it
  - item with estimate 1 and 2 days worked: no reason gives `VALIDATION`; reason with new estimate 2 gives `VALIDATION`; reason with 3 works, writes an overrun note 1 -> 3, `original_estimate_days` stays 1
  - same item with `itemComplete` and a reason, no new estimate: works, note has new estimate null
  - submit at `2026-12-02T13:31Z` (19:01 IST) sets `late_eod`; an edit at `2026-12-03T04:00Z` keeps the first values and creates no second overrun note
  - an edit at `2026-12-03T05:01Z` (after Thursday's plan-due) gives `VALIDATION` "This day is locked"
- **Commit:** `feat: submit and edit EOD with item completion and overrun`

### Task 6.2: Day lock on read

**Files:** `src/lib/day-lock.ts`, `src/server/queries/work-items.ts` (daily log), `src/server/queries/today.ts` (extend), `tests/unit/day-lock.test.ts`, `tests/integration/day-lock.test.ts`
**Produces:** `effectiveEntryStatus(status, locked: boolean): EntryStatus` and `effectiveEodNote(status, eodNote, locked): string | null` ("no EOD" for a locked `planned` entry)

- Every read of entries (today view, work item daily log, later the board and summary) goes through these two functions.
- **Tests:**
  - unit: `('planned', true)` gives `not_done`; `('planned', false)` gives `planned`; `('partial', true)` gives `partial`
  - integration: a plan on Friday 2026-12-04 with a `planned` entry; read at Monday `2026-12-07T05:01Z` shows `not_done` and "no EOD"; the database row still says `planned`; days worked still count that Friday
- **Commit:** `feat: apply the day lock when entries are read`

### Task 6.3: Yesterday section

**Files:** `src/server/queries/today.ts` (extend), `src/components/today/yesterday-eod.tsx`, `tests/integration/yesterday.test.ts`
**Produces:** `TodayView` projects gain `yesterday: { date: string; dayPlan; entries; eodPending: boolean } | null`, shown only while `!isPastDue(ws, 'plan', now)`

- **Tests:** at Monday 09:00 IST, Friday's plan without EOD shows with `eodPending` true; with EOD submitted it shows with `eodPending` false (editable); at Monday 10:31 IST `yesterday` is null; on a Monday after a Friday holiday, `yesterday` is Thursday.
- **Commit:** `feat: show yesterday's EOD until plan-due`

### Task 6.4: Blockers

**Files:** `src/lib/validation/blockers.ts`, `src/server/services/blockers.ts`, `src/server/notify.ts` (extend), `src/server/actions/blockers.ts`, `src/components/blockers/*`, `tests/integration/blockers.test.ts`
**Produces:** `leadRecipients(tx, projectId): Promise<string[]>` (active leads; if none, the workspace's active admins), `raiseBlocker(db, actor, { workItemId, description, now })`, `resolveBlocker(db, actor, { blockerId, now })`

- `raised_on = localDate(ws, now)`. `blocker_raised` goes to `leadRecipients` minus the raiser, in the same transaction. `blocker_resolved` goes to the raiser unless they resolved it.
- Add `can` rows: `blocker.raise` (project members), `blocker.resolve` (raiser, leads, WS admins, Super Admin).
- UI: **Raise blocker** on `/today` entries and the work item page; "blocked" badge; **Resolve** where allowed.
- **Tests:**
  - project with leads Leo and Mia: Asha raises; 2 `blocker_raised` rows, one each, with link to the work item
  - project with no lead: the WS admins get it
  - raised at `2026-12-02T20:00Z` in Asia/Kolkata has `raised_on` `2026-12-03`
  - Ravi (member, not the raiser) resolving gives `NOT_FOUND`; Leo resolves, Asha gets `blocker_resolved`
  - a description of 1 001 characters gives `VALIDATION`
- **Commit:** `feat: raise and resolve blockers with instant lead alerts`

### Task 6.5: Demo seed and end-to-end flow

**Files:** `scripts/seed-demo.ts` (extend), `tests/e2e/eod.spec.ts`
- Seed: Nina has a submitted plan on the previous working day with `WEB-8` and no EOD (for the yesterday section). One open blocker on `WEB-5` raised by Asha.
- E2E: Asha plans `WEB-3` (over estimate) and one other item, submits the plan, opens the EOD form, marks one Partial with no note (error shown), adds the note, gives an overrun reason and new estimate 4 for `WEB-3`, submits. Expected: "EOD submitted" and the `WEB-3` page shows the overrun note. Then Asha raises a blocker on `WEB-3`; Leo's notifications table has a `blocker_raised` row (checked through the database in the test, since the bell comes in sprint 9).
- **Commit:** `test: e2e for EOD, overrun and blockers`

## Test plan

| Level | Files | Command |
|---|---|---|
| Unit | `day-lock`, new `authz` rows | `pnpm test:unit` |
| Integration | `eod`, `day-lock`, `yesterday`, `blockers` | `pnpm test:integration` |
| E2E | `eod.spec.ts` | `pnpm test:e2e` |

## Manual test script

Setup: `pnpm db:seed:demo`, `pnpm dev`. Steps 8 and 9 need Web Team's plan-due to be later than now: if it is already past 10:30, log in as Wendy and set plan-due to 23:00 in **Settings > Schedule** first.

1. Log in as `asha@demo.test`. Plan `WEB-3` and `WEB-7`, submit.
2. Open the EOD form. Set `WEB-7` to Partial with no note and submit. Expected: "A note is required" on that row.
3. Add the note. For `WEB-3`, expected: an overrun prompt. Enter new estimate 2. Expected: "Must be more than days worked (3)". Enter 4 with a reason and submit. Expected: "EOD submitted".
4. Open `WEB-3`. Expected: an overrun note 1 -> 4 with your reason; the original estimate is still 1.
5. Edit the EOD: tick **Work item complete** on `WEB-7`. Expected: `WEB-7` becomes done and is no longer in the picker.
6. On an entry, click **Raise blocker**, enter "Waiting for API keys". Expected: a "blocked" badge.
7. Run `pnpm drizzle-kit studio` and open the `notifications` table. Expected: a `blocker_raised` row for Leo.
8. Log in as `new@demo.test` (change the password). Expected: a "Yesterday's EOD" section with a pending tag.
9. As Wendy, set Web Team's plan-due to 2 minutes ago. As Nina, reload. Expected: the yesterday section is gone. Open `WEB-8`. Expected: its daily log shows yesterday as Not done ("no EOD"). Set plan-due back to 10:30.
10. As Leo, open `WEB-3` and resolve the blocker. Expected: the badge is gone, and Asha has a `blocker_resolved` row.

## Done when

- [ ] All five criteria in the coverage table pass.
- [ ] Definition of done in [README.md](README.md#definition-of-done-every-sprint) is met.
