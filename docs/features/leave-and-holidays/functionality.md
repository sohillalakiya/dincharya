# Leave and holidays: functionality

Screens: [screens.md](screens.md). Tables: `leaves`, `holidays` in [data-model.md](../../architecture/data-model.md).

The goal is to stop false "no plan" and "not done" alerts for people who are not working.

## Leave

- Leave belongs to a user, with a date and a part: `full`, `am` or `pm`. One leave row per user per date.
- Members on **full-day** leave are left out of scheduled checks and are shown as "on leave" on the board. On their own `/today`, nothing is shown as overdue that day. The 30-day summary does not expect a plan from them that day.
- **Half-day** leave counts as a working day, so checks still apply. Before plan-due the board shows the member as on half-day leave; after it, a missing plan is "no plan" as for anyone, with a half-day mark.
- A plan or EOD that is submitted anyway on a leave day counts as submitted.
- Leave can be recorded for any date, past or future. Recording past leave changes the board and the 30-day summary for that date, as removing it does.
- A leave date is a calendar date, read in each workspace's timezone (agent's call). This matters for users in several workspaces.

## Who can record or remove leave

| Who | For whom |
|---|---|
| Any user | themselves |
| Project lead | members of their projects (agent's call) |
| Workspace admin | members of their workspace (agent's call) |
| Super Admin | anyone |

- Proxy leave covers a member who is sick and cannot log in.
- Anyone else gets `NOT_FOUND`, including a lead recording leave for someone who is not in any of their projects.
- **Removing leave (agent's call):** users remove their own leave for today or later dates. "Today" is the earliest local date across their workspaces. This holds for leads and admins too when the leave is their own. Leads and admins can remove any other person's leave they could record, including past dates, to fix mistakes.
- Removing past leave changes the board and the 30-day summary for that date. It does not send or retract any alert.

## Holidays and working days

- Each workspace keeps its own holiday list and its own working days. See [workspaces-and-projects](../workspaces-and-projects/functionality.md).
- Only workspace admins and the Super Admin add or remove holidays. Anyone else gets `NOT_FOUND`.
- A holiday or a non-working day has no due times. The scheduler runs no checks for that day, so it sends nothing for it.
- Nothing is late or missing on such a day: a plan or EOD submitted then is never late, and the board shows no "no plan" or "Missing EOD" (fixed 2026-12-06).
- Removing a holiday makes the date an ordinary day again: if it is a working day, plans and EODs are expected on it.
- Holidays and non-working days are skipped when finding the "previous working day" (for suggestions and yesterday's EOD) and the "next working day" (for the day lock).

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
| Holiday added twice for the same date in a workspace | `CONFLICT` |
| Lead records leave for a user in none of their projects | `NOT_FOUND` |
| Lead who is not a workspace admin adds or removes a holiday | `NOT_FOUND` |
| Member tries to remove their own past leave | `NOT_FOUND`; another person who is their lead or admin can do it |
| Member tries to remove another member's leave | `NOT_FOUND` |

## Acceptance criteria

- [x] On a holiday or a non-working day, `runDueChecks` sends nothing. Members on full-day leave are never listed.
- [x] A lead can remove leave they can record for a member of their project, and a member trying to remove another member's leave gets `NOT_FOUND`.
- [x] Adding leave for a date that already has leave gives `CONFLICT`.
- [x] Full-day leave recorded by a lead on a past date shows the member as on leave on that day's board and drops one expected day from their 30-day summary.
- [x] A holiday on a Friday makes Thursday the previous working day of the following Monday.
