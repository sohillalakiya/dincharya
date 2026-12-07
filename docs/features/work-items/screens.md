# Work items: screens

Rules behind these screens: [functionality.md](functionality.md).

## `/w/[ws]/p/[key]/work-items`: work item list

- Columns: number (`WEB-12`), title, tags (coloured chips), type, priority, status, assignee, estimate, days worked, and an "over estimate" badge.
- Filters: type, status, assignee, priority, tags (pick one or more; shows items with any of them), and "over estimate only".
- A **New work item** button opens the create form.
- Deleted items are not shown. Done and cancelled items are hidden by default and shown with the status filter.

## Create and edit form

- Required: type (Task, Bug, Feature, Improvement, Research or Support), title, description, and, when creating, the estimate in working days (0.5 steps).
- Optional: priority (High, Medium or Low, default Medium), assignee (a project member), and tags.
- The edit form does not show the estimate. After creation, the estimate changes only through **Re-estimate** on the detail page or the EOD overrun prompt.
- **Tag input:** typing shows matching tags from the workspace. Picking one adds it. Typing a name that does not exist and pressing Enter creates the tag and adds it. At most 10 tags. The suggestion list closes once a tag is added, so it never covers the form's buttons; typing opens it again.
- Tags chosen in the create form are saved with the item in the same step. If a tag is invalid, nothing is created.
- A shorter form opens as a pop-up from "+ New work item" on `/today`: type, priority, title, description, estimate and tags. See [daily-plan-and-eod](../daily-plan-and-eod/screens.md).
- Only the reporter, project leads, workspace admins and the Super Admin can edit title, description, type and priority.

## `/w/[ws]/p/[key]/work-items/[number]`: work item detail

- **Header:** number, title, type, priority, status, assignee and reporter.
- **Tags:** coloured chips with a remove (x) on each, and the same tag input as the form to add more. Any project member can change tags.
- **Estimate panel:**
  - original estimate
  - current estimate
  - days worked
  - an "over estimate" badge when days worked pass the estimate
  - a **Re-estimate** action, which asks for a new estimate (not below days worked) and a reason. Shown only to the reporter, the assignee, leads and admins.
- **Quick change** of status (in progress, done, or reopen) and assignee. Any project member can use it, including to assign the item to themselves. Reopen sets `in_progress` if the item has plan entries, otherwise `open`.
- **Edit**, **Cancel** and **Un-cancel** actions, shown only to the reporter, leads and admins.
- **Daily log:** every date the item was in a submitted plan, with date, member, today's note, EOD status, EOD note and whether the item was marked complete.
- **Blockers:** open and resolved blockers on this item. Open blockers have a resolve action, and there is a "Raise blocker" action. See [blockers](../blockers/screens.md).
- **Notes:**
  - A list of notes, newest first. Each is tagged as comment, progress, overrun or re-estimate. Overrun and re-estimate notes show the old and new estimate.
  - A box to add a comment or progress note.
  - A delete action on comment and progress notes, shown only to the note's author, leads and admins. Overrun and re-estimate notes are permanent and have none.
  - Times show in the workspace's timezone.
- **Delete** button, shown only to users allowed to delete the item (its reporter, leads, admins). It asks first, saying the item leaves open day plans and its history is hidden.

## `/w/[ws]/settings`: Tags tab (workspace admins)

- A list of the workspace's tags, each with its colour chip, name and the number of work items that use it.
- **Rename:** edit the name in place. A name that another tag already uses is rejected.
- **Recolour:** pick one of 8 preset colours.
- **Delete:** a confirmation shows how many work items use the tag. Deleting removes the tag from all of them.
- Tags are created from work items, not on this tab.
