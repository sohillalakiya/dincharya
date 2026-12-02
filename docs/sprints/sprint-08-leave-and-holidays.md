# Sprint 8: Leave and holidays

**Goal:** members record their own leave, leads and admins record or remove leave for others, and workspace admins keep a holiday list. The board and summary already read these rows (sprint 7); this sprint adds the screens and rules to manage them.
**Depends on:** sprint 7.
**Design:** [leave-and-holidays](../features/leave-and-holidays/functionality.md), [leave-and-holidays screens](../features/leave-and-holidays/screens.md).

## Coverage

| Criterion | Feature doc | Finished in |
|---|---|---|
| A lead removes leave they can record; a member removing another member's leave gets `NOT_FOUND` | leave-and-holidays #2 | this sprint |
| On a holiday or non-working day `runDueChecks` sends nothing; full-day leave members are never listed | leave-and-holidays #1 | sprint 9 |

## Review focus

- "Today" for self-removal: a user in workspaces with different timezones may remove leave dated on or after the earliest local date across their workspaces (agent's call).
- Leave added twice for one date gives `CONFLICT`; changing the part (full to am) is done by removing and adding again (agent's call: no edit).
- A lead recording leave for someone who is not in any of their projects gets `NOT_FOUND`.
- A holiday on a weekend is accepted and has no effect.
- Removing past leave changes the board and summary for that date, and sends nothing.

## Tasks

### Task 8.1: Leave service

**Files:** `src/lib/validation/leave.ts`, `src/server/services/leave.ts`, `src/server/actions/leave.ts`, `tests/integration/leave.test.ts`
**Produces:** `addLeave(db, actor, { userId, date, part: 'full' | 'am' | 'pm' })`, `removeLeave(db, actor, { leaveId, now })`, `listMyLeave(db, actor)`

- Add `can` rows: `leave.recordFor` and `leave.removeFor` (Super Admin anyone; WS admin members of their workspace; lead members of their projects; member only themselves).
- Self-removal only when `date` ≥ the earliest local date across the user's active workspaces. Leads and admins may remove any date.
- **Tests:**
  - Asha adds full-day leave for 2026-12-10; adding it again gives `CONFLICT`
  - Leo (lead of WEB) adds leave for Asha; Leo adding leave for a user only in Ops gives `NOT_FOUND`
  - Asha removing her leave for yesterday gives `NOT_FOUND`; Leo removing it works (leave-and-holidays #2)
  - Ravi removing Asha's leave gives `NOT_FOUND` (leave-and-holidays #2)
  - after Leo records full-day leave for Asha on a past date, `getBoardDay` shows her `on_leave_full` and `getBoardSummary` drops her expected days by 1
- **Commit:** `feat: record and remove leave with proxy rules`

### Task 8.2: Holidays service

**Files:** `src/server/services/holidays.ts`, `src/server/queries/holidays.ts`, `tests/integration/holidays.test.ts`
**Produces:** `addHoliday(db, actor, { workspaceId, date, name })`, `removeHoliday(db, actor, { holidayId })`, `getHolidaySet(db, workspaceId, from: string, to: string): Promise<Set<string>>`

- Add `can` row: `holiday.manage` (WS admin, Super Admin).
- **Tests:** a duplicate date gives `CONFLICT`; a lead adding a holiday gets `NOT_FOUND`; `getHolidaySet` returns only that workspace's dates in the range; with a holiday on Friday 2026-12-04, `previousWorkingDay` for Monday 2026-12-07 is Thursday 2026-12-03.
- **Commit:** `feat: manage workspace holidays`

### Task 8.3: Screens

**Files:** `src/app/(app)/leave/page.tsx`, `src/app/(app)/w/[ws]/settings/holidays/page.tsx`, `src/components/board/leave-actions.tsx`, `src/components/app-header.tsx` (enable "My leave")
- `/leave`: list (upcoming first), **Add leave** (date, part), **Remove** where allowed.
- Board member rows: **Record leave** and, on a leave day, **Remove leave**, for leads and admins.
- Settings > Holidays: list, **Add holiday**, **Remove**.
- **Commit:** `feat: add leave page, holidays tab and board leave actions`

### Task 8.4: Demo seed and end-to-end flow

**Files:** `scripts/seed-demo.ts` (extend), `tests/e2e/leave.spec.ts`
- Seed: Web Team holidays for the next national holidays the owner names (placeholder: one date next month), Asha's leave next week.
- E2E: Asha adds full-day leave for next Monday and sees it on `/leave`; Leo records leave for Ravi from the board for today and sees Ravi "on leave"; Leo removes it and Ravi's state goes back.
- **Commit:** `test: e2e for leave and holidays`

## Test plan

| Level | Files | Command |
|---|---|---|
| Unit | new `authz` rows | `pnpm test:unit` |
| Integration | `leave`, `holidays` | `pnpm test:integration` |
| E2E | `leave.spec.ts` | `pnpm test:e2e` |

## Manual test script

Setup: `pnpm db:seed:demo`, `pnpm dev`.

1. Log in as `asha@demo.test`, open **My leave** from the user menu. Expected: next week's leave listed.
2. Add full-day leave for a date next week. Expected: listed. Add it again. Expected: "Leave already recorded for this date".
3. Log in as `lead@demo.test`, open WEB > Board for today, click **Record leave** on Ravi, choose full day. Expected: Ravi shows "on leave", and the count of members on leave goes up.
4. Click **Remove leave** on Ravi. Expected: Ravi's normal state comes back.
5. Open the Summary tab before and after recording a past leave day for Ravi. Expected: Ravi's expected days drop by 1.
6. Log in as `wsadmin@demo.test`, open **Settings > Holidays**, add today as "Test holiday". Open the board for today. Expected: every member shows "not a working day". Remove the holiday.
7. Log in as `ravi@demo.test` and try to open the leave of another user by changing the id in a request (or use the board, which shows no leave buttons). Expected: no access.

## Done when

- [ ] leave-and-holidays #2 passes; #1 is listed in sprint 9.
- [ ] Definition of done in [README.md](README.md#definition-of-done-every-sprint) is met.
