# Authentication and permissions

## Authentication

- **Library:** Better Auth 1.6.x, with email and password and sessions stored in Postgres. Its admin plugin is used to create users, set passwords, and ban and unban users. The config is in `src/server/auth.ts`.
- **No self sign-up** (`disableSignUp`). Admins create every account. See [users-and-auth](../features/users-and-auth/functionality.md).
- **Temporary passwords:** a new or reset account has `must_change_password` set. Every app page sends the user to `/change-password` until the password is changed, and server actions refuse with the same redirect.
- **Password rule:** minimum length 10 (agent's call).
- **Rate limit:** Better Auth's built-in rate limiter, turned on explicitly (`rateLimit.enabled`), so it also applies outside production.
- **Session checks:** `src/proxy.ts` sends a request with no session cookie to `/login` (a cookie check only). Pages call `requireActor()`, which redirects to `/login` without a valid session and to `/change-password` while one is due. Server actions go through `defineAction`, which returns `UNAUTHENTICATED` without a session. See [error-handling.md](error-handling.md).
- **Deactivation:** uses Better Auth ban. The user cannot log in, and their open sessions are revoked. A banned user also gets no actor, even with a live session. Reactivation lifts the ban.
- **No email in the MVP,** so there are no invite or reset emails. An admin resets passwords.

## Authorization

- One module, `src/server/authz.ts`, exposes `can(actor, action, resource)` and `assertCan()`. The services behind the server actions call `assertCan()` before changing anything.
- The actor (`src/server/session.ts`) carries the user's active workspace and project roles (`removed_at` not set).
- Every query filters by `org_id` and by the actor's active membership (`removed_at` not set).
- A resource outside the actor's scope returns `NOT_FOUND`, not `FORBIDDEN`, so its existence does not leak.

## Roles

| Role | Scope | Stored in |
|---|---|---|
| Super Admin | whole organisation | `user.is_super_admin` |
| Workspace admin | one workspace | `workspace_members.role = admin` |
| Project lead | one project | `project_members.role = lead` |
| Member | one project | `project_members.role = member` |

- Roles are per membership. One user can be a workspace admin in one workspace, a lead in one project and a member in another.
- A lead is also a participant: a lead posts plans and EOD updates and is checked like any member.

## Permission matrix

| Action | Super Admin | WS admin | Lead | Member |
|---|---|---|---|---|
| Create workspace; create WS admin accounts for any workspace (`/admin`); demote or remove a WS admin | yes | no | no | no |
| Add or remove a Super Admin (`superAdmin.manage`; not yourself, never the last active one) | yes | no | no | no |
| Create user accounts; add existing user by email; assign users and leads to projects | yes | own WS | no | no |
| Reset password, deactivate or reactivate a user | yes | only plain users whose every membership is in workspaces they administer | no | no |
| Remove a user from a workspace | yes | own WS, plain users only | no | no |
| Make a plain member a workspace admin (row menu, or Role: Admin when creating or adding a user) | yes | own WS, plain users only | no | no |
| WS schedule; create, rename, archive and un-archive projects; project members and leads; holidays | yes | own WS | no | no |
| View project board, for any date and member | yes | own WS | own project | own project, own row and items only (read-only) |
| View 30-day member summary | all rows | all rows, own WS | all rows, own project | own row only |
| See work items (list, item page) | yes | own WS | any in project | any in own project (user's call, 2026-12-10) |
| Own plan, EOD (submitted once, final) and leave | yes | yes | yes | yes |
| Change own name (`/profile`; the email cannot be changed) | yes | yes | yes | yes |
| Make, list and revoke own AI assistant tokens (`/profile`); nobody manages anyone else's | yes | yes | yes | yes |
| Raise a blocker on a work item | yes | own WS | own project | own project |
| Resolve blocker | yes | own WS | own project | own blocker |
| Create work item; add comment or progress note | yes | own WS | own project | own project |
| Plan a work item in my daily plan | own or unassigned items | own or unassigned items | own or unassigned items | own or unassigned items |
| Change work item status (in progress, done, reopen) or assignee (including self-assign) | yes | own WS | own project | items I reported or am assigned to, or unassigned ones |
| Edit work item title, description, type, priority; cancel or un-cancel | yes | own WS | any in project | own items only |
| Re-estimate a work item | yes | own WS | any in project | items I reported or am assigned to |
| Delete a work item, planned or not | yes | own WS | any in project | items they reported only |
| Delete a comment or progress note | yes | own WS | any in project | own notes only |
| Add or remove tags on a work item (creating a new tag by name) | yes | own WS | own project | items I reported or am assigned to, or unassigned ones; any when creating an item |
| Rename, recolour or delete workspace tags | yes | own WS | no | no |
| Record or remove leave for another user | yes | own WS members | own project members | no |

"Own items" for a member means items they reported.

## Notes

- User management follows the user's rule. The Super Admin creates workspaces and workspace admins. Workspace admins create users and projects, and assign users to projects.
- The password-reset limit is an agent's call for security. Without it, an admin of workspace A could reset the password of someone who also belongs to workspace B, and then log in as them there. Reactivation and removal from a workspace follow the same idea: a WS admin manages only plain users.
- The status, assignee and proxy-leave rows are agent's calls from the builder check.
- The work item rows (plan own or unassigned items, re-estimate, delete planned or not, permanent overrun notes) come from the "work items first" change. See [work-items](../features/work-items/functionality.md).
- On the project board, members see only their own plans, EOD updates, over-estimate items and blockers; leads, workspace admins and the Super Admin see everyone's (user's call, 2026-12-07, replacing the earlier two-way visibility).
- The reactivate, demote, remove, un-archive, un-cancel and remove-leave rows were added by the readiness review (agent's calls).
- Making a plain member a workspace admin (`workspaceMember.promote`) was added on 2026-12-05. Making an admin a member again stays with the Super Admin, so workspace admins cannot demote each other. See [decisions.md](decisions.md).
- `can()` returns yes for the Super Admin on every action. Rules that bind the Super Admin too, such as planning only own or unassigned items, are checked in the service instead.
- A work item created from Today and not yet in a submitted plan is private to its creator, the Super Admin included (`visibleWorkItem` in `src/server/work-item-visibility.ts`, applied in the queries and in `loadWorkItemForActor`, so acting on it gives `NOT_FOUND`). See [work-items](../features/work-items/functionality.md#private-until-submitted-users-call-2026-12-07).
- Everyone in a project sees every shared work item in it (user's call, 2026-12-10, replacing the 2026-12-08 own-items-only rule for plain members). `visibleWorkItem` limits items to the actor's own projects (or their admin workspaces'), and every query and per-item action (`loadWorkItemForActor`) applies it, so an item elsewhere gives `NOT_FOUND`. On someone else's item a plain member may comment and raise a blocker only: `workItem.changeStatus`, `workItem.assign` and `workItem.tag` take the `workItem` resource and allow a member only on items they reported, are assigned to, or that are unassigned (`actsOnWorkItem` in `src/server/authz.ts`). `workItem.tag` also takes the `project` resource, for tags given when creating an item. The board's member view keeps the old own-items rule through `ownWorkItem`. See [work-items](../features/work-items/functionality.md#who-sees-which-items-users-call-2026-12-10).
- There can be several Super Admins (user's call, 2026-12-08). Each carries both `user.is_super_admin` and Better Auth's `role = admin`, set and cleared together by `grantSuperAdmin` and `revokeSuperAdmin`.
- Changing your own name (`updateMyName` in `src/server/actions/auth.ts`) is not a `can()` action. Its input has no user id, so it only ever changes the actor's own row.
- AI assistant tokens (2026-12-10) are not `can()` actions either: `createApiToken`, `listMyApiTokens` and `revokeApiToken` (`src/server/services/api-tokens.ts`) work only on the actor's own rows, and another person's token gives `NOT_FOUND`. A token adds no rights: `resolveTokenActor` (`src/server/api-token-auth.ts`) turns it into its owner's `Actor` through `loadActor`, so every permission check and visibility rule applies unchanged. It refuses a revoked or expired token, a deactivated owner and an owner who must change a temporary password. Apps connected through OAuth (2026-12-11, `ISSUES.md` M2, `@better-auth/oauth-provider`) work the same way: `resolveOAuthActor` (`src/server/oauth-token-auth.ts`) turns a `dca_` access token into its owner's `Actor`, with the same refusals plus a disabled app, a missing `mcp` scope and a missing consent; `listConnectedApps` and `disconnectApp` (`src/server/services/oauth-grants.ts`) work only on the actor's own consents. An admin password reset and a deactivation remove every grant (`revokeAllOAuthGrants`), since refreshing a token needs no session. The MCP tools (`src/server/mcp/`) call the same queries and services as the pages and actions, so there is no separate permission layer to keep in step. See [mcp](../features/mcp/functionality.md).
- Board visibility is not a `can()` action. `canSeeWholeBoard` in `src/server/board/states.ts` decides it for both board tabs and for the leave controls on member rows.
- Pages hide controls the actor cannot use (`src/server/work-item-permissions.ts`, built on `can()`). The server still checks every action.
