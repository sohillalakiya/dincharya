# Work items: functionality

Screens: [screens.md](screens.md). Tables: `work_items`, `work_item_notes` in [data-model.md](../../architecture/data-model.md).

## Work items first

Every activity in a daily plan must be a work item. The work item is created first, with a type, a description and an estimate, and only then can it be planned. See [daily-plan-and-eod](../daily-plan-and-eod/functionality.md).

Routine work that never finishes (meetings, code reviews, helping teammates) is not tracked in the plan.

## Work items

- Work items belong to one project. The list is flat: no parent or child items in the MVP.
- **Types (fixed):** Task, Bug, Feature, Improvement, Research, Support.
- **Numbering:** each project counts up on its own (`WEB-1`, `WEB-2`). The number comes from `projects.next_item_number`, updated with `UPDATE ... RETURNING` inside the create transaction, so concurrent creates get unique numbers with no gaps.
- **Statuses:**
  - `open`: not started. The item has no plan entries.
  - `in_progress`: set automatically the first time the item is planned. A project member can also set it by hand (Start).
  - `done`: set when an EOD entry's status is Done (Partial and Not done leave the item open), or by a status change (Mark done). Setting `done` records `completed_at`.
  - `cancelled`: will not be done. Any status can be cancelled, `done` included. A cancelled item can't be started or marked done: un-cancel it first (`VALIDATION` "Un-cancel the item first"; enforced on the server from 2026-12-09, `ISSUES.md` B10).

  Done, cancelled and deleted items cannot be planned.
- **Reopen and un-cancel:** only a `done` item can be reopened, and only a `cancelled` item un-cancelled (`VALIDATION` otherwise). Either sets `in_progress` if the item has any plan entries, otherwise `open`, and clears `completed_at`. An item with plan entries never goes back to `open` (agent's call).
- **Assignee on create** (user's call, 2026-12-10): both create forms have an Assignee field that starts with the creator (on the Work items screen, only when the creator is a member of the project; otherwise Unassigned). The creator may pick any active member of the project. The Work items screen also offers Unassigned; the `/today` pop-up does not. The assignee must be an active member of the project (`VALIDATION` otherwise).
- **Assigned to someone else:** the item is shared with the project at once (it can't be private, since the assignee has to see it), the assignee gets `work_item_assigned`, and their Today offers it under **Assigned to you** until they answer. The creator follows it under **Assigned by you** on their own Today. See [daily-plan-and-eod](../daily-plan-and-eod/screens.md).
- **The offer:** `work_items.assigned_by` records who last set the assignee, and `assignee_ack_at` when the assignee answered. **Add to plan** (planning it any way) or **Not now** answers it; Not now hides it from Assigned to you for good, and it stays in Your open items (user's call, 2026-12-10). Changing the assignee clears the answer, so the new assignee is offered it too. Taking an item yourself is never offered, and items assigned before 2026-12-10 have no `assigned_by`, so they are never offered either. The offer shows whatever the day, leave or a non-working day included.
- Planning an unassigned item assigns it to the member who plans it. See [daily-plan-and-eod](../daily-plan-and-eod/functionality.md).

## List filters by date, and pages (user's call, 2026-12-08)

- **Created from / to** filter by the day an item was created, in the workspace's timezone, both ends included. Either end may be left empty; a From after To is read the other way round; a malformed date is ignored.
- The list shows 10, 25 or 50 items a page (`?size=`, 10 when missing or anything else). The tally still counts every match.
- **Assignee filter** (user's call, 2026-12-08): a member's id, `mine` (the viewer's own items plus unassigned ones; what Today's **All work items** link opens) or `none` (unassigned only). The query returns all matches and the page slices them, because the tag and over-estimate filters run after the query (fine at pilot size).

## Who sees which items (user's call, 2026-12-10)

- Everyone in a project sees every work item in it: its members and leads, the workspace's admins and the Super Admin. This replaces the 2026-12-08 rule, under which a plain member saw only items assigned to them, reported by them or unassigned. Items in a project the viewer doesn't belong to give `NOT_FOUND`.
- The one exception is below: an item made from Today stays private to its creator until it is in a submitted plan.
- Seeing an item is not the same as changing it. On an item someone else reported and is assigned to, a plain member may only **add a comment or progress note** and **raise a blocker**. Changing its status (Start, Mark done, Reopen), assignee or tags is for its reporter, its assignee, the project's leads, workspace admins and the Super Admin, and for any project member while it is unassigned (so anyone can take it). Edit, cancel, delete and re-estimate keep their own rules below. The item page and the list hide the controls a viewer may not use.
- Today's search and planning still offer only the viewer's own and unassigned items: a member can't plan a teammate's item.
- The board is unchanged: a member's view shows only their own row, their own over-estimate items and blockers on their own items. See [project-board](../project-board/functionality.md).
- The rule sits in `visibleWorkItem` (`src/server/work-item-visibility.ts`); the board's member view adds `ownWorkItem`. The action rules are in `can()` (`src/server/authz.ts`, `actsOnWorkItem`).

## Private until submitted (user's call, 2026-12-07)

- An item created from the `/today` pop-up is private to its creator until it is first in a submitted plan. That includes one made with **Create only** (user's call, 2026-12-08), which stays private until the member adds it to a plan from **Your open items** or the search and the plan is submitted. Until then nobody else sees it: not other members, the project's leads, WS admins or the Super Admin. It is left out of their Work items list, search, board and digests, and opening or acting on it by URL gives `NOT_FOUND`.
- The creator sees it everywhere, with a **Not submitted** tag on the list and on its page.
- It becomes visible to the project, for good, when:
  - the plan it is in is submitted;
  - it is added to a plan that is already submitted ("Add & submit");
  - a blocker is raised on it, because the leads are notified;
  - it is assigned to someone else, including when it is created for someone else from the pop-up (user's call, 2026-12-10).
- Removing it from the plan afterwards does not hide it again.
- Items created on the Work items screen are visible at once.
- The 30-day summary and the lead digests count shared items only.
- `work_items.shared_at` records when it became visible (`null` = private). The rule is `visibleWorkItem` in `src/server/work-item-visibility.ts`.

## Tags

- Tags are free-form labels (for example `frontend` or `client-x`) used to group and filter work items.
- **Scope:** a tag belongs to a workspace and is shared by every project in it. Tags from another workspace are never offered.
- **Creating:** typing a new name on a work item creates the tag and attaches it. There is no separate create step. Tags given when an item is created are saved in the same step as the item, from the Work items page and from Today.
- **Required on create** (user's call, 2026-12-08): creating a work item from the Work items page or the `/today` pop-up needs at least one tag; otherwise `VALIDATION` "Add at least one tag". Editing an item later may still remove all its tags.
- **No duplicates:** names are compared without letter case. Typing `Frontend` when `frontend` exists reuses the existing tag.
- **Limits:** a name is 1-30 characters, trimmed, with runs of spaces collapsed to one, using letters, digits, spaces, `-` and `_`. A work item has at most 10 tags (agent's calls).
- **Colour:** each tag has one of 8 preset colours (slate, red, orange, amber, green, teal, blue, purple). A new tag gets the preset its workspace uses least, the earliest on a tie, so new tags don't all start the same grey (user's call, 2026-12-08). An admin can change it. Tags created before this keep their colour.
- **Managing:** WS admins and the Super Admin can rename, recolour and delete tags in the settings Tags tab. Renaming to a name that is already used gives `CONFLICT`. Deleting a tag removes it from every work item.
- **Unused tags** stay until an admin deletes them (agent's call).
- **Filter:** picking several tags shows items that have any of them (agent's call).
- Tag changes send no notifications.

## Estimate and days worked

- The estimate is in working days, from 0.5 to 60, in 0.5 steps. It is required at creation.
- After creation, the estimate changes only through **Re-estimate** or the EOD overrun prompt. The edit form does not show it (agent's call).
- `original_estimate_days` is set at creation and never changes. `estimate_days` is the current estimate.
- **Days worked:** the number of distinct dates on which the item appeared in anyone's submitted daily plan. It is calculated from `plan_entries`, not typed in. There is no time tracking.
- **Over estimate:** when days worked is greater than the current estimate rounded up to a whole day. Days worked count whole days, so an item estimated at 0.5 days is flagged on its second planned day (agent's call).

## Overrun

- An over-estimate item shows an "over estimate" badge on the list, the detail page, `/today` and the board.
- The next EOD entry on that item requires:
  - an **overrun reason**, and
  - a **new estimate** greater than days worked, unless the entry's status is Done, which closes the item. In that case only the reason is required, and a new estimate sent anyway is ignored.
- The reason is saved as an `overrun` note with the old estimate and the new one. When the status was Done, the note has no new estimate. The original estimate is kept.
- The flag clears when the new estimate covers days worked, and comes back if work runs past it again.
- Leads see over-estimate items in the EOD digest and on the board. See [notifications](../notifications/functionality.md).

## Re-estimate

- The assignee, the reporter, project leads, workspace admins and the Super Admin can change the estimate at any time.
- The new estimate cannot be below days worked (agent's call).
- A re-estimate needs a reason and is saved as a `re_estimate` note with the old and new estimate.

## Notes

- **Kinds:**
  - `comment`: added by hand.
  - `progress`: added by hand.
  - `overrun`: added by the EOD overrun prompt.
  - `re_estimate`: added by the re-estimate action.
- Any project member can add comment and progress notes.
- Only comment and progress notes can be deleted, by their author, project leads, workspace admins or the Super Admin. Overrun and re-estimate notes are permanent history (agent's call).

## Who can do what

| Action | Who |
|---|---|
| Create work item, add comment or progress note | any project member, plus leads, WS admins and Super Admin |
| Change status (in progress, done, reopen) or assignee, including self-assign | any project member, WS admins, Super Admin |
| Edit title, description, type, priority; cancel or un-cancel | the reporter, project leads, WS admins, Super Admin |
| Re-estimate | the assignee, the reporter, project leads, WS admins, Super Admin |
| Delete, planned or not | the reporter, project leads, WS admins, Super Admin (being the assignee is not enough) |
| Add or remove tags on an item (creating new tags by name) | any project member, WS admins, Super Admin |
| Rename, recolour or delete workspace tags | WS admins, Super Admin |

Full matrix: [auth-permissions.md](../../architecture/auth-permissions.md).

## Delete and cancel

- Any item can be deleted, including one that has been planned (user's call, 2026-12-07). Deleting sets `deleted_at`: the item leaves the list but stays in the database. It cannot be undone.
- In the same step, its entries leave every day plan whose EOD update isn't submitted yet, whoever's plan it is.
- If that leaves today's submitted plan with no entries, the plan goes back to "not submitted" (submitting needs at least one entry). Past days' plans are left as they are.
- Entries in plans with a submitted EOD update stay in the database as history, but the board, the summary, Today and the lead digests skip a deleted item, and its page gives `NOT_FOUND`.
- Delete always asks for confirmation first. It is offered on the item page, in the row menu on the work items list, and in the menu on each Today entry until that day's EOD update is submitted. See [screens.md](screens.md).
- To keep an item's history visible, cancel it instead of deleting it.
- A cancelled item can be un-cancelled. See [Reopen and un-cancel](#work-items).

## Notifications

- `work_item_assigned` goes to the new assignee, when an item is created with an assignee or the assignee changes. Assigning an item to yourself sends nothing, so an item created on `/today` for yourself sends nothing; one created there for someone else notifies them.
- `work_item_noted` goes to the reporter and the assignee, not the note author, when a comment or progress note is added or the item is re-estimated.

See [notifications](../notifications/functionality.md).

## Inputs

| Input | Type | Required | Constraints | Default |
|---|---|---|---|---|
| item.type | enum | yes | task, bug, feature, improvement, research, support | none |
| item.title | string | yes | 1-200 chars, trimmed | none |
| item.description | string | yes | 1-10 000 chars, trimmed | none |
| item.estimate_days | number | yes, at creation only | 0.5-60, step 0.5 | none |
| item.priority | enum | yes | high, medium, low | medium |
| item.assignee_id | uuid | no | an active member of the project | creator (from `/today`) or null |
| re_estimate.new_estimate_days | number | yes | 0.5-60, step 0.5, not below days worked | none |
| re_estimate.reason | string | yes | 1-1 000 chars, trimmed | none |
| note.kind | enum | yes | comment, progress | comment (in the form) |
| note.body | string | yes | 1-5 000 chars, trimmed | none |
| item.tags | string[] | yes, at creation (from 2026-12-08) | at least 1; at most 10 once case-insensitive duplicates are merged; each 1-30 chars, letters, digits, spaces, `-`, `_` | none |
| tag.color | enum | yes | one of 8 preset colours | default colour |

## Edge cases

| Case | Expected behaviour |
|---|---|
| Two people create items at the same moment | Each gets its own number; no gaps or duplicates |
| Item over estimate and marked Done in the same EOD | Reason required; no new estimate (one sent is ignored) |
| Item cancelled while planned today | The plan entry stays; EOD for it is still allowed (agent's call). An EOD status of Done sets the item to `done` (user's call, 2026-12-10) |
| Item already done while planned today | An EOD status of Done leaves it `done` with its first `completed_at` (user's call, 2026-12-10) |
| Item reassigned after it was planned today | Today's entry stays with the member who planned it |
| A plain member assigns an item they did not report to someone else | Allowed; the item then leaves their list, and its page gives `NOT_FOUND` |
| Assignee removed from the project | Item keeps the assignee until someone changes it (agent's call) |
| Delete an item that has plan entries | Allowed; it leaves open plans, and its history is hidden |
| Delete the only item in today's submitted plan | The plan goes back to "not submitted"; a plan with other items stays submitted |
| A plain member who is the assignee but not the reporter tries to delete | `NOT_FOUND` |
| Deleted item added to a plan | `VALIDATION` |
| Re-estimate below days worked | `VALIDATION` (equal is allowed) |
| Estimate sent in the edit form after creation | Ignored; only Re-estimate changes it |
| Done item with plan entries reopened | Becomes `in_progress`, `completed_at` cleared |
| Reopen an item that isn't done, or un-cancel one that isn't cancelled | `VALIDATION` |
| Cancelled item with no plan entries un-cancelled | Becomes `open` |
| Done item cancelled | Allowed |
| Start or Mark done on a cancelled item | `VALIDATION` "Un-cancel the item first"; the item stays cancelled |
| Overrun or re-estimate note deleted | `VALIDATION` |
| Tag typed in a different case from an existing tag | Existing tag is reused |
| Tag renamed to a name that already exists | `CONFLICT` |
| 11th tag added to one item | `VALIDATION` |
| Tag deleted while a list filter uses it | The filter drops that tag |
| Tag id from another workspace sent to rename, recolour or delete | `NOT_FOUND` |

## Acceptance criteria

- [x] Creating a work item without a type, a description or an estimate fails with `VALIDATION`.
- [x] 20 concurrent work item creates in one project get 20 unique numbers with no gaps.
- [x] A member can delete their own item but not another member's (even one assigned to them), and a lead, a WS admin and the Super Admin can delete any item, planned or not. Deleting a planned item removes it from open day plans and keeps its entries in EOD-submitted plans. Deleting the only item in today's submitted plan puts that plan back to not submitted. Deleted items leave the list but stay in the database.
- [x] When days worked passes the estimate, the item is flagged. The next EOD entry on it fails with `VALIDATION` unless it has a reason and a new estimate (or a reason and the status Done), and the original estimate is kept.
- [x] A user cannot open another project's work item by URL (`NOT_FOUND`).
- [x] Typing a new tag name on a work item creates the tag in the workspace and attaches it. Typing an existing name in a different case reuses the existing tag.
- [x] Adding an 11th tag to one work item fails with `VALIDATION`.
- [x] Creating a work item with tags saves them with the item; an invalid tag name creates nothing.
- [x] Creating a work item with no tag, or only blank names, fails with `VALIDATION` "Add at least one tag".
- [x] Every project member's Work items list shows every shared item in the project, and opens any of them; an item in another project gives `NOT_FOUND` (user's call, 2026-12-10).
- [x] On a teammate's item a plain member may add a note and raise a blocker, but changing its status, assignee or tags gives `NOT_FOUND` and the controls are hidden; an unassigned item they may still take, start and tag.
- [x] Filtering the work item list by a tag shows only items that have that tag.
- [x] A tag created in project A is offered in project B of the same workspace, and is never offered in another workspace.
- [x] Only a WS admin or the Super Admin can rename or delete a tag (others get `NOT_FOUND`). Deleting a tag removes it from every work item.
- [x] Reopening a done item that has plan entries sets `in_progress` and clears `completed_at`. Un-cancelling a cancelled item with no plan entries sets `open`.
- [x] A re-estimate below days worked fails with `VALIDATION`.
- [x] Days worked count only dates whose day plan was submitted.
- [x] An item created from Today is seen only by its creator (with a Not submitted tag) until its plan is submitted, or it is added to a submitted plan, gets a blocker or is assigned to someone else. Leads, WS admins, the Super Admin and other members get `NOT_FOUND` on it until then. Removing it from the plan later does not hide it again.
