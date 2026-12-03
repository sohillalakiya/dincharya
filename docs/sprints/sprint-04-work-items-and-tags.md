# Sprint 4: Work items and tags

**Goal:** project members create work items with a type, description and estimate, track them through their statuses, add notes, re-estimate, and label them with workspace tags. Days worked and the over-estimate flag work from day plans (created by factories until sprint 5).
**Depends on:** sprint 3.
**Design:** [work-items](../features/work-items/functionality.md), [work-items screens](../features/work-items/screens.md), [auth-permissions.md](../architecture/auth-permissions.md#permission-matrix).

## Coverage

| Criterion | Feature doc |
|---|---|
| Create without type, description or estimate gives `VALIDATION` | work-items #1 |
| 20 concurrent creates get 20 unique numbers with no gaps | work-items #2 |
| Delete rules: own vs others, lead any, `CONFLICT` with plan entries, cancel works, soft delete | work-items #3 |
| Another project's work item by URL gives `NOT_FOUND` | work-items #5 |
| New tag name creates the tag; a different-case name reuses it | work-items #6 |
| 11th tag gives `VALIDATION` | work-items #7 |
| Tag filter shows only items with that tag | work-items #8 |
| Tag shared across projects of a workspace, never across workspaces | work-items #9 |
| Only WS admin or Super Admin rename or delete tags; delete removes from every item | work-items #10 |
| Reopen with entries gives `in_progress`; un-cancel with no entries gives `open` | work-items #11 |
| Re-estimate below days worked gives `VALIDATION` | work-items #12 |
| Days worked count only submitted plans | work-items #13 |

Work-items #4 (overrun prompt at EOD) is in sprint 6.

## Review focus

- A tag name with surrounding spaces (`" frontend "`) must reuse `frontend`; a name with `/` or an emoji must give `VALIDATION`.
- An estimate typed as `1.25` or `0` must give `VALIDATION` on create and re-estimate.
- Assigning an item to someone who is not an active project member must give `VALIDATION`.
- Searching or filtering must never return deleted items.
- `work_item_assigned` must not be sent to the person who assigned the item to themselves (agent's call).

## Tasks

### Task 4.1: Validation and estimate rule

**Files:** `src/lib/validation/work-items.ts`, `src/lib/estimate.ts`, `tests/unit/work-item-validation.test.ts`, `tests/unit/estimate.test.ts`
**Produces:** `createWorkItemSchema`, `updateWorkItemSchema` (no estimate field; unknown keys stripped), `reEstimateSchema`, `estimateDays` (Zod number 0.5-60, multiple of 0.5), `isOverEstimate(daysWorked: number, estimateDays: number): boolean` (`daysWorked > Math.ceil(estimateDays)`)

- **Tests:**
  - `estimateDays` accepts 0.5, 1, 60; rejects 0, 0.25, 1.25, 60.5
  - create schema without `type`, without `description`, or without `estimateDays` fails
  - `updateWorkItemSchema.parse({ title: 'x', estimateDays: 3 })` has no `estimateDays`
  - `isOverEstimate(1, 0.5)` false; `(2, 0.5)` true; `(3, 2.5)` false; `(4, 2.5)` true; `(2, 2)` false; `(3, 2)` true
- **Commit:** `feat: add work item validation and over-estimate rule`

### Task 4.2: Create with numbering, and notifications

**Files:** `src/server/services/work-items.ts`, `src/server/notify.ts`, `src/lib/links.ts`, `src/server/actions/work-items.ts`, `tests/integration/work-item-create.test.ts`, `tests/helpers/factories.ts` (extend)
**Produces:**
- `createWorkItem(db, actor, input & { source: 'list' | 'today' }): Promise<ActionResult<{ id: string; number: number }>>`
- `notify(tx, { recipientIds: string[]; type: NotificationType; payload: object; link: string }): Promise<void>` (removes duplicate ids)
- `workItemLink(wsSlug, key, number): string` (`/w/web-team/p/WEB/work-items/12`)
- factories `makeWorkItem`, `makeDayPlan`, `makeEntry`

- The number comes from `UPDATE projects SET next_item_number = next_item_number + 1 WHERE id = $1 RETURNING next_item_number - 1` in the create transaction.
- `source: 'today'` assigns the item to the creator; `'list'` uses the form's assignee or none. `original_estimate_days` = `estimate_days`.
- Add `can` rows: `workItem.create` (project members, leads, WS admins, Super Admin).
- **Tests:**
  - 20 `createWorkItem` calls in `Promise.all` give numbers 1 to 20
  - `source: 'today'` sets the assignee to the creator and sends no `work_item_assigned`
  - `source: 'list'` with assignee Asha sends one `work_item_assigned` to Asha with link `/w/web-team/p/WEB/work-items/1`
  - a user outside the project gets `NOT_FOUND`
- **Commit:** `feat: create work items with per-project numbering`

### Task 4.3: Days worked

**Files:** `src/server/queries/work-items.ts`, `tests/integration/days-worked.test.ts`
**Produces:** `getDaysWorked(db, workItemIds: string[]): Promise<Map<string, number>>` (`COUNT(DISTINCT day_plans.date)` where `plan_submitted_at` is set)

- **Tests:** an item in submitted plans on 3 dates (two members on one date) has 3 days worked; an entry in a plan with no `plan_submitted_at` adds nothing; an item never planned has 0.
- **Commit:** `feat: calculate days worked from submitted plans`

### Task 4.4: List and detail pages

**Files:** `src/server/queries/work-items.ts` (extend), `src/app/(app)/w/[ws]/p/[key]/work-items/page.tsx`, `src/app/(app)/w/[ws]/p/[key]/work-items/[number]/page.tsx`, `src/components/work-items/*`, `tests/integration/work-item-queries.test.ts`
**Produces:** `listWorkItems(db, actor, projectId, filters: { types?; statuses?; assigneeId?; priorities?; tagIds?; overEstimateOnly? })`, `getWorkItemDetail(db, actor, wsSlug, key, number)` (with estimate panel, daily log, blockers, notes; throws `NOT_FOUND`)

- Default list hides deleted, done and cancelled items.
- **Tests:** a deleted item is never returned; `overEstimateOnly` returns only items past `ceil(estimate)`; a member of project A asking for item `WEB-1` of project B gets `NOT_FOUND`; the daily log lists one row per entry in submitted plans.
- **Commit:** `feat: add work item list and detail pages`

### Task 4.5: Status, assignee, cancel and un-cancel

**Files:** `src/server/services/work-items.ts` (extend), `tests/integration/work-item-status.test.ts`
**Produces:** `changeStatus(db, actor, { id, to: 'in_progress' | 'done' | 'reopen' })`, `changeAssignee(db, actor, { id, assigneeId: string | null })`, `cancelWorkItem`, `uncancelWorkItem` (db, actor, { id })

- `done` sets `completed_at`. `reopen` (from `done`) and un-cancel set `in_progress` if the item has any `plan_entries` row, otherwise `open`, and clear `completed_at`.
- Add `can` rows: `workItem.changeStatus`, `workItem.assign` (any project member), `workItem.edit` (reporter, leads, WS admins, Super Admin; covers cancel and un-cancel).
- **Tests:** done then reopen with an entry gives `in_progress` and `completed_at` null; cancel then un-cancel with no entries gives `open`; a member who is not the reporter cannot cancel (`NOT_FOUND`); assigning to a removed member gives `VALIDATION`; assigning sends `work_item_assigned` to the new assignee.
- **Commit:** `feat: add work item status changes, cancel and un-cancel`

### Task 4.6: Edit and delete

**Files:** `src/server/services/work-items.ts` (extend), `tests/integration/work-item-delete.test.ts`
**Produces:** `updateWorkItem(db, actor, { id, title?, description?, type?, priority? })`, `deleteWorkItem(db, actor, { id })`

- Delete only when no `plan_entries` row points to the item, else `CONFLICT` "This item has plan entries. Cancel it instead." Delete sets `deleted_at`.
- **Tests:** the four cases of work-items #3 (member own: ok; member other's: `NOT_FOUND`; lead any: ok; with entry: `CONFLICT`); after delete the row still exists with `deleted_at` set; `updateWorkItem` with `estimateDays` leaves the estimate unchanged.
- **Commit:** `feat: edit work items and delete items with no plan entries`

### Task 4.7: Notes and re-estimate

**Files:** `src/server/services/work-item-notes.ts`, `src/server/actions/work-items.ts` (extend), `tests/integration/work-item-notes.test.ts`
**Produces:** `addNote(db, actor, { workItemId, kind: 'comment' | 'progress', body })`, `deleteNote(db, actor, { noteId })`, `reEstimate(db, actor, { workItemId, newEstimateDays, reason })`

- `reEstimate` fails with `VALIDATION` when `newEstimateDays` < days worked. It saves a `re_estimate` note with old and new values and updates `estimate_days`; `original_estimate_days` stays.
- Every new note sends `work_item_noted` to the reporter and the assignee, minus the author.
- **Tests:** item with 3 days worked: re-estimate to 2.5 gives `VALIDATION`, to 3 works; the note has old 2 and new 3; deleting an overrun or re-estimate note gives `VALIDATION`; a member deleting someone else's comment gets `NOT_FOUND`, a lead can; the author gets no `work_item_noted`.
- **Commit:** `feat: add work item notes and re-estimate`

### Task 4.8: Tags

**Files:** `src/lib/tags.ts`, `src/server/services/tags.ts`, `src/server/actions/tags.ts`, `src/components/tag-input.tsx`, `src/app/(app)/w/[ws]/settings/tags/page.tsx`, `tests/unit/tags.test.ts`, `tests/integration/tags.test.ts`
**Produces:** `TAG_COLORS` (8 preset names, first is the default), `normalizeTagName(s): string` (trim, collapse spaces), `isValidTagName(s): boolean`, `setItemTags(db, actor, { workItemId, names: string[] })`, `renameTag`, `recolorTag`, `deleteTag` (db, actor, { tagId, ... }), `searchTags(db, actor, workspaceId, q)`

- Add `can` rows: `workItem.tag` (any project member), `tag.manage` (WS admin, Super Admin).
- **Tests:**
  - unit: `normalizeTagName('  client   x ')` is `client x`; `isValidTagName('a/b')` false; 31 characters false
  - `setItemTags(['Frontend'])` when `frontend` exists reuses it (1 tag row)
  - 11 names give `VALIDATION`
  - a tag made in WEB is returned by `searchTags` from project QA in Web Team, and not from Ops
  - a tag id from Ops sent to a Web Team item gives `NOT_FOUND`
  - rename to an existing name gives `CONFLICT`; a lead renaming gets `NOT_FOUND`
  - delete removes all its `work_item_tags` rows
  - `listWorkItems` with two tag ids returns items with either tag
- **Commit:** `feat: add workspace tags on work items`

### Task 4.9: Demo seed and end-to-end flow

**Files:** `scripts/seed-demo.ts` (extend), `tests/e2e/work-items.spec.ts`
- Seed 8 WEB items of mixed types and tags (`frontend`, `api`, `client-x`), including `WEB-3`, reported by and assigned to Asha, estimated 1 day, with submitted plans by Asha on the last 2 working days (so it is over estimate), and one `done` item.
- E2E: Asha creates a Bug with tags `frontend` and `Urgent`, filters the list by `frontend` and sees it, opens it, re-estimates with a reason, and sees the re-estimate note. Leo opens `WEB-3` and sees the "over estimate" badge.
- **Commit:** `test: e2e for work items and tags; demo work items`

## Test plan

| Level | Files | Command |
|---|---|---|
| Unit | `work-item-validation`, `estimate`, `tags`, new `authz` rows | `pnpm test:unit` |
| Integration | `work-item-create`, `days-worked`, `work-item-queries`, `work-item-status`, `work-item-delete`, `work-item-notes`, `tags` | `pnpm test:integration` |
| E2E | `work-items.spec.ts` | `pnpm test:e2e` |

## Manual test script

Setup: `pnpm db:seed:demo`, `pnpm dev`. Log in as `asha@demo.test`.

1. Open WEB > Work items and click **New work item** with no estimate. Expected: "Estimate is required".
2. Create a Bug "Login button misaligned", estimate 0.5, tags `Frontend` and `mobile`. Expected: it gets the next number, `Frontend` attaches as the existing `frontend` tag, `mobile` is a new tag.
3. Filter by tag `frontend`. Expected: only items with that tag.
4. Open your new item. Expected: original and current estimate 0.5, days worked 0, a **Delete** button.
5. Add a comment. Expected: it shows as "comment" at the top of the notes.
6. Re-estimate `WEB-3` to 1. Expected: "Cannot be below days worked (2)". Re-estimate to 2 with a reason. Expected: a re-estimate note showing 1 -> 2, and the over-estimate badge is gone.
7. Try to delete `WEB-3`. Expected: no Delete button (it has plan entries). Cancel it, then un-cancel it. Expected: status in progress.
8. Mark your new item done, then reopen it. Expected: status open (it was never planned).
9. Open `/w/ops/p/OPS/work-items` by URL. Expected: "Not found".
10. Log in as `wsadmin@demo.test`, open **Settings > Tags**, rename `mobile` to `frontend`. Expected: "already used". Delete `mobile`. Expected: the confirmation shows 1 item, and the tag disappears from it.

## Done when

- [x] All twelve criteria in the coverage table pass.
- [x] Definition of done in [README.md](README.md#definition-of-done-every-sprint) is met.
