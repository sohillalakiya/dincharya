# Users and auth: functionality

Screens: [screens.md](screens.md). Shared rules: [auth-permissions.md](../../architecture/auth-permissions.md).

## Super Admin seed

- `pnpm db:seed` creates the organisation (`ORG_NAME`) and the first Super Admin (`SUPERADMIN_EMAIL`, `SUPERADMIN_PASSWORD`). It skips each one that already exists, so running it again changes nothing.
- The seeded Super Admin has `must_change_password` set.
- The app never seeds at start-up. See [configuration.md](../../architecture/configuration.md#pnpm-dbseed-rules).
- The seed creates only the first Super Admin. More are added on `/admin` (see [Super Admins](#super-admins-users-call-2026-12-08)).

## Super Admins (user's call, 2026-12-08)

- There can be more than one Super Admin. Only a Super Admin can add or remove one; anyone else gets `NOT_FOUND`.
- **Add:** name, email and temporary password. An account that already has that email (in this organisation) is made Super Admin, and keeps its password and its workspace and project roles. A new email gets a new account with the temporary password and `must_change_password`. Someone already a Super Admin gives `VALIDATION` "Already a Super Admin"; an email from another organisation gives `NOT_FOUND`.
- **Remove:** the person stays a user with their workspace and project roles, but loses Super Admin rights on their next page load.
  - Nobody can remove their own access (`VALIDATION` "You cannot change your own access").
  - The organisation always keeps at least one active (not deactivated) Super Admin: removing the last one gives `VALIDATION` "The last Super Admin can't be removed". Two Super Admins removing each other at the same moment cannot both succeed.
- A Super Admin can reset another Super Admin's password from `/admin`, so a locked-out one can get back in without the operator script.
- A Super Admin is two flags on the `user` row, always set and cleared together: the app's `is_super_admin` and Better Auth's admin-plugin `role = admin`. See `grantSuperAdmin` and `revokeSuperAdmin` in `src/server/services/users.ts`.

## Account creation

- There is no self sign-up.
- A Super Admin creates workspace admin accounts. Workspace admins create user accounts in their own workspace.
- Creating or adding a user picks their role in the workspace: Member (the default) or Admin. A workspace admin may choose Admin in their own workspace. See [Workspace roles](#workspace-roles).
- A new account gets a temporary password and `must_change_password`.
- Adding an email that already has an account links that account to the workspace. It never creates a second account, and never changes its password. If the person was removed from the workspace before, the membership is restored.
- Only accounts in the same organisation can be linked.

## Forced password change

While `must_change_password` is set, every app page redirects to `/change-password`, and every server action except the password change refuses with the same redirect. Changing the password clears the flag, and the browser then loads `/today` afresh.

The same form changes a password voluntarily. It needs the current password, and the new one must differ from it.

## Changing your own name (user's call, 2026-12-08)

- Everyone, whatever their role, can change their own display name on `/profile`. The name is trimmed and must be 1–100 characters; otherwise `VALIDATION` ("Name is required" / "Name is too long").
- The action takes only the new name and always renames the signed-in user, so nobody can rename someone else this way.
- The email can't be changed: it is the sign-in name, and nothing in the app edits it.
- The header reads the name fresh on every page, so the new name shows at once everywhere.

## Workspace roles

- A workspace membership is Admin or Member.
- **Make admin:** the Super Admin, or an admin of that workspace, can make a plain member an admin. It also happens when an admin creates or adds someone with Role: Admin.
- **Make member:** only the Super Admin can make an admin a member again, as only the Super Admin can remove an admin. Workspace admins cannot demote each other (agent's call).
- Nobody changes their own role.
- Asking for Member when adding someone who is already an active admin changes nothing: adding never demotes.

## Suggestions when adding an existing user

- Typing two or more characters in Add existing user lists up to 8 accounts whose name or email contains them, ordered by name.
- Only accounts in the same organisation are listed. People already active in this workspace are left out. People removed from it are listed, since adding them restores the membership. Deactivated accounts are listed with a Deactivated tag.
- Only someone who can add users to the workspace (its admins and the Super Admin) can search it.
- So a workspace admin sees the names and emails of everyone in the organisation who is not in their workspace (agent's call: the add form already accepts any email in the organisation).
- `%`, `_` and `\` match themselves, not any text.

## Reset password

- An admin sets a new temporary password, which sets `must_change_password` again.
- A Super Admin can reset anyone, including another Super Admin (from `/admin`).
- A workspace admin can reset only plain users (not admins) whose every workspace membership is in workspaces that admin administers. A user in no workspace can be reset only by the Super Admin.
- This limit stops an admin of workspace A from resetting the password of someone who is also in workspace B and then logging in as them there (agent's call, for security).
- A reset revokes the user's open sessions (agent's call), every AI assistant token they hold (2026-12-10), and every app they connected through OAuth (2026-12-11; see [mcp](../mcp/functionality.md#when-a-token-stops-working)).
- When no Super Admin can log in, an operator resets a password from a shell with `pnpm user:reset-password`. See [operations.md](../../operations.md#reset-a-password).

## Deactivation and reactivation

- Deactivation uses Better Auth ban. The user cannot log in, and their open sessions and AI assistant tokens stop working. Reactivation brings the tokens back, unless they expired. Apps they connected through OAuth are disconnected for good (2026-12-11): they must be connected again.
- Deactivated users are left out of scheduled checks. Their memberships, past plans and work items stay.
- Reactivation lifts the ban. The user logs in with their existing password and keeps their memberships. An admin can reset the password as well if needed (agent's call).
- The same limit as password reset applies to who can deactivate or reactivate whom. Nobody deactivates themselves.

## Removal from a workspace

- A workspace admin can remove a plain user from their workspace. The Super Admin can remove anyone.
- Removal is soft: it sets `removed_at` on the workspace membership and on every project membership in that workspace. Past plans and work items stay, and assigned items keep their assignee.
- The account stays active for the person's other workspaces. A user with no workspace left can still log in and sees the empty state on `/today`.
- Adding the person again by email restores the workspace membership. Project memberships are added again one by one.
- Removing or demoting a workspace admin is a Super Admin action. See [workspaces-and-projects](../workspaces-and-projects/functionality.md#workspace-admins).

## Password and login rules

- Password length: at least 10 (agent's call), at most 128.
- Login is rate-limited by Better Auth's built-in limiter, turned on in `src/server/auth.ts`: 3 sign-in attempts per 10 seconds per IP address. The count is kept in memory, so each server instance counts on its own.
- Without a session, every page except `/login` redirects to `/login`, server actions return `UNAUTHENTICATED` ("Your session has ended. Please log in again."), and `GET /api/notifications` returns 401.
- A deactivated user's session no longer counts: they are treated as logged out.

## Inputs

| Input | Type | Required | Constraints | Default |
|---|---|---|---|---|
| user.name | string | yes | 1-100 chars, trimmed | none |
| user.email | string | yes | valid email, stored lower-case, unique | none |
| user.temp_password | string | yes | 10-128 chars | none; the Generate button fills one in |
| current_password | string | yes | must match the account's password | none |
| new_password | string | yes | at least 10 chars, different from the current password | none |
| confirm | string | yes | same as new_password | none |

## Edge cases

| Case | Expected behaviour |
|---|---|
| Deactivated user tries to log in | Generic login error; no session |
| Deactivated user has an open session | The session stops working |
| Reactivating a user who is not deactivated | No change |
| Admin adds an email that already exists | Existing account is linked; no duplicate; password unchanged |
| Create user with an email that belongs to another organisation | `NOT_FOUND` |
| Add existing user with an email that has no account | `NOT_FOUND`, "No account with this email" |
| Admin adds an email that was removed from the workspace | The membership is restored as `member` with a new `joined_at` |
| Admin adds an email whose membership in this workspace is still active | No change; an active admin stays admin, never demoted to member |
| Admin adds an existing or new user with Role: Admin | They become an admin of this workspace; their other workspaces are untouched |
| WS admin tries Make member on an admin, or Make admin in another workspace or on the Super Admin | `NOT_FOUND` |
| Anyone tries to change their own role, or deactivate themselves | `VALIDATION`, "You cannot change your own access" |
| WS admin tries to reset, deactivate, reactivate or remove another WS admin or the Super Admin | `NOT_FOUND` |
| WS admin tries to reset a user who is also in another workspace | `NOT_FOUND` |
| WS admin tries to remove themselves from the workspace | `VALIDATION`, "You cannot remove yourself. Ask the Super Admin." |
| `pnpm db:seed` run a second time | No change; no second organisation or Super Admin |
| Wrong current password on Change password | `VALIDATION`, "Current password is incorrect" |
| New password and confirmation differ | `VALIDATION`, "Passwords do not match" |
| New password same as the current one | `VALIDATION`, "New password must be different from the current password" |
| Too many login attempts | "Too many attempts. Try again later." |
| Super Admin adds someone who is already a Super Admin | `VALIDATION`, "Already a Super Admin" |
| Super Admin adds an email from another organisation | `NOT_FOUND` |
| Super Admin tries to remove their own Super Admin access | `VALIDATION`, "You cannot change your own access" |
| Super Admin removes the last active Super Admin | `VALIDATION`, "The last Super Admin can't be removed" |
| Remove Super Admin on someone who is not one | `NOT_FOUND` |
| Anyone else tries to add, remove or list Super Admins | `NOT_FOUND` |
| Empty or over-long name on `/profile` | `VALIDATION`, "Name is required" or "Name is too long"; the name is unchanged |

## Acceptance criteria

- [x] Running `pnpm db:seed` twice with `ORG_NAME`, `SUPERADMIN_EMAIL` and `SUPERADMIN_PASSWORD` set leaves exactly one organisation and one Super Admin, flagged to change the password.
- [x] A user created by an admin must change the temporary password before any other page loads.
- [x] A WS admin can create a user, who then appears as a member of that workspace. Adding an existing email links the existing account instead of creating a second one.
- [x] Create user and Add existing user default the role to Member; choosing Admin makes the person an admin of the workspace.
- [x] A WS admin can make a plain member of their workspace an admin; only the Super Admin can make an admin a member.
- [x] Add existing user suggests org accounts by name or email, leaving out people already active in the workspace.
- [x] After changing a temporary password, the user lands on Today.
- [x] A WS admin cannot reset the password of, or deactivate, a WS admin, the Super Admin, or a user who also belongs to a workspace they do not administer (`NOT_FOUND`).
- [x] A deactivated user cannot log in, and their open sessions stop working.
- [x] A reactivated user can log in again with their existing password, and still has their workspace and project memberships.
- [x] A user removed from a workspace no longer sees it in the switcher, is left out of its checks, and opening its pages returns `NOT_FOUND`. Their past plans still show on the board for earlier dates.
- [x] A Super Admin can make an existing account a Super Admin (its password and roles unchanged) or create a new one that must change its temporary password. A workspace admin can't (`NOT_FOUND`).
- [x] Removing a Super Admin clears both flags and keeps their workspace roles. Nobody can remove themselves, the last active Super Admin can't be removed, and two Super Admins removing each other at once leave one of them.
- [x] One Super Admin can reset another's password.
- [x] A password reset revokes the person's AI assistant tokens; deactivation blocks them. Both disconnect the person's OAuth apps.
- [x] Anyone can change their own name on `/profile`. The name is trimmed, the email is unchanged, and an empty or over-long name fails with `VALIDATION`.
