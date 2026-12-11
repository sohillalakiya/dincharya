# Daily plan and EOD: screens

Rules behind these screens: [functionality.md](functionality.md).

## `/today`: the member's home page

The heading shows "Today", the date, and a small live clock (hours, minutes and seconds, in the first workspace's timezone) beside it (user's call, 2026-12-08). Past days show no clock.

The page is grouped by workspace. Each workspace group uses that workspace's local date and due times, and contains one section per project the user belongs to. A workspace whose date differs from the calendar leaf's prints its own date beside its name, and one that is off when the leaf's day is not shows a "Holiday · name" or "Not a working day" tag.

### Calendar leaf

- Sits on the left (a band on top on narrow screens), set by the first workspace's day.
- Shows the date, a "Holiday · name", "Not a working day" or "On leave · full day / morning / afternoon" line when it applies, the plan-due and EOD-due times (one pair per workspace when they differ), and the current time.
- A week strip, Monday to Sunday, with off-days in red and that week's holidays named under it.
- A **Plan** and an **EOD** line per project: "Due 10:00", "10:05 · on time" or "· late", "Late · not submitted", "Sent 18:10" or "Sent 19:40 · late", "Overdue", "Yesterday's pending", "No work today", "On leave", or "Not due" on a non-working day.
- **Earlier days** (user's call, 2026-12-08): **Previous day** under the date, **Next day** once on an earlier day, and every week-strip day up to today is a link. Today's own day is marked when another day is open. Future days are plain text.

### A past day: `/today?date=yyyy-MM-dd`

User's call, 2026-12-08. Rules: [functionality.md](functionality.md#past-days-users-call-2026-12-08).
- The heading reads "Your day" with the date, "Past days can't be changed", and **Back to today**.
- The leaf shows that day and week, with no "Now" row. Its lines read the record: "10:05 · on time" or "· late", "Sent 18:10" or "Sent 19:40 · late", "Missed", "Not sent" (no plan was sent, so no EOD was owed), "No work", "On leave" or "Not due".
- Per project, read-only: the project name (not a link), the same Plan and EOD words; each entry as a ruled line with its code and title (linking to the item), type, tags, plan note, EOD note, EOD status (Planned, Done, Partial, Not done) and "Item completed"; "No plan for this day." when there is none, or "No work on this project that day." for a "no work" day; and **View on the board** for that date and member.

### Project heading

- The project key and name (linked to its board, which opens on today's date; user's call, 2026-12-08), and **All work items →** (user's call, 2026-12-08). The link opens the project's Work items list filtered to **Me and unassigned**: my own items plus unassigned ones.
- Today's state at the right: "Plan not submitted", which becomes "Plan not submitted · was due 10:00" with a "Plan overdue" tag once plan-due has passed; "Plan submitted" with its time and an "On time" or "Late" tag; then "EOD submitted" with its time and a "Late" tag when it was sent after EOD-due (user's call, 2026-12-10), or an "EOD overdue" tag once EOD-due has passed after a submitted plan. A "no work" day shows only a "No work today" tag.
- Nothing is shown as overdue on a non-working day or a day of full-day leave.

### Yesterday's EOD

- Shown at the top of the project until the previous working day locks, at the next working day's plan-due (on a working day that is today's plan-due; at the weekend, Friday's stays until Monday's, 2026-12-11, `ISSUES.md` B3), for the previous working day, when that day's plan was submitted and its EOD update was not (user's call, 2026-12-08: a submitted one is not shown; 2026-12-09: nor is a plan that was never submitted).
- It is outlined in red with an "EOD pending" tag, and shows the EOD form for that day with a **Submit EOD** button. Once submitted, the section disappears.
- After plan-due, the section disappears and that day is locked. Entries left `planned` then show as Not done ("no EOD").

### Morning plan (per project)

- **Suggestions:** my work items that were in my submitted plan on the previous working day and are still in progress, each with its number, title, tags and type. Each one has **Keep** and **Drop**. Drop asks first ("Drop WEB-5 from today's suggestions?", user's call, 2026-12-08) and then only hides it on the page. Tags were added on 2026-12-08: before, a suggestion showed none.
- **Assigned to you** (user's call, 2026-12-10), above Pick work item: items in this project that someone else assigned to me and I haven't answered yet, newest first, up to 20. Each row shows number, title, "From Asha", type, priority, days worked and estimate, tags and the over-estimate badge, with **Add to plan** (**Add to plan & submit** once the plan is submitted) and **Not now**. Not now hides it here for good ("WEB-12 moved to Your open items"); it stays assigned to me. Items shown here are left out of Suggestions and Your open items. Hidden when there are none, or on a "no work" day.
- **Pick work item:** a search box over the project's work items that are assigned to me or unassigned, and are open or in progress, leaving out items already in today's plan. It searches by number (`WEB-12` or `12`), title or tag as you type, a quarter of a second after the last keystroke (Enter searches at once), with a small spinner in the box while it looks; there is no Search button (user's call, 2026-12-07). It shows up to 20 results, and clearing the box clears them. Each result shows number, title, tags, type, priority, days worked and estimate, and an "Over estimate" badge if it applies, with an **Add** button. With no match it says so.
- **Your open items** (user's call, 2026-12-08), under the search: my work items in this project that are assigned to me, open or in progress, and not in today's plan, newest first, each with the same row and **Add** (or **Add & submit** once the plan is submitted). Items already shown as Suggestions are left out. It shows up to 20; past that, "Showing 20 of 34. Search to find the rest, or see all work items", which links to the same filtered list as the heading. Hidden when there are none.
- **Assigned by you** (user's call, 2026-12-10), under Your open items: open and in-progress items in this project that I reported and someone else is assigned to, newest first, up to 20, each with number, title (linking to the item), assignee and status. Read-only: they belong in their assignee's plan. Hidden when there are none.
- **+ New work item:** opens a pop-up with the work item's required fields (type, title, description, estimate and at least one **tag**, required from 2026-12-08) and its **priority** (medium unless changed), saved with the item in one step. Tags were added on 2026-12-06: before, items made here could only be tagged afterwards on their own page. The Tags box suggests the workspace's tags in a dropdown as you type; Enter adds the typed name, and creating without a tag says "Add at least one tag: type its name and press Enter, or pick one." An **Assignee** select (user's call, 2026-12-10) starts with "Me" and lists the project's other active members. Before the plan is submitted the pop-up has two buttons (user's call, 2026-12-08): **Create & add to plan** (the default, and what Enter does) and **Create only**, which keeps the item out of today's plan; it then waits in **Your open items**. Once the plan is submitted there is one **Create**, followed by the choice to add it. With someone else picked, both give way to one **Create & assign**: the item is created and shared with the project, nothing is added to my plan, the toast says "WEB-12 created and assigned to Ravi", and Ravi sees it under Assigned to you. See [work-items](../work-items/screens.md).
  - Before the plan is submitted, **Create & add to plan** adds the item to today's draft plan straight away. Only its creator can see it until the plan is submitted. See [work-items](../work-items/functionality.md#private-until-submitted-users-call-2026-12-07).
  - Once the plan is submitted, the pop-up only creates the item, then asks **Add to plan & submit** or **Not now** (user's call, 2026-12-07). Only "Add to plan & submit" adds it to the submitted plan, where leads see it on the board. With "Not now" it can be added later from **Your open items** or the search.
  - After the plan is submitted, the **Keep** and **Add** buttons in suggestions and search read **Add & submit**, because adding an item to a submitted plan sends it at once.
- **For each picked item:** an optional "Today's note" (saved when it loses focus or on Enter), and **Move up** / **Move down** buttons to reorder. Buttons stand in for drag and drop (agent's call: the app has no drag-and-drop library).
- **"No work on this project today"** checkbox. Checking it counts as both plan and EOD submitted for this project today, and is never marked late. It hides suggestions, search and entries. The tick, and the sections it hides, change the moment it is clicked; if the save fails, it goes back and an error shows. Unticking it the same day undoes it. It is disabled while the plan has entries, with the hint "Remove today's entries first to mark no work."
- **Submit plan** button, shown until the plan is submitted. After that it is replaced by the note "Your plan is submitted. Changes save as you make them, and an item you add now is submitted with it." If the plan was submitted after plan-due, the project heading shows a "Late" tag.
- If today's submitted plan loses its last entry, the plan is no longer submitted and **Submit plan** shows again.

### Today's entries (during the day)

- Each entry shows the work item number and title, tags, type, priority, today's note, days worked against the estimate (or "Over estimate"), and status. The heading counts how many are done, such as "1/3 done".
- A **Goal done** checkbox marks today's goal done during the day. Like the No-work checkbox, it changes the moment it is clicked and goes back if the save fails.
- An entry whose work item has an open blocker shows a "Blocked" badge.
- Entries can be added, removed and reordered until the EOD update is submitted. Then the whole plan leaves the page (see [After the EOD is submitted](#after-the-eod-is-submitted)).
- **Remove** takes the entry off today's plan only.
- A ⋯ menu with **Delete work item**, for users allowed to delete the item (its reporter, the project's leads, workspace admins and the Super Admin). It asks for confirmation, then deletes the work item itself. See [work-items](../work-items/screens.md).
- Each entry has a **Raise blocker** action, which raises a blocker on the work item. After the EOD is submitted, blockers are raised from the work item's own page. See [blockers](../blockers/screens.md).

### EOD form (per project)

- Shown under today's entries once the plan is submitted, as "End of day". Not shown for a "no work" day.
- One row per entry, with a status (Done, Partial or Not done) and a note. The note is required for Partial and Not done. A row starts at Done only if the entry was ticked "Goal done" during the day; otherwise it starts at "Choose status", its header says "Status needed", and submitting asks "Pick a status" (user's call, 2026-12-09).
- **Done closes the work item** (user's call, 2026-12-09), and the row says so under the dropdown ("Done closes the work item."). There is no separate "Work item complete" toggle.
- **Collapsible rows** (user's call, 2026-12-08): each row is a header (number, title, an "Over estimate" tag when it applies, and the chosen status) that opens its fields. Only one row is open at a time, the first when the form appears; opening another closes it. A closed row keeps what was typed. A row with a missing required note says "Note needed" in its header, and after a failed submit a row with an error says "Needs fixing"; the first such row opens and its field gets focus. The same applies to Yesterday's EOD.
- **Overrun prompt:** for an over-estimate item, the row also asks for an overrun reason and a new estimate. The new estimate is not needed when the status is Done.
- **Submit EOD** button, with the note "Once sent, it can no longer be changed." An EOD update submitted after EOD-due shows a "late" tag.

### After the EOD is submitted

User's call, 2026-12-08. Submitting the EOD closes the project for the day on `/today`:
- Suggestions, **Pick work item**, today's entries, the plan footer and the EOD form are gone. The project heading stays, showing "Plan submitted" and "EOD submitted" with their times.
- In their place, one line: "Day closed · 3 entries · 2 done, 1 partial" (zero counts are left out), and a **View your record on the board** link to the project board's Day tab for that date and member (`?date=…&member=…`).
- The board is where the submitted EOD is kept: the member sees their own row there, and leads, workspace admins and the Super Admin see every member's. See [project-board](../project-board/screens.md).
- The calendar leaf's EOD line reads "Sent 18:10".
- A "No work on this project today" day is not closed this way: the checkbox stays, so it can be undone.

### Empty state

A user in no projects sees "No projects yet": a short message that they have not been added to any project yet. The calendar leaf is not shown.
