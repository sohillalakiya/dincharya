# Sprint 7: Project board and 30-day summary

**Goal:** leads and workspace admins open a project's board for any date and any member and see who did what, with plan and EOD states, over-estimate items and open blockers. The Summary tab shows each member's last 30 days.
**Depends on:** sprint 6.
**Design:** [project-board](../features/project-board/functionality.md), [project-board screens](../features/project-board/screens.md).

## Coverage

| Criterion | Feature doc |
|---|---|
| Another project's board by URL gives `NOT_FOUND` | project-board #1 |
| Expected days exclude non-working days, holidays, full-day leave and days outside membership; on-time % = on-time / expected | project-board #2 |
| A member sees only their own summary row; a lead and a WS admin see every row; another project's summary gives `NOT_FOUND` | project-board #3 |
| Work items completed counts items assigned to the member with `completed_at` in range; reopen clears it | project-board #4 |
| A lead opens a past `date` and one `member` and sees exactly that member's entries | project-board #5 |
| After EOD-due, "missing EOD" and "no plan" are never both shown for one member | project-board #6 |
| A removed member does not appear after removal, unless they have a plan that day | project-board #7 |

Also finishes the board parts of users-and-auth #7, workspaces-and-projects #3 and daily-plan-and-eod #7.

## Review focus

- A `date` parameter that is not a valid `YYYY-MM-DD` (or is in the future) must fall back to today, not crash (agent's call: future dates are allowed and show "not yet due").
- A `member` parameter for someone not shown on that date gives an empty list, not an error.
- Leave and holidays exist only as seeded rows until sprint 8; the board must already read them.
- A member in the project for only part of the 30 days must not be counted as missing before they joined.
- Today, before EOD-due, must not count as an expected day.

## Tasks

### Task 7.1: Member states

**Files:** `src/server/board/states.ts`, `tests/unit/board-states.test.ts`
**Produces:**
- `planState({ plan, leavePart, isWorkingDay, pastPlanDue }): 'submitted' | 'late' | 'no_plan' | 'no_work' | 'on_leave_full' | 'on_leave_half' | 'not_yet_due' | 'not_working_day'`
- `eodState({ plan, pastEodDue }): 'submitted' | 'late' | 'missing_eod' | 'not_yet_due' | null` (null when there is no submitted plan, or the plan is "no work")

- Before plan-due with no plan, the plan state is `not_yet_due` (agent's call, matching the EOD state).
- **Tests:** a truth table covering every value, including: full-day leave wins over "no plan"; half-day leave with no plan after plan-due is `no_plan` (with a half-day mark in the UI); a submitted plan with no EOD after EOD-due is `missing_eod`; no plan after EOD-due gives `eodState` null.
- **Commit:** `feat: add board plan and EOD state rules`

### Task 7.2: Board day query

**Files:** `src/server/board/day.ts`, `src/lib/links.ts` (extend), `tests/integration/board-day.test.ts`
**Consumes:** `isMemberOn` (sprint 3), `effectiveEntryStatus`, `effectiveEodNote` (sprint 6), `getDaysWorked` (sprint 4)
**Produces:** `getBoardDay(db, actor, { wsSlug, key, date, memberId?, tagIds?, now }): Promise<BoardDay>` with `counts`, `members[]` (state, entries, open blockers on items assigned to them), `overEstimate[]`, `openBlockers[]`; `boardLink(wsSlug, key, date, memberId?): string`

- Members shown: members on that date (`isMemberOn`) plus anyone with a day plan on that date. Leads are listed like members.
- **Tests:**
  - a lead asks for a past date with `memberId` Asha: only Asha's row, with today's note, status, EOD note and `item_completed` for each entry (project-board #5)
  - after EOD-due: Asha (plan, no EOD) is `missing_eod`; Ravi (no plan) is `no_plan` with `eodState` null (project-board #6)
  - Mira removed on 2026-11-20: not shown on 2026-11-23; shown on 2026-11-19; shown on 2026-11-23 if she has a plan that day (project-board #7)
  - a `planned` entry on a locked date shows `not_done`, "no EOD"
  - a member of project B asking for project A's board gets `NOT_FOUND` (project-board #1)
  - `boardLink('web-team', 'WEB', '2026-12-02', 'u1')` is `/w/web-team/p/WEB/board?date=2026-12-02&member=u1`
- **Commit:** `feat: add board day query with member and date filters`

### Task 7.3: Day tab UI

**Files:** `src/app/(app)/w/[ws]/p/[key]/board/page.tsx`, `src/components/board/*`
- Date picker (`?date=`), member filter (`&member=`), tag filter; summary counts; member rows; over-estimate panel; open blockers panel with **Resolve** for leads and admins (sprint 6 action).
- Invalid `date` falls back to today.
- **Check:** covered by the e2e test in Task 7.6.
- **Commit:** `feat: add project board Day tab`

### Task 7.4: Summary calculation

**Files:** `src/server/board/summary.ts`, `tests/unit/summary.test.ts`, `tests/integration/board-summary.test.ts`
**Produces:** `computeMemberSummary(input: SummaryInput): SummaryRow` (pure), `getBoardSummary(db, actor, { wsSlug, key, now }): Promise<SummaryRow[]>` (members see only their own row)

- Metric definitions from [project-board functionality](../features/project-board/functionality.md#metrics-per-member-this-project-only). Entries left `planned` on a locked day count as not done. On-time % is rounded to a whole number; 0 expected days shows "-".
- **Unit test values** (Asia/Kolkata, Mon-Fri, now Wednesday 2026-12-02):
  - range 2026-11-03 to 2026-12-02 has 22 working days
  - joined Monday 2026-11-09 (removes 4 days: 3, 4, 5 and 6 November), holiday 2026-11-27 (1), full-day leave 2026-11-18 (1), half-day leave 2026-11-19 (0): expected days 16 when `now` is after EOD-due (13:31Z), and 15 when `now` is before it (12:00Z)
  - 12 on-time plans out of 16 expected: 75%
  - a plan with `no_work` counts as on time
  - a submitted plan with no EOD counts as a missing EOD; a missing plan does not
- **Integration tests:** Asha (member) gets 1 row, hers; Leo (lead) and Wendy (WS admin) get every row; an item completed in range and then reopened is not counted; another project's summary gives `NOT_FOUND`.
- **Commit:** `feat: calculate the 30-day member summary`

### Task 7.5: Summary tab UI

**Files:** `src/app/(app)/w/[ws]/p/[key]/board/summary.tsx`, `src/components/board/summary-table.tsx`
- Sortable columns. The header notes "Today is counted after 19:00" before EOD-due. A member's name links to the Day tab at their most recent date with a day plan in the range.
- **Commit:** `feat: add project board Summary tab`

### Task 7.6: Demo seed and end-to-end flow

**Files:** `scripts/seed-demo.ts` (extend), `tests/e2e/board.spec.ts`
- Seed 30 days of history for WEB: plans for Leo, Asha and Ravi on most working days, a few late plans, some missing EODs, one holiday, two leave days for Ravi, and Nina joining 10 days ago.
- E2E: Leo opens the board, picks the previous working day and member Asha. Expected: only Asha's row, with her entries and notes. Leo opens the Summary tab and sorts by on-time %. Asha opens the Summary tab and sees one row.
- **Commit:** `test: e2e for project board and summary; 30-day demo history`

## Test plan

| Level | Files | Command |
|---|---|---|
| Unit | `board-states`, `summary`, new `authz` rows | `pnpm test:unit` |
| Integration | `board-day`, `board-summary` | `pnpm test:integration` |
| E2E | `board.spec.ts` | `pnpm test:e2e` |

## Manual test script

Setup: drop and recreate the local dev database (`pnpm db:migrate` to rebuild it), then `pnpm db:seed:demo`, `pnpm dev`. Log in as `lead@demo.test`. Run the seed on the same day you run this script — the 30-day board/summary history is relative to the seed date, and re-running `pnpm db:seed:demo` against a database that already has WEB project data is a no-op (it won't refresh stale history from an earlier day or an earlier sprint's seed).

1. Open WEB > Board. Expected: today's date, a row for each member, counts at the top.
2. Pick the previous working day. Expected: the URL has `?date=`, and each member's entries for that day with notes and statuses.
3. Pick member Asha. Expected: the URL has `&member=`, and only Asha's row.
4. Copy the URL, log in as `wsadmin@demo.test` and open it. Expected: the same view.
5. Pick the demo holiday date. Expected: every member shows "not a working day" and no missing states.
6. Pick a date when Ravi was on leave. Expected: Ravi shows "on leave".
7. Pick a date 15 days ago. Expected: Nina is not listed (she joined 10 days ago).
8. Open the Summary tab. Expected: a row per member; Nina's expected days are about 8, not 21.
9. Sort by on-time %. Expected: lowest first or last as chosen.
10. Click Asha's name. Expected: Day tab filtered to Asha at her latest plan date.
11. Log in as `asha@demo.test` and open the Summary tab. Expected: one row, hers.
12. Open `/w/ops/p/OPS/board` as Asha. Expected: "Not found".

## Done when

- [ ] All seven criteria in the coverage table pass.
- [ ] Definition of done in [README.md](README.md#definition-of-done-every-sprint) is met.
