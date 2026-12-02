# Blockers: functionality

Screens: [screens.md](screens.md). Table: `blockers` in [data-model.md](../../architecture/data-model.md).

## Raising a blocker

- A blocker belongs to a work item, not to one day's plan entry. It can be raised from a `/today` entry or from the work item page.
- Any project member can raise a blocker on a work item in their project.
- `raised_on` is the date in the workspace's timezone when the blocker is raised. The 30-day member summary counts blockers by this date.
- In the same transaction, every lead of the project gets a `blocker_raised` notification. Blockers alert at once, not at the end of the day.
- A project with no lead alerts the workspace admins instead (agent's call).

## Resolving a blocker

- Who can resolve: the member who raised it, the project's leads, workspace admins of the workspace, and the Super Admin.
- Resolving sets `resolved_at` and `resolved_by`, and sends `blocker_resolved` to the person who raised it.

## Across days

- A blocker stays open on its work item until it is resolved, however many days pass.
- Boards and EOD digests show every open blocker, whatever its date.
- On the board, a member's row shows the open blockers on work items assigned to that member.
- Planning the item again on later days does not change its blockers.

## Inputs

| Input | Type | Required | Constraints | Default |
|---|---|---|---|---|
| blocker.work_item_id | uuid | yes | item in the actor's project, not deleted | none |
| blocker.description | string | yes | 1-1 000 chars (agent's call) | none |

## Acceptance criteria

- [ ] Raising a blocker on a work item creates a `blocker_raised` notification for every lead of that project, in the same request.
