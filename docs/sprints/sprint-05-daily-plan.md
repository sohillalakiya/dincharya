# Sprint 5: Daily plan

**Goal:** each member opens `/today`, picks work items for each of their projects (or creates one on the spot), and submits the morning plan. Late plans are flagged, yesterday's unfinished items are suggested, and "no work today" is available.
**Depends on:** sprint 4.
**Design:** [daily-plan-and-eod](../features/daily-plan-and-eod/functionality.md), [daily-plan-and-eod screens](../features/daily-plan-and-eod/screens.md).

## Coverage

| Criterion | Feature doc |
|---|---|
| A user in P1 and P2 sees both on `/today`; submitting creates two `day_plans` | daily-plan-and-eod #1 |
| An entry with no work item, or an item assigned to someone else, gives `VALIDATION` | daily-plan-and-eod #2 |
| Planning an unassigned `open` item assigns it and sets `in_progress` | daily-plan-and-eod #3 |
| Yesterday's `in_progress` items that are not done appear as suggestions | daily-plan-and-eod #4 |
| "No work on this project today" after plan-due does not set `late_plan` | daily-plan-and-eod #8 |

Also finishes the `/today` part of workspaces-and-projects #4: an un-archived project shows on `/today` again.

## Review focus

- A user in two workspaces with different timezones must get each group's own local date: at 2026-12-02T20:00Z, Asia/Kolkata is 2026-12-03 while Europe/London is still 2026-12-02.
- Submitting a plan with no entries must give `VALIDATION`, "Pick at least one work item, or mark no work today" (agent's call).
- Adding or removing entries after the EOD update is submitted must give `VALIDATION`, "The plan is closed".
- Adding the same item twice, including from two browser tabs at once, must give `VALIDATION`, not a 500 error.
- Done, cancelled and deleted items must never be offered by the picker or the suggestions.

## Tasks

### Task 5.1: Today view

**Files:** `src/server/queries/today.ts`, `src/app/(app)/today/page.tsx`, `src/components/today/*`, `tests/integration/today-view.test.ts`
**Consumes:** `localDate`, `isPastDue`, `previousWorkingDay` (sprint 1), `getDaysWorked`, `isOverEstimate` (sprint 4)
**Produces:** `getTodayView(db, actor, now): Promise<TodayView>` where `TodayView = Array<{ workspace: { id, name, slug, date: string, planDue: Date, eodDue: Date, isWorkingDay: boolean }; projects: Array<{ project; dayPlan: DayPlan | null; entries: EntryView[]; suggestions: WorkItemSummary[] }> }>`

- Includes only active project memberships and non-archived projects. Leads get their own sections like members.
- **Tests:** a user in WEB (Asia/Kolkata) and in a project of a Europe/London workspace at 2026-12-02T20:00Z gets dates 2026-12-03 and 2026-12-02; an archived project is left out and shows again after `unarchiveProject`; a removed membership is left out; a user with no projects gets an empty array.
- **Commit:** `feat: add today view grouped by workspace`

### Task 5.2: Plan entries

**Files:** `src/lib/validation/day-plans.ts`, `src/server/services/day-plans.ts`, `src/server/actions/day-plans.ts`, `tests/integration/plan-entries.test.ts`
**Produces:** `addEntry(db, actor, { projectId, workItemId, todayNote?, now })`, `removeEntry(db, actor, { entryId, now })`, `reorderEntries(db, actor, { dayPlanId, entryIds: string[] })`, `setTodayNote(db, actor, { entryId, todayNote })`, `setEntryDone(db, actor, { entryId, done: boolean })`

- `addEntry` creates the day plan for the workspace's local date if missing. It rejects with `VALIDATION`: an item in another project, assigned to someone else, `done`, `cancelled` or deleted, already in today's plan, or a closed plan (EOD submitted).
- An unassigned item is assigned to the planner. An `open` item becomes `in_progress`.
- Add `can` row: `dayPlan.own` (the plan's user only; others get `NOT_FOUND`).
- **Tests:** each rejection case above; unassigned `open` item becomes assigned and `in_progress`; two concurrent `addEntry` calls for the same item give one entry and one `VALIDATION`; `reorderEntries` sets `position` 0..n-1; another user calling `removeEntry` on my entry gets `NOT_FOUND`.
- **Commit:** `feat: add, remove and reorder plan entries`

### Task 5.3: Submit plan and "no work today"

**Files:** `src/server/services/day-plans.ts` (extend), `tests/integration/submit-plan.test.ts`
**Produces:** `submitPlan(db, actor, { projectId, now })`, `markNoWork(db, actor, { projectId, now })`, `undoNoWork(db, actor, { projectId, now })`

- `submitPlan` sets `plan_submitted_at = now` and `late_plan = isPastDue(ws, 'plan', now)`. An empty plan gives `VALIDATION`.
- `markNoWork` works only on a plan with no entries. It sets `no_work`, both submitted times, and leaves both late flags false. `undoNoWork` clears them the same day.
- **Tests** (Asia/Kolkata, plan-due 10:30):
  - submit at `2026-12-02T04:59Z` gives `late_plan` false; at `05:01Z` gives true
  - a user in P1 and P2 who submits both has 2 `day_plans` rows
  - `markNoWork` at `2026-12-02T06:00Z` (after plan-due) leaves `late_plan` false
  - `markNoWork` with an entry gives `VALIDATION`
  - entries in a submitted plan add a day worked; entries in an unsubmitted plan do not
- **Commit:** `feat: submit plan with late flag and no-work option`

### Task 5.4: Suggestions and picker

**Files:** `src/server/queries/today.ts` (extend), `src/server/queries/plannable.ts`, `src/components/today/item-picker.tsx`, `tests/integration/suggestions.test.ts`
**Produces:** `getSuggestions(db, actor, { projectId, date, ws, holidays })`, `searchPlannableItems(db, actor, { projectId, q, date })` (max 20)

- Suggestions: my items planned in my submitted plan on `previousWorkingDay(date)`, still `in_progress`, not already in today's plan.
- Search matches `WEB-12`, `12`, a title word (case-insensitive) or a tag name; only my or unassigned items with status `open` or `in_progress`, not deleted.
- **Tests:** on Monday 2026-12-07 the suggestions are Friday 2026-12-04's `in_progress` items; an item marked done since is not suggested; an item already in today's plan is not suggested; search `WEB-3` and `3` both find `WEB-3`; search never returns another member's item or a cancelled one.
- **Commit:** `feat: add next-morning suggestions and work item picker`

### Task 5.5: New work item from `/today`

**Files:** `src/server/services/day-plans.ts` (extend), `src/components/today/new-item-dialog.tsx`, `tests/integration/create-and-plan.test.ts`
**Consumes:** `createWorkItem` (sprint 4)
**Produces:** `createAndPlanWorkItem(db, actor, input & { projectId, now })` (one transaction: `createWorkItem` with `source: 'today'`, then `addEntry`)

- **Tests:** the new item is assigned to me, `in_progress`, and in today's plan; a validation error on the item creates nothing.
- **Commit:** `feat: create and plan a work item from today`

### Task 5.6: Demo seed and end-to-end flow

**Files:** `scripts/seed-demo.ts` (extend), `tests/e2e/daily-plan.spec.ts`
- Seed: Asha has a submitted plan on the previous working day with `WEB-3` and `WEB-5` still in progress (EOD submitted, so sprint 6's pending EOD section stays empty for her). Ravi has no plan today.
- E2E: Asha logs in, sees suggestions `WEB-3` and `WEB-5`, keeps `WEB-3`, drops `WEB-5`, picks `WEB-7` from search, creates "Fix footer links" through **+ New work item**, adds a note, submits. Expected: the section shows 3 entries. Ravi logs in and sees two groups, Web Team and Ops.
- **Commit:** `test: e2e for the morning plan; demo plans`

## Test plan

| Level | Files | Command |
|---|---|---|
| Unit | new `authz` rows | `pnpm test:unit` |
| Integration | `today-view`, `plan-entries`, `submit-plan`, `suggestions`, `create-and-plan` | `pnpm test:integration` |
| E2E | `daily-plan.spec.ts` | `pnpm test:e2e` |

## Manual test script

Setup: `pnpm db:seed:demo`, `pnpm dev`.

1. Log in as `asha@demo.test`. Expected: `/today` shows the Web Team group with WEB, and suggestions `WEB-3` and `WEB-5`.
2. Keep `WEB-3`, drop `WEB-5`. Search `7` and pick `WEB-7`. Expected: two entries.
3. Search for an item assigned to Leo. Expected: not found by the picker.
4. Click **+ New work item**, leave the estimate empty. Expected: "Estimate is required". Fill it in and save. Expected: the item is added as a third entry.
5. Click **Submit plan** with all entries. Expected: today's entries show, no "late" tag (if before 10:30).
6. Log in as `wsadmin@demo.test`, open **Settings > Schedule**, and set plan-due to 2 minutes ago. Log in as `ravi@demo.test`. Expected: two groups, Web Team and Ops.
7. As Ravi, pick an item in WEB and submit. Expected: a "late" tag.
8. As Ravi, tick **No work on this project today** for OPS. Expected: the section shows "no work" with no "late" tag.
9. Set plan-due back to 10:30.
10. As Wendy, archive WEB. As Asha, reload `/today`. Expected: WEB is gone. Un-archive it. Expected: WEB is back with today's plan.

## Done when

- [x] All five criteria in the coverage table pass.
- [x] Definition of done in [README.md](README.md#definition-of-done-every-sprint) is met.
