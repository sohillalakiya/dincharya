# Blockers: screens

Rules behind these screens: [functionality.md](functionality.md).

## On `/today` (today's entries)

- Each entry has a **Raise blocker** action. It opens a small dialog with a required description (up to 1 000 characters), and the blocker is raised on that entry's work item. The dialog says the project leads are notified and the item shows as blocked until the blocker is resolved.
- Once the EOD update is submitted, the project's entries leave Today (user's call, 2026-12-08), so a blocker is then raised from the work item's own page.
- An entry whose work item has an open blocker shows a "Blocked" badge. The blocker's text and **Resolve** are on the work item page and the project board, not on `/today`.

## On the work item detail page

- Open and resolved blockers for the item, newest first, each with an "Open" or "Resolved" tag, who raised it, when, and the description. A resolved blocker also shows who resolved it and when.
- A **Raise blocker** action, and **Resolve** for open blockers. Resolve shows only to the member who raised the blocker, the project's leads, workspace admins and the Super Admin.
- Times show in the workspace's timezone.

See [work-items](../work-items/screens.md).

## On the project board

- An **Open blockers** section lists every open blocker in the project, newest first, whatever date it was raised. Each shows the work item (linked), the member who raised it, when it was raised, and the description.
- Each member's sheet also lists the open blockers on work items assigned to that member.
- A plain member's board shows only the open blockers on their own items or raised by them.
- Leads, workspace admins and the Super Admin can **Resolve** any of them. A member sees **Resolve** only on the blockers they raised.

See [project-board](../project-board/screens.md).
