# Notifications: screens

Rules behind this screen: [functionality.md](functionality.md).

## Header bell (every page)

- A badge with the unread count, "99+" above 99. It refreshes every 30 seconds while the tab is visible, and as soon as a hidden tab is shown again.
- Clicking the bell opens a panel headed **Notifications**, with "N new" when there are unread ones. It closes on an outside click or Escape.
- The list shows the latest 20, newest first. Each item shows an icon for its type, a one-line summary, for a blocker raised or a note the blocker text or note excerpt (up to two lines), and the time. Unread items are highlighted and carry a dot.
- The summary lines:

  | Type | Summary |
  |---|---|
  | `plan_missing` | "WEB: 2 members have no plan for 2026-12-07" |
  | `plan_reminder` | "WEB: submit your plan for 2026-12-07" |
  | `eod_digest` | "WEB: end-of-day digest for 2026-12-07" |
  | `blocker_raised` | "Asha raised a blocker on WEB-12 Login page" |
  | `blocker_resolved` | "Leo resolved the blocker on WEB-12 Login page" |
  | `work_item_assigned` | "Leo assigned you WEB-12 Login page" |
  | `work_item_noted` | "Asha commented on WEB-12 Login page", "Asha added a progress note on …" or "Asha re-estimated …" |

- Clicking an item marks it read and opens its link:
  - `plan_missing` and `eod_digest` open the project board for that date: `/w/[ws]/p/[key]/board?date=YYYY-MM-DD`.
  - `plan_reminder` opens `/today`.
  - `blocker_raised` and `blocker_resolved` open the work item.
  - `work_item_assigned` and `work_item_noted` open the work item.
- A **Mark all read** action clears the badge and shows "All notifications marked as read". It is disabled when nothing is unread.
- Digest items have a **Show digest** toggle that expands their contents, each non-empty section with its count: No plan, Missing EOD, Unfinished entries (member, work item, Partial or Not done, EOD note), Open blockers (work item, text, who raised it and when) and Over estimate (work item, days worked, estimate, the original estimate when it changed, and the latest overrun reason). Each member name links to the board for that date, filtered to that member; following one marks the digest read.
- With no notifications, the panel says "You're all caught up" and "No notifications yet."
