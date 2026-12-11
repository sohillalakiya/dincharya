# Work items: screens

Rules behind these screens: [functionality.md](functionality.md).

## `/w/[ws]/p/[key]/work-items`: work item list

- Columns: number (`WEB-12`), title with its tags (coloured chips), type, priority, status, assignee ("Unassigned" when none), and days worked against the estimate ("1 of 2 days") with an "over estimate" badge under it. Done and cancelled titles are struck through.
- A tally above the list counts every item that matches the filters (not just the page shown), each status present, and those over estimate (red once above zero).
- Filters: status, type, priority, assignee (one value each), tags (pick one or more; shows items with any of them), "Over estimate only", and **Created from** / **Created to** dates (user's call, 2026-12-08). The filters live in the URL, and changing one goes back to page 1. **Clear filters** shows once any is set; it also resets the page size. The assignee filter offers **All**, **Me and unassigned**, **Unassigned**, then each member, for everyone (since 2026-12-10, when every member was let see every item).
- The tag chips sit in their own row beside a "Tags" label and wrap under each other; **Over estimate only** and **Clear filters** take the row below (user's call, 2026-12-08).
- A **New work item** button opens the create form.
- **Pages** (user's call, 2026-12-08): 10 items a page by default, in number order, with **Rows per page** to show 10, 25 or 50 (`?size=`). Under the list: "Showing 11–20 of 112", the size picker, **Previous**, "Page 2 of 12" and **Next**, which keep the filters. Shown whenever the list has items, even when they fit on one page. Changing the size or a filter goes back to page 1; the size is kept when a filter changes. A page past the end shows the last page.
- Deleted items are not shown. Done and cancelled items are hidden by default (the status filter reads "Open and in progress") and shown by picking their status.
- **Row menu (⋯):** the item page's edits without opening the item (user's call, 2026-12-07):
  - **Edit** (title, description, type, priority, tags) and **Delete**, for the item's reporter, the project's leads, WS admins and the Super Admin. Delete asks first, as on the detail page.
  - **Edit tags**, for any project member or WS admin. Each add or remove saves at once.

  Only the entries the user may use show.
- Empty list: "Nothing is open or in progress", or "No work items match these filters" with **Clear filters**.

## Create and edit form

- Required: type (Task, Bug, Feature, Improvement, Research or Support), title, description, and, when creating, the estimate in working days (0.5 steps) and at least one tag (user's call, 2026-12-08). **Create** with no tag shows "Add at least one tag: type its name and press Enter, or pick one." under the field.
- Optional: priority (High, Medium or Low, default Medium) and assignee (an active project member; it starts with the creator when they are a member of the project, otherwise Unassigned, which stays a choice; user's call, 2026-12-10). Tags are optional when editing.
- The create form starts on Task, Medium and a 1-day estimate.
- The edit form (title, description, type, priority, tags) does not show the estimate. Tag changes in it wait for **Save** and are saved with the other fields, all or nothing (user's call, 2026-12-07). After creation, the estimate changes only through **Re-estimate** on the detail page or the EOD overrun prompt.
- **Tag input:** typing shows matching tags from the workspace. Picking one adds it. Typing a name that does not exist and pressing Enter creates the tag and adds it. A name typed but not entered is added when the box loses focus, so clicking **Create** straight after typing keeps it (user's report, 2026-12-08). Each added tag has a remove (x). At most 10 tags; at 10 the box is disabled and says "That's the most tags an item can have." The suggestion list floats over the form (it is never cut off by a dialog), opens above the box when there is no room below, and can be walked with the arrow keys; Enter picks the highlighted suggestion, or adds the typed name when none is highlighted (user's report, 2026-12-08). With no match the hint under the box says so (`No tag matches. Press Enter to add "…".`, or "No tags in this workspace yet…" when the workspace has none), and a failed search shows an error there.
- Tags chosen in the create form are saved with the item in the same step. If a tag is invalid, nothing is created.
- A shorter form opens as a pop-up from "+ New work item" on `/today`: type, priority (default Medium), assignee ("Me" unless changed, user's call 2026-12-10), title, description, estimate and tags. See [daily-plan-and-eod](../daily-plan-and-eod/screens.md).
- Only the reporter, project leads, workspace admins and the Super Admin can edit title, description, type and priority.

## `/w/[ws]/p/[key]/work-items/[number]`: work item detail

- **Header:** number and title, then status, type and priority badges, an "over estimate" badge when it applies, a **Not submitted** tag while the item is still private to its creator, and "Reported by … · Assigned to …" (or "Unassigned").
- **Actions** in the header:
  - **Edit**, **Cancel** (asks first) and **Un-cancel**, shown only to the reporter, leads and admins.
  - Status buttons, for the reporter, the assignee, leads and admins, or any project member while the item is unassigned (user's call, 2026-12-10): **Start** and **Mark done** on an open item, **Mark done** on an in-progress item, **Reopen** on a done item. None on a cancelled item: un-cancel first. Reopen sets `in_progress` if the item has plan entries, otherwise `open`.
  - **Delete**, shown only to users allowed to delete the item (its reporter, leads, admins). It asks first, saying the item leaves the list and any day plan whose EOD update isn't submitted, its past history is hidden from the board and summary, and this can't be undone. After deleting, the page goes to the work items list.
- The page has a main column (Description, Blockers, Daily log, Notes) and a side column (Details, Estimate, Tags). On a phone the side column comes first.
- **Details:** an assignee select for those who may change it (the reporter, the assignee, leads and admins, or anyone while it is unassigned, user's call 2026-12-10); everyone else sees the assignee as a plain line. Then reporter, type and priority.
- **Estimate panel:**
  - days worked against the current estimate ("1 of 2 days worked"), and the days left or an "over estimate" badge
  - original estimate
  - current estimate
  - a **Re-estimate** action, which asks for a new estimate (not below days worked) and a reason. Shown only to the reporter, the assignee, leads and admins.
- **Tags:** coloured chips, or "No tags." An **Edit tags** button turns them into the tag input from the form (each chip gets a remove (x)); each change saves at once, and **Done** closes it. **Edit tags** shows for the same people as the status buttons.
- **Daily log:** every date the item was in a submitted plan, with date, member, today's note, EOD status, EOD note and Completed (Yes when that EOD status was Done). "No submitted plans yet." when there are none.
- **Blockers:** open and resolved blockers on this item, with a red count of open ones. Open blockers have a resolve action, and there is a "Raise blocker" action. See [blockers](../blockers/screens.md).
- **Notes:**
  - A box to add a note, with a Comment or Progress choice (Comment by default).
  - A list of notes, newest first, each with its author and time. Each is tagged as comment, progress, overrun or re-estimate. Overrun and re-estimate notes show the old and new estimate.
  - A delete action on comment and progress notes, shown only to the note's author, leads and admins. It asks first. Overrun and re-estimate notes are permanent and have none.
  - Times show in the workspace's timezone.

## `/today`: Delete on an entry

Each entry in today's plan has a ⋯ menu with **Delete work item**, shown only to users allowed to delete the item and only until that day's EOD update is submitted. It asks first, with the same wording as the detail page. **Remove** beside it only takes the entry off today's plan. See [daily-plan-and-eod](../daily-plan-and-eod/screens.md).

## `/w/[ws]/settings`: Tags tab (workspace admins)

- A list of the workspace's tags, each with its name, colour and the number of work items that use it. Deleted work items are not counted (2026-12-11, `ISSUES.md` B5).
- **Colour:** 8 preset swatches on each row (slate, red, orange, amber, green, teal, blue, purple); a click recolours the tag.
- **Rename** (in the row's ⋯ menu): edit the name in place. A name that another tag already uses is rejected.
- **Delete** (in the row's ⋯ menu): a confirmation shows how many work items (not deleted) use the tag. Deleting removes the tag from all of them.
- Tags are created from work items, not on this tab. With none yet, the tab says so.
