# Project board: screens

Rules behind this screen: [functionality.md](functionality.md).

## `/w/[ws]/p/[key]/board`

The board has two tabs:
- **Day** (default): one date, `?date=YYYY-MM-DD&member=<userId>`.
- **Summary** (`?tab=summary`): the last 30 days, `&member=<userId>&tagIds=<id,id>`.

The member and tag filters are shared by both tabs and kept when switching between them.

## Day tab

### Header

- Project key and name, with a line of context for the open tab, and the **Day** and **Summary** tabs.
- A **date picker**. The default is today in the workspace's timezone. Past dates show history. It sets `?date=`.
- A **member filter**: all members (default) or one member. It sets `&member=`. It lists the project's current members. Shown to leads, workspace admins and the Super Admin only: a member's board shows only their own row.
- A **tag filter**: a chip per project tag, shown when the project has tags. Picking tags shows only entries whose work items have any of them.

### Dateline (for the chosen date)

- The date as a calendar leaf: month and year, the day number (red when it is not a working day), the weekday in English and Hindi, and "Holiday · <name>" or "Not a working day" when it applies.
- A **week strip**, Monday to Sunday. Each day opens the board for that date, keeping the other filters. Holidays are named under it.
- The day's **Plan due** and **EOD due** times. On today's working day, the next one due is marked "Next".

Under it, one line of counts (see [functionality.md](functionality.md#data-shown)):
- Plans submitted
- No plan
- EODs submitted
- Missing EOD (plan submitted, no EOD update after EOD-due)
- On leave
- Open blockers
- Over estimate

No plan, Missing EOD, Open blockers and Over estimate print in red when above zero.

### Team

The members shown for that date (see [functionality.md](functionality.md#data-shown)), or only the filtered member. Members needing attention come first: no plan after plan-due, missing EOD, open blockers, or an entry over estimate. Each group is in name order. With no one to show, it says "No members to show for this date."

**Roster:** one line per member, with a red alert mark when they need attention: name (and "Lead"), plan state, EOD state, the codes of their entries' work items, and flags for open blockers, items over estimate and half-day leave. The name jumps to their sheet below.

**Member sheets:** one per member, with:
- **Plan state:** Plan submitted, Plan late, No plan, No work today, On leave (full day, or half day before plan-due), Plan not yet due (before plan-due, or on a future date), or Not a working day. Half-day leave also shows a "Half-day leave (AM/PM)" tag.
- **Via assistant** (2026-12-11): after the Plan and EOD states, a Pencil Grey "Plan via assistant", "EOD via assistant" or "Plan & EOD via assistant" when the member sent them through an AI assistant. See [mcp](../mcp/functionality.md).
- **EOD state:** EOD submitted, EOD late, Missing EOD, or EOD not yet due. Empty when there is no plan, the plan is "no work today", or the day is not a working day and no EOD update came in.
- **Entries:** for each planned work item: number and title, type, priority, tags, today's note, EOD note, today's status, "Marked complete" (EOD status Done) or "Not completed", and an "Over estimate" badge showing days worked against the estimate. On a locked day, an entry with no EOD shows as Not done ("no EOD"). With none, "No entries."
- **Open blockers** on work items assigned to that member.

### Over-estimate panel

The project's work items that are over estimate, whatever the date (for a member, only those assigned to them). Each shows the original estimate, the current estimate, days worked, the assignee and the latest overrun reason. Each links to the work item.

### Open blockers panel

Every open blocker in the project the viewer may see, whatever its date (for a member, those on their items or raised by them). Leads, workspace admins, the Super Admin and the blocker's raiser can resolve them here. See [blockers](../blockers/screens.md).

### Actions

- Leads, workspace admins and the Super Admin can **Record leave** for a member (date, defaulting to the board's date, and Full day, Morning or Afternoon), and **Remove leave** a member has on that date, after a confirmation. See [leave-and-holidays](../leave-and-holidays/screens.md).
- Members see a board holding only their own row, their own over-estimate items and the blockers on their items or raised by them. It is read-only, except Resolve on blockers they raised. See [functionality.md](functionality.md#what-each-role-sees-on-a-board-users-call-2026-12-07).

## Summary tab (`/w/[ws]/p/[key]/board?tab=summary`)

- **Filters**, added on 2026-12-06 so a lead can see who worked on which stream of work:
  - A **member filter**: all members (default) or one member. Shown to leads, workspace admins and the Super Admin; a member sees only their own row anyway.
  - A **tag filter**, the same chips as the Day tab. Picking tags narrows the per-item columns (entries done, partial and not done, work items completed, overruns, blockers raised) to work items with any of them. The plan and EOD columns are about whole days, so tags leave them unchanged. A line under the date range names the tags and says which columns they narrow.
  - When no member matches, the table says "No members match these filters." With no filters and no rows, it says "No members to show."
- The header shows the date range: the last 30 days, ending today in the workspace's timezone. Before today's EOD-due, the header says "Today is counted after <EOD-due time>."
- **Table:** one row per member, with a column for each metric:
  - expected days
  - plans on time (count and %; "-" when there are no expected days)
  - late plans and missing plans
  - late EODs and missing EODs
  - entries done, partial and not done
  - work items completed
  - overruns
  - blockers raised
- Columns can be sorted, so a lead can find, for example, the lowest on-time %.
- Clicking a member's name opens the Day tab filtered to that member, at their most recent date with a submitted plan (or a no-work day) in the range; an unsent draft doesn't count, since the Day tab doesn't show it (2026-12-11, `ISSUES.md` B7). A tag filter carries over. A member with no submitted plan in the range has no link.
- A member sees only their own row. Leads, workspace admins and the Super Admin see every row.

Metric definitions: [functionality.md](functionality.md#30-day-member-summary).
