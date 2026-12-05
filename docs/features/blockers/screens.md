# Blockers: screens

Rules behind these screens: [functionality.md](functionality.md).

## On `/today` (today's entries)

- Each entry has a **Raise blocker** action. It opens a small dialog with a description field, and the blocker is raised on that entry's work item.
- An entry whose work item has an open blocker shows a "blocked" badge and the blocker text.
- The member who raised a blocker can mark it **Resolved**.

## On the work item detail page

- Open and resolved blockers for the item, each with who raised it, when, and the description.
- A **Raise blocker** action, and **Resolve** for open blockers. Resolve shows only to the member who raised the blocker, leads and admins.
- Times show in the workspace's timezone.

See [work-items](../work-items/screens.md).

## On the project board

- Every open blocker in the project is listed, whatever date it was raised. Each shows the work item, the member who raised it, the description and how long it has been open.
- Leads and workspace admins can mark any of them **Resolved**. A member sees **Resolve** only on the blockers they raised.

See [project-board](../project-board/screens.md).
