# Leave and holidays: functionality

Screens: [screens.md](screens.md). Tables: `leaves`, `holidays` in [data-model.md](../../architecture/data-model.md).

The goal is to stop false "no plan" and "not done" alerts for people who are not working.

## Leave

- Leave belongs to a user, with a date and a part: `full`, `am` or `pm`. One leave row per user per date.
- Members on **full-day** leave are left out of scheduled checks and are shown as "on leave" on the board.
- **Half-day** leave counts as a working day, so checks still apply.
- A leave date is a calendar date, read in each workspace's timezone (agent's call). This matters for users in several workspaces.

## Who can record or remove leave

| Who | For whom |
|---|---|
| Any user | themselves |
| Project lead | members of their projects (agent's call) |
| Workspace admin | members of their workspace (agent's call) |
| Super Admin | anyone |

- Proxy leave covers a member who is sick and cannot log in.
- **Removing leave (agent's call):** users remove their own leave for today or later dates. Leads and admins can remove any leave they could record, including past dates, to fix mistakes.
- Removing past leave changes the board and the 30-day summary for that date. It does not send or retract any alert.

## Holidays and working days

- Each workspace keeps its own holiday list and its own working days. See [workspaces-and-projects](../workspaces-and-projects/functionality.md).
- On a holiday or a non-working day, the scheduler sends nothing for that workspace.

## No retraction

Leave or a holiday added after an alert was sent does not retract the alert.

## Inputs

| Input | Type | Required | Constraints | Default |
|---|---|---|---|---|
| leave.date | date | yes | one row per user per date | none |
| leave.part | enum | yes | full, am, pm | full |
| holiday.date | date | yes | one row per workspace per date | none |
| holiday.name | string | yes | 1-100 chars | none |

## Edge cases

| Case | Expected behaviour |
|---|---|
| Holiday added after the digest was sent | No retraction |
| Leave recorded after `plan_missing` was sent | No retraction |
| Leave added twice for the same date | `CONFLICT` |
| Member tries to remove their own past leave | `NOT_FOUND`; a lead or admin can do it |
| Member tries to remove another member's leave | `NOT_FOUND` |

## Acceptance criteria

- [ ] On a holiday or a non-working day, `runDueChecks` sends nothing. Members on full-day leave are never listed.
- [ ] A lead can remove leave they can record for a member of their project, and a member trying to remove another member's leave gets `NOT_FOUND`.
