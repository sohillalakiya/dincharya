# Users and auth: screens

Rules behind these screens: [functionality.md](functionality.md).

## `/login`

- Fields: email, password. One "Log in" button.
- A wrong email or password shows one generic message, "Email or password is wrong", so the form does not reveal which accounts exist.
- Too many attempts show a "try again later" message (Better Auth rate limit).
- There is no sign-up link and no "forgot password" link. Admins create accounts and reset passwords.
- Log in keeps its spinner until Today replaces the page. Logging out lands here with a fresh form, never one still showing the last sign-in's spinner.

## `/change-password`

- Fields: current password, new password, confirm new password.
- Forced while `must_change_password` is set: after login, every other page redirects here.
- Also reachable from the user menu in the header for a voluntary change (agent's call).
- On success, the browser loads `/today` afresh (a full page load). A user sent here by a temporary password therefore lands on Today and is never bounced back here by the redirect the browser remembers from their login.
- Opening the page again shows an empty form.
- On a wide screen the calendar leaf beside the form runs the form's full height: its top level with the heading, its foot level with the button.

## `/admin`: Workspace admins section (Super Admin only)

- A list of workspace admins, grouped by workspace, with name, email and status.
- **Create WS admin account:** name, email, temporary password, and workspace. If the email already has an account, that account is made admin of the workspace instead.
- For each admin: **Reset password**, **Deactivate** or **Reactivate**, **Demote to member**, and **Remove from workspace**. See [workspaces-and-projects](../workspaces-and-projects/functionality.md#workspace-admins).
- The workspaces section of `/admin` is in [workspaces-and-projects](../workspaces-and-projects/screens.md).

## `/w/[ws]/settings/users`: Users tab (workspace admins)

The bare `/w/[ws]/settings` redirects here before anything renders, and every link to a workspace's settings points here directly.

- A list of workspace members with name, email, workspace role, projects and status (active or deactivated). Removed members are not listed.
- **Create user:** name, email, temporary password and **Role** (Member or Admin, Member by default). A "Generate" button fills in a random temporary password (agent's call). The password is shown once so the admin can pass it on, since the MVP sends no email.
- **Add existing user:** an email field with suggestions, and **Role** (Member by default). Typing two or more characters of a name or email lists matching accounts under the field (name, email, and a red Deactivated tag where it applies); picking one with the mouse or the arrow keys and Enter fills in the email. It links the account to this workspace, or restores a removed member. See [functionality.md](functionality.md#suggestions-when-adding-an-existing-user).
- For each user, in the row menu: **Make admin** (a plain member), **Make member** (an admin; Super Admin only), **Reset password**, **Deactivate** or **Reactivate**, and **Remove from workspace**. Only the actions the admin is allowed show. See [functionality.md](functionality.md#workspace-roles) and [functionality.md](functionality.md#reset-password).
- **Make admin** and **Make member** ask for confirmation. For a workspace admin, Make admin's confirmation says that only the Super Admin can make the person a member again.
- **Remove from workspace** asks for confirmation and lists the projects the person will leave.
- The other settings tabs are in [workspaces-and-projects](../workspaces-and-projects/screens.md) (Projects, Schedule), [work-items](../work-items/screens.md) (Tags) and [leave-and-holidays](../leave-and-holidays/screens.md) (Holidays).
