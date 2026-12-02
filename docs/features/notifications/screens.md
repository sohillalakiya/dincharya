# Notifications: screens

Rules behind this screen: [functionality.md](functionality.md).

## Header bell (every page)

- A badge with the unread count. It refreshes every 30 seconds.
- Clicking the bell opens a list, newest first. Each item shows an icon for its type, a one-line summary and the time.
- Clicking an item marks it read and opens its link:
  - `plan_missing` and `eod_digest` open the project board for that date: `/w/[ws]/p/[key]/board?date=YYYY-MM-DD`.
  - `plan_reminder` opens `/today`.
  - `blocker_raised` and `blocker_resolved` open the work item.
  - `work_item_assigned` and `work_item_noted` open the work item.
- A **Mark all read** action clears the badge.
- Digest items expand to show their contents: members with no plan, members missing an EOD update, unfinished entries, open blockers and over-estimate work items. Each member name links to the board for that date, filtered to that member.
