# Project board: screens

Rules behind this screen: [functionality.md](functionality.md).

## `/w/[ws]/p/[key]/board`

The board has two tabs:
- **Day** (default): one date, `?date=YYYY-MM-DD&member=<userId>`.
- **Summary** (`?tab=summary`): the last 30 days, `&member=<userId>&tagIds=<id,id>`.

The member and tag filters are shared by both tabs and kept when switching between them.

## Day tab

### Header

- Project name and key.
- A **date picker**. The default is today in the workspace's timezone. Past dates show history. It sets `?date=`.
- A **member filter**: all members (default) or one member. It sets `&member=`. Shown to leads, workspace admins and the Super Admin only: a member's board shows only their own row.
- A **tag filter**. Picking tags shows only entries whose work items have any of them.

### Summary (for the chosen date)

Counts of:
- members who submitted a plan
- members with no plan
- members who submitted an EOD update
- members missing an EOD update (plan submitted, no EOD update after EOD-due)
- members on leave
- open blockers
- over-estimate work items

### Member rows

One row per member shown for that date (see [functionality.md](functionality.md#data-shown)), or only the filtered member, with:
- **Plan state:** submitted, late, no plan, no work, on leave (full day or half day), not yet due (before plan-due, or on a future date), or not a working day.
- **EOD state:** submitted, late, missing EOD, or not yet due. Empty when there is no plan.
- **Entries:** for each planned work item: number and title, tags, type, priority, today's note, today's status, EOD note, whether the item was marked complete, and an "over estimate" badge showing days worked against the estimate. On a locked day, an entry with no EOD shows as Not done ("no EOD").
- **Open blockers** on work items assigned to that member.

### Over-estimate panel

All work items in the project that are over estimate. Each shows the original estimate, the current estimate, days worked, the assignee and the latest overrun reason. Each links to the work item.

### Open blockers panel

Every open blocker in the project, whatever its date. Leads and workspace admins can resolve them here. See [blockers](../blockers/screens.md).

### Actions

- Leads and workspace admins can **record leave** for a member, and remove leave they recorded. See [leave-and-holidays](../leave-and-holidays/screens.md).
- Members see a read-only board holding only their own row, their own over-estimate items and the blockers on their items or raised by them. See [functionality.md](functionality.md#what-each-role-sees-on-a-board-users-call-2026-12-07).

## Summary tab (`/w/[ws]/p/[key]/board?tab=summary`)

- **Filters**, added on 2026-12-06 so a lead can see who worked on which stream of work:
  - A **member filter**: all members (default) or one member. Shown to leads, workspace admins and the Super Admin; a member sees only their own row anyway.
  - A **tag filter**, the same chips as the Day tab. Picking tags narrows the per-item columns (entries done, partial and not done, work items completed, overruns, blockers raised) to work items with any of them. The plan and EOD columns are about whole days, so tags leave them unchanged. A line under the date range names the tags and says which columns they narrow.
  - When no member matches, the table says "No members match these filters."
- The header shows the date range: the last 30 days, ending today in the workspace's timezone. Before today's EOD-due, the header notes that today is not counted yet.
- **Table:** one row per member, with a column for each metric:
  - expected days
  - plans on time (count and %)
  - late plans and missing plans
  - late EODs and missing EODs
  - entries done, partial and not done
  - work items completed
  - overruns
  - blockers raised
- Columns can be sorted, so a lead can find, for example, the lowest on-time %.
- Clicking a member's name opens the Day tab filtered to that member, at their most recent date with a day plan in the range. A tag filter carries over.
- A member sees only their own row. Leads, workspace admins and the Super Admin see every row.

Metric definitions: [functionality.md](functionality.md#30-day-member-summary).
