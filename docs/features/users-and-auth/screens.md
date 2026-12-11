# Users and auth: screens

Rules behind these screens: [functionality.md](functionality.md).

## `/login`

- "Use the email and password your admin gave you." Fields: email, password (with a show/hide toggle). One "Log in" button.
- A wrong email or password shows one generic message, "Email or password is wrong", so the form does not reveal which accounts exist. A deactivated account gets the same message.
- Too many attempts show "Too many attempts. Try again later." (Better Auth rate limit).
- There is no sign-up link and no "forgot password" link. Admins create accounts and reset passwords.
- Reached from an AI app's sign-in (OAuth, 2026-12-11), logging in carries on with that sign-in, to the consent page or back to the app, instead of opening Today. If that sign-in link is over 10 minutes old or was altered, the form says "This sign-in link has expired. Start connecting again from the app."
- Log in keeps its spinner until Today replaces the page. Logging out lands here with a fresh form, never one still showing the last sign-in's spinner.

## `/change-password`

- Fields: current password, new password ("At least 10 characters."), confirm new password, each with a show/hide toggle. One "Change password" button.
- Forced while `must_change_password` is set: after login, every other page redirects here. The page then says "You're using a temporary password. Choose your own to continue."
- Errors show under the form: "Current password is incorrect", "Passwords do not match", "New password must be different from the current password".
- Also reachable from the user menu in the header for a voluntary change (agent's call).
- On success, the browser loads `/today` afresh (a full page load). A user sent here by a temporary password therefore lands on Today and is never bounced back here by the redirect the browser remembers from their login.
- Coming back to the page never shows the form still submitting.
- On a wide screen the calendar leaf beside the form runs the form's full height: its top level with the heading, its foot level with the button.

## `/profile`: your own details (user's call, 2026-12-08)

- Reached from **Profile** in the user menu in the header, above **My leave**. Titled "Profile", with a Back button.
- **Name:** editable, with **Save**. Saving shows a "Name updated" toast, and the header's name and initials change at once.
- **Email:** shown greyed out, with the hint that it can't be changed.
- Rules: [functionality.md](functionality.md#changing-your-own-name-users-call-2026-12-08).
- **AI assistant access** (2026-12-10): below the details, the person's tokens for AI assistants, with **New token** and **Revoke**, and their Recent activity (2026-12-11). See [mcp](../mcp/screens.md).

## `/admin`: Workspace admins section (Super Admin only)

- A list of workspace admins, grouped by workspace, with name, email and status (Active or Deactivated, plus "Password change pending" while a temporary password is unchanged).
- **Add a workspace admin:** workspace, name, email and temporary password (with **Generate**), then **Make workspace admin**. If the email already has an account, that account is made admin of the workspace instead and its password is left unchanged. With no workspaces yet, the form asks to create one first.
- For each admin, in the row menu: **Reset password** (an inline form with **Generate**), **Deactivate** or **Reactivate**, **Demote to member**, and **Remove from workspace**. Deactivate, Demote and Remove ask for confirmation. See [workspaces-and-projects](../workspaces-and-projects/functionality.md#workspace-admins).
- The workspaces section of `/admin` is in [workspaces-and-projects](../workspaces-and-projects/screens.md).

## `/admin`: Super Admins section (Super Admin only)

User's call, 2026-12-08. Rules: [functionality.md](functionality.md#super-admins-users-call-2026-12-08).
- A list of the organisation's Super Admins with name, email and status (Active or Deactivated, plus "Password change pending"). The viewer's own row has a "You" tag and no actions.
- For each other Super Admin, in the row menu: **Reset password** (an inline form with **Generate**; the new password is shown once) and **Remove Super Admin**. Remove asks for confirmation, saying the person keeps their account and workspace and project roles.
- **Add a Super Admin:** name, email and temporary password (with **Generate**), then **Make Super Admin**. A new account shows the toast "Super Admin added". If the email already has an account, that account is made Super Admin and its password is left unchanged; the toast then names them ("Nora is now a Super Admin"). The section says that a Super Admin can do everything, in every workspace.

## `/w/[ws]/settings/users`: Users tab (workspace admins)

The bare `/w/[ws]/settings` redirects here before anything renders, and every link to a workspace's settings points here directly.

- A list of workspace members with name, email, workspace role, projects and status (Active or Deactivated, plus "Password change pending" while a temporary password is unchanged), under a count such as "5 people in this workspace, 4 active." Removed members are not listed.
- **Pages** (user's call, 2026-12-08): the same pager as the Work items list, 10 people a page by default, with **Rows per page** (10, 25 or 50, kept in the URL as `?size=`). The count above still counts everyone.
- **Create user:** name, email, temporary password and **Role** (Member or Admin, Member by default). A "Generate" button fills in a random temporary password (agent's call). The password is shown once, with a Copy button, so the admin can pass it on, since the MVP sends no email. If the email already has an account, it is linked instead and the form says "Existing account linked; password unchanged."
- **Add existing user:** an email field with suggestions, and **Role** (Member by default). Typing two or more characters of a name or email lists matching accounts under the field (name, email, and a red Deactivated tag where it applies); picking one with the mouse or the arrow keys and Enter fills in the email. It links the account to this workspace, or restores a removed member. See [functionality.md](functionality.md#suggestions-when-adding-an-existing-user).
- For each user, in the row menu: **Make admin** (a plain member), **Make member** (an admin; Super Admin only), **Reset password**, **Deactivate** or **Reactivate**, and **Remove from workspace**. Only the actions the admin is allowed show. See [functionality.md](functionality.md#workspace-roles) and [functionality.md](functionality.md#reset-password).
- **Reset password** opens a dialog: a new password with **Generate**, then **Set password**. The dialog then shows the password once, with a Copy button.
- **Deactivate** asks for confirmation. **Reactivate** does not.
- **Make admin** and **Make member** ask for confirmation. For a workspace admin, Make admin's confirmation says that only the Super Admin can make the person a member again.
- **Remove from workspace** asks for confirmation and lists the projects the person will leave.
- The other settings tabs are in [workspaces-and-projects](../workspaces-and-projects/screens.md) (Projects, Schedule), [work-items](../work-items/screens.md) (Tags) and [leave-and-holidays](../leave-and-holidays/screens.md) (Holidays).
