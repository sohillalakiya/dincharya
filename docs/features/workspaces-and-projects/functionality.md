# Workspaces and projects: functionality

Screens: [screens.md](screens.md). Shared rules: [auth-permissions.md](../../architecture/auth-permissions.md), [data-model.md](../../architecture/data-model.md).

## Hierarchy

- Organisation -> workspaces -> projects -> members.
- The Super Admin creates workspaces and assigns workspace admins.
- Workspace admins create projects and assign users and leads to projects.

## Workspace slug

- Each workspace has a slug, used in its URLs: `/w/[slug]/...`.
- Rules: lower-case letters, digits and `-`, 2-40 characters, unique within the organisation.
- The create form fills the slug from the name (`Web Team` -> `web-team`). The Super Admin can edit it before saving. A slug that is already used gives `CONFLICT`.
- The slug cannot change after creation, so links stored in notifications stay valid (agent's call). Renaming the workspace does not change the slug.

## Workspace admins

- The Super Admin assigns a workspace admin by picking an existing user or creating an account. See [users-and-auth](../users-and-auth/screens.md).
- The Super Admin can **demote** an admin to a plain member of the workspace, or **remove** them from the workspace (soft remove, as for any member).
- A workspace admin cannot remove or demote another admin (agent's call).
- A workspace admin can make a plain member of their workspace an admin, from the member's row menu (Make admin) or by choosing Role: Admin when creating or adding the user. The role defaults to Member. Only the Super Admin can make an admin a member again.
- A workspace can be left without an admin. The Super Admin then manages it.

## Memberships

- A user can belong to several workspaces and several projects at the same time.
- The role is per membership: one user can be a lead in project A and a member in project B.
- Adding a user to a project also adds them to that project's workspace as a member, or restores a removed workspace membership.
- A project can have one or more leads. Leads receive that project's alerts. See [notifications](../notifications/functionality.md).
- **Leads are participants:** a lead posts plans and EOD updates for the project, and is checked and listed like any member.
- A workspace admin can see every board in the workspace, but gets no alerts unless they are also a lead (or the project has no lead). A workspace admin who is not in a project is not expected to post plans for it.
- **Membership history:** each membership has `joined_at` and `removed_at`. Removing a member sets `removed_at`. The row and the member's past plans stay. Adding the person again clears `removed_at` and sets a new `joined_at`.
- Checks, the board and the 30-day summary treat a person as a member only on dates inside their membership period. See [data-model.md](../../architecture/data-model.md#calculated-values).

## Workspace schedule

Each workspace has its own timezone, working days, plan-due time and EOD-due time. The scheduler uses them for every project in the workspace. See [scheduler.md](../../architecture/scheduler.md).

## Projects

- The project key is 2-6 upper-case letters and unique within the workspace. It prefixes work item numbers (`WEB-12`).
- The key cannot change after creation, because it is in work item numbers and stored links (agent's call). The project name can be changed.
- `next_item_number` starts at 1.
- Archived projects are hidden from `/today` and skipped by scheduled checks. Their boards and work items stay readable (agent's call).
- **Un-archive** clears `archived_at`. The project shows on `/today` again and is checked from the next scheduled run.

## Inputs

| Input | Type | Required | Constraints | Default |
|---|---|---|---|---|
| workspace.name | string | yes | 1-100 chars | none |
| workspace.slug | string | yes | lower-case letters, digits and `-`, 2-40 chars, unique per organisation; set at creation only | filled from the name |
| workspace.timezone | string | yes | valid IANA name | Asia/Kolkata (agent's call) |
| workspace.plan_due_time, eod_due_time | time | yes | plan-due before EOD-due | 10:30, 19:00 |
| workspace.working_days | int[] | yes | values 1-7, at least one | Mon-Fri |
| project.name | string | yes | 1-100 chars | none |
| project.key | string | yes | 2-6 upper-case letters, unique per workspace; set at creation only | none |
| project_member.role | enum | yes | lead, member | member |

## Edge cases

| Case | Expected behaviour |
|---|---|
| Member removed from a project mid-day | Past plans are kept; the member is left out of checks from the removal date on; the board shows them on earlier dates and on any date they have a plan |
| Removed member added again | Membership restored with a new `joined_at`; checked again from that date |
| Workspace timezone changed | Applies from the next tick, using the new local date |
| Workspace slug already used | `CONFLICT` |
| Project key already used in the workspace | `CONFLICT` |
| Project with no lead | Its alerts go to the workspace admins (agent's call) |
| Archived project un-archived | Back on `/today` and in checks from the next run |

## Acceptance criteria

- [x] A WS admin can create a project and assign a lead; a member trying the same gets `NOT_FOUND`.
- [x] A workspace created with the name `Web Team` gets the slug `web-team`, its pages load at `/w/web-team/...`, and no action can change the slug afterwards.
- [x] A member removed from a project is left out of scheduled checks and of the board for dates after `removed_at`, their earlier plans still show on earlier dates, and adding them again restores the membership.
- [x] A WS admin can rename and un-archive a project. After un-archiving, the project shows on `/today` again and the next run checks it.
- [x] The Super Admin can demote a WS admin to member. The demoted user loses access to workspace settings (`NOT_FOUND`) but keeps their project memberships.
