# Users and auth: screens

Rules behind these screens: [functionality.md](functionality.md).

## `/login`

- Fields: email, password. One "Log in" button.
- A wrong email or password shows one generic message, "Email or password is wrong", so the form does not reveal which accounts exist.
- Too many attempts show a "try again later" message (Better Auth rate limit).
- There is no sign-up link and no "forgot password" link. Admins create accounts and reset passwords.

## `/change-password`

- Fields: current password, new password, confirm new password.
- Forced while `must_change_password` is set: after login, every other page redirects here.
- Also reachable from the user menu in the header for a voluntary change (agent's call).
- On success, the user goes to `/today`.

## `/admin`: Workspace admins section (Super Admin only)

- A list of workspace admins, grouped by workspace, with name, email and status.
- **Create WS admin account:** name, email, temporary password, and workspace. If the email already has an account, that account is made admin of the workspace instead.
- For each admin: **Reset password**, **Deactivate** or **Reactivate**, **Demote to member**, and **Remove from workspace**. See [workspaces-and-projects](../workspaces-and-projects/functionality.md#workspace-admins).
- The workspaces section of `/admin` is in [workspaces-and-projects](../workspaces-and-projects/screens.md).

## `/w/[ws]/settings`: Users tab (workspace admins)

- A list of workspace members with name, email, workspace role, projects and status (active or deactivated). Removed members are not listed.
- **Create user:** name, email and temporary password. A "Generate" button fills in a random temporary password (agent's call). The password is shown once so the admin can pass it on, since the MVP sends no email.
- **Add existing user by email:** links an existing account to this workspace, or restores a removed member.
- For each user: **Reset password**, **Deactivate** or **Reactivate**, and **Remove from workspace**. These buttons appear only for users the admin is allowed to manage. See [functionality.md](functionality.md#reset-password).
- **Remove from workspace** asks for confirmation and lists the projects the person will leave.
- The other settings tabs are in [workspaces-and-projects](../workspaces-and-projects/screens.md) (Projects, Schedule), [work-items](../work-items/screens.md) (Tags) and [leave-and-holidays](../leave-and-holidays/screens.md) (Holidays).
