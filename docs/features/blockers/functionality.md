# Blockers: functionality

Screens: [screens.md](screens.md). Table: `blockers` in [data-model.md](../../architecture/data-model.md).

## Raising a blocker

- A blocker belongs to a work item, not to one day's plan entry. It can be raised from a `/today` entry or from the work item page.
- Any project member can raise a blocker on a work item in their project that they can see. Workspace admins and the Super Admin can too. Anyone else, a deleted work item, or an item the actor cannot see (see [work-items](../work-items/functionality.md#who-sees-which-items-users-call-2026-12-10)) gets `NOT_FOUND`. Since 2026-12-10 a member sees every item in their projects, so they can raise a blocker on a teammate's item too.
- A blocker can be raised on an item in any status. On `/today` it is raised from a plan entry until the EOD is submitted; after that the entries leave Today, so it is raised from the work item page.
- Raising a blocker on an item that is still private to its creator (made on Today and not yet in a submitted plan) shares it with the project, because the leads are told about it. See [work-items](../work-items/functionality.md#private-until-submitted-users-call-2026-12-07).
- `raised_on` is the date in the workspace's timezone when the blocker is raised. The 30-day member summary counts blockers by this date.
- In the same transaction, every lead of the project gets a `blocker_raised` notification that links to the work item. Blockers alert at once, not at the end of the day.
- A project with no lead alerts the workspace admins instead (agent's call).
- The raiser is never notified of their own blocker, so a blocker raised by the project's only lead notifies nobody (agent's call).

## Resolving a blocker

- Who can resolve: the member who raised it, the project's leads, workspace admins of the workspace, and the Super Admin.
- Anyone else gets `NOT_FOUND`.
- Resolving sets `resolved_at` and `resolved_by`, and sends `blocker_resolved` to the person who raised it. No notification is sent when the raiser resolves their own blocker (agent's call).
- Resolving a blocker that is already resolved fails with `VALIDATION` (agent's call), so `resolved_by` is never overwritten.

## Across days

- A blocker stays open on its work item until it is resolved, however many days pass.
- Boards and EOD digests show every open blocker, whatever its date.
- On the board, a member's row shows the open blockers on work items assigned to that member.
- A plain member's board shows only the open blockers on their own items: assigned to them, or raised by them on an item they reported or that is unassigned. A blocker they raised on an item now assigned to someone else leaves their board, though they still see it on the item's page and can resolve it there as its raiser. See [project-board](../project-board/functionality.md) and [work-items](../work-items/functionality.md#who-sees-which-items-users-call-2026-12-10).
- On `/today`, an entry shows as blocked while its work item has an open blocker.
- Blockers on a deleted work item are no longer shown on the board or in digests.
- Planning the item again on later days does not change its blockers.

## Inputs

| Input | Type | Required | Constraints | Default |
|---|---|---|---|---|
| blocker.work_item_id | uuid | yes | item in the actor's project, not deleted | none |
| blocker.description | string | yes | 1-1 000 chars (agent's call) | none |

## Acceptance criteria

- [x] Raising a blocker on a work item creates a `blocker_raised` notification for every lead of that project, in the same request.
- [x] A project with no lead sends `blocker_raised` to the workspace's active admins; a blocker raised by the only lead notifies nobody.
- [x] A blocker raised at 20:00 UTC in an Asia/Kolkata workspace has `raised_on` set to the next day's local date.
- [x] A description of 1 001 characters gives `VALIDATION`.
- [x] A member who did not raise the blocker gets `NOT_FOUND` on Resolve; a lead can resolve it and the raiser is notified.
- [x] Resolving an already-resolved blocker gives `VALIDATION`.
