# Dinacharya: open issues and bugs

As of 2026-12-07. Found by the docs refresh (branch `docs-refresh`), which checked every doc against the code. Statuses and wording updated on 2026-12-08 after the "final EOD", member-scoped work items and required-tags changes.

The list holds 8 likely bugs, 5 decisions that need an owner's call, 2 design inconsistencies and a few operations notes. None is fixed yet. Each item says where it lives in the code, what a user sees, and a suggested fix. Update the Status column as items are picked up.

Severity:
- **High:** wrong data, or a user stuck with no way out.
- **Medium:** misleading, or a real but rare dead end.
- **Low:** cosmetic, unlikely, or only matters later.

## Decisions needed

In these places the docs and the code disagree, and someone has to say which one is right. The docs were left unchanged, so whichever side wins, one of them needs an edit.

| # | Question | Docs say | Code does | Where | Status |
| --- | --- | --- | --- | --- | --- |
| D1 | How long can a Today note be? | Up to 500 characters | Allows 2000 characters, and has since the field was added (a4c947e) | `src/lib/validation/day-plans.ts:4`; `docs/architecture/data-model.md` (`plan_entries`); `docs/features/daily-plan-and-eod/functionality.md` Inputs table | Open |
| D2 | Does Today show a "late" tag on an EOD sent after EOD-due? | Yes | No. Today shows "EOD submitted" with its time (from 2026-12-08) and a "Day closed" line, but no late tag; only the board shows a late EOD | `src/components/today/today-sections.tsx` (`ProjectStatus`); `src/server/queries/today.ts:45-51` (no `lateEod`); `docs/features/daily-plan-and-eod/screens.md` EOD form section | Open |
| D3 | What do instant notifications carry? | Blocker raised: the member and the blocker text. Blocker resolved: who resolved it. Note added: the note kind and an excerpt | Only the item id, project key and number; the bell shows "Blocker raised on WEB-12 Title" and similar | `src/server/services/blockers.ts:51-57, 107-113`; `src/server/services/work-item-notes.ts:54-60`; `src/server/services/work-items.ts:118-124`; `src/lib/notifications.ts:171-178`; `docs/features/notifications/functionality.md:14-17` | Open |
| D4 | Does an overrun note send a "note added" notification? | Yes: overrun is listed with comment and progress notes | No. Overrun notes are written by EOD submit, which notifies nobody. Re-estimate notes do notify. Sprint 4 said "every new note" notifies | `src/server/services/eod.ts:144-155`; `src/server/services/work-item-notes.ts:20`; `docs/features/notifications/functionality.md` types table | Open |
| D5 | Is the new product principle worded right? | `PRODUCT.md` principle 3 now reads "Visibility fits the role" (was "Visibility goes both ways") | Matches the member-only board shipped in PR #17 | `PRODUCT.md:62` on `docs-refresh` | Open |

## Likely bugs

Code that contradicts a documented rule. Highest severity first.

| # | Bug | What happens | Where | Severity | Suggested fix | Status |
| --- | --- | --- | --- | --- | --- | --- |
| B1 | A deleted tag stays in the work items list filter | If the deleted tag was the only one picked, the list is empty ("No work items match these filters"). Its chip is gone, so only Clear filters gets out. The docs say the filter drops a deleted tag | `src/app/(app)/w/[ws]/p/[key]/work-items/page.tsx:43` (takes `tagIds` from the URL unchecked); `src/server/queries/work-items.ts:151-158` | Medium | Keep only `tagIds` that exist in the project's workspace before filtering | Open |
| B2 | Yesterday's EOD shows for a draft day | The Yesterday section appears for a never-submitted draft. The server also accepts an EOD for a plan that was never submitted. The no-work half is fixed: from 2026-12-08 the section shows only while the EOD is missing, and "no work" sets it | `src/server/queries/today.ts` (`loadYesterday`); `src/server/services/eod.ts` (`submitEod`) | Medium | Show the section only for a submitted plan, and make `submitEod` require `plan_submitted_at` | Partly fixed (2026-12-08) |
| B3 | Friday's EOD can't be reached from Today at the weekend | The Yesterday section hides once today's plan-due passes, even on a non-working day. A missing EOD for the previous day can still be sent until the next working day's plan-due, so Friday's is still allowed on Saturday afternoon or Sunday, but Today doesn't offer it | `src/server/queries/today.ts` (`getTodayView`, the `isPastDue(clock, "plan", …)` check); `src/server/time.ts:73-76` | Medium | Hide the section at the next working day's plan-due, the same rule `isLocked` uses | Open |
| B4 | A tick that fails for one workspace still reports success | The tick returns 200 when a workspace fails, so `curl -f` in the GitHub workflow passes and the run stays green. A broken workspace goes unnoticed | `src/server/scheduler/run-due-checks.ts:93-96`; `.github/workflows/tick.yml` | Medium | Return a non-2xx status (or fail the workflow) when any workspace reports `error`, keeping the other workspaces' results | Open |
| B5 | The Tags tab counts deleted work items | The usage count, and the delete confirmation's "used by N items", include soft-deleted work items. The docs say "the number of work items that use it" | `src/app/(app)/w/[ws]/settings/tags/page.tsx:24-30` (`count(work_item_tags.id)` with no `deleted_at` check) | Low | Join `work_items` and count only rows with `deleted_at IS NULL` | Open |
| B6 | Adding a workspace admin skips the organisation check | `createWsAdmin` links an existing account by email from any organisation and doesn't check that the workspace is in the actor's organisation. Its schema doesn't trim the email or cap the name and password length. `createUser` and `addExistingUser` do all of this | `src/server/services/users.ts:51-56`; `src/server/actions/users.ts:19-24` | Low (one organisation today) | Add the same organisation and workspace checks and schema limits as `createUser` | Open |
| B7 | A Summary name link can open a day with no plan | The link goes to the member's most recent day plan, counting unsubmitted drafts. The Day tab shows only submitted plans, so the row can show no plan | `src/server/board/summary.ts:126-131, 286-299` | Low | Count only plans with `plan_submitted_at` set when working out `lastPlanDate` | Open |
| B8 | The tick route has no `GET` handler | Vercel Cron sends `GET`, but the route only exports `POST`. This only matters if the app moves to Vercel Pro cron | `src/app/api/cron/tick/route.ts:13`; `docs/architecture/scheduler.md` (marked "not built") | Low | Add a `GET` handler with the same secret check when moving to Vercel cron | Open |

## Design inconsistencies

UI that doesn't follow `DESIGN.md`. `DESIGN.md` was left as written.

| # | Issue | Where | Suggested fix | Status |
| --- | --- | --- | --- | --- |
| U1 | `DESIGN.md` says every form error uses the same red margin rule. These print plain red `role="alert"` text without it. `work-items-list.tsx:52` and `work-item-detail.tsx:73` also define their own copies instead of using the shared `FormError` | `src/components/today/new-item-dialog.tsx:129, 222`; `src/components/today/item-picker.tsx:34`; `src/components/today/eod-form.tsx:142, 224`; `src/components/blockers/blocker-list.tsx:57`; `src/components/blockers/raise-blocker-dialog.tsx:84`; `src/components/board/leave-actions.tsx:41` | Replace each with `FormError` from `src/components/register/form-error.tsx` | Open |
| U2 | Toasts use `richColors`, which gives success and error toasts a pale green or red background. That breaks the rules that red is ink only and that the saffron washes are the only tinted backgrounds | `src/app/layout.tsx:42` | Drop `richColors` and style toasts with the app's tokens, or record the exception in `DESIGN.md` | Open |

## Operations and housekeeping

- **`.env.local` points at the pilot database.** Its `DATABASE_URL` is the Neon pooled host. Local `pnpm dev`, `pnpm tick` and `pnpm user:reset-password` act on live data, and `pnpm db:migrate` through the pooler can fail. Tests and `db:seed:demo` stay safe. `docs/operations.md` now says to keep `.env.local` local.
- **Stuck pilot plans.** Plans that were emptied after submitting, before PR #18, still show as "submitted" with no entries. They need a one-time fix: clear `plan_submitted_at` and `late_plan` on today's submitted, non-no-work plans with no EOD and no entries.
- **Sprint 10 open items are unverified:** the Production-only variable check, the red-run and first-scheduled-run tick checks, the pilot set-up and owner acceptance (`docs/sprints/sprint-10-pilot-deploy.md` Progress section). If they're done, the progress table needs an update.
- **Stale heading.** `docs/architecture/testing.md` still says "Build verification (future work)", though that work is done. `docs/sprints/sprint-10-pilot-deploy.md:13` links to its anchor, so rename both together.
- **Undocumented hard delete.** If planning fails right after "+ New work item" creates an item, `createAndPlanWorkItem` deletes the item outright (`src/server/services/day-plans.ts:224-226`). It's deliberate, but it's an exception to "items are only soft-deleted" that no doc records.
- **Error code nuance.** Adding an item that is already in today's plan returns `VALIDATION`, not `CONFLICT` (`src/server/services/day-plans.ts:182`). `docs/architecture/error-handling.md` now describes it as a rule error.
