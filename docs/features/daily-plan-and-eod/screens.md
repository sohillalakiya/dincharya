# Daily plan and EOD: screens

Rules behind these screens: [functionality.md](functionality.md).

## `/today`: the member's home page

The page is grouped by workspace. Each workspace group uses that workspace's local date and due times, and contains one section per project the user belongs to.

### Yesterday's EOD

- Shown at the top until today's plan-due time, for the previous working day.
- If yesterday's EOD update was not submitted, it shows the EOD form with a "pending" tag. If it was submitted, it shows the submitted update with an **Edit** action.
- After plan-due, the section disappears and that day is locked. Entries left `planned` then show as Not done ("no EOD").

### Morning plan (per project)

- **Suggestions:** my work items that were planned on the previous working day and are still in progress. Each one has keep and drop.
- **Pick work item:** a search box over the project's work items that are assigned to me or unassigned, and are open or in progress. It searches by number, title or tag. Each result shows number, title, tags, type, priority, days worked and estimate, and an "over estimate" badge if it applies.
- **+ New work item:** opens a pop-up with the work item's required fields (type, title, description, estimate), its **priority** (medium unless changed) and optional **tags**, saved with the item in one step. Tags were added on 2026-12-06: before, items made here could only be tagged afterwards on their own page. The new item is assigned to me. See [work-items](../work-items/screens.md).
  - Before the plan is submitted, the item is added to today's draft plan straight away.
  - Once the plan is submitted, the pop-up only creates the item, then asks **Add to plan & submit** or **Not now** (user's call, 2026-12-07). Only "Add to plan & submit" adds it to the submitted plan, where leads see it on the board. With "Not now" it can be added later from the search.
  - After the plan is submitted, the **Keep** and **Add** buttons in suggestions and search read **Add & submit**, because adding an item to a submitted plan sends it at once.
- **For each picked item:** an optional "what I'll do today" note, and drag to reorder.
- **"No work on this project today"** checkbox. Checking it counts as both plan and EOD submitted for this project today, and is never marked late. The tick, and the sections it hides, change the moment it is clicked; if the save fails, it goes back and an error shows.
- **Submit plan** button. After submitting, the section shows today's entries. If the plan was submitted after plan-due, the section shows a "late" tag.

### Today's entries (during the day)

- Each entry shows the work item number and title, tags, type, priority, today's note and status. Over-estimate items show the badge.
- A status toggle marks today's goal done during the day. Like the No-work checkbox, it changes the moment it is clicked and goes back if the save fails.
- Entries can be added, removed and reordered until the EOD update is submitted.
- Each entry has a "Raise blocker" action, which raises a blocker on the work item. See [blockers](../blockers/screens.md).

### EOD form (per project)

- One row per entry, with today's status (Done, Partial or Not done) and a note. The note is required for Partial and Not done.
- A **"Work item complete"** toggle on each row. It sets the work item to done, which is separate from today's status.
- **Overrun prompt:** for an over-estimate item, the row also asks for an overrun reason and a new estimate. The new estimate is not needed when "Work item complete" is on.
- **Submit EOD** button. An EOD update submitted after EOD-due shows a "late" tag.
- After submitting, the EOD update can still be edited until the next working day's plan-due time.

### Empty state

A user in no projects sees a short message that they have not been added to any project yet.
