# Workspaces and projects: screens

Rules behind these screens: [functionality.md](functionality.md).

## App header (every page)

- The app logo and name, **Dinacharya**, link to `/today`. On the login and change-password screens the logo links to `/`.
- A **Today** link, and an **Admin** link to `/admin` shown only to the Super Admin. Added at the pilot deploy, because `/admin` was otherwise reachable only by typing the URL.
- The switcher and the user menu are menus: they close on an outside click, on Escape and after a choice. The user menu shows the user's name and email.
- Inside a project, a bar under the header shows the workspace and project and links to the project's **Board** and **Work items**.
- A workspace and project switcher. It lists the workspaces and projects the user belongs to. For the Super Admin, it lists every workspace in the organisation (agent's call).
- The notification bell. See [notifications](../notifications/screens.md).
- A user menu with change password, my leave and log out (agent's call).

## `/admin`: Workspaces section (Super Admin only)

- A list of workspaces with name, slug, timezone, number of projects and number of members. Each row links to that workspace's settings, `/w/[slug]/settings`.
- **Create workspace:** name, slug (filled from the name and editable until saved), timezone, working days, plan-due time and EOD-due time, with the defaults from [functionality.md](functionality.md#inputs). After saving, the slug is shown read-only.
- **Assign workspace admin:** pick an existing user, or create a WS admin account. Demote and remove are in the workspace admins section. See [users-and-auth](../users-and-auth/screens.md).

## `/w/[ws]/settings`: Projects tab (workspace admins)

- A list of projects with name, key, leads, member count and archived state.
- **Create project:** name and key (for example `WEB`).
- **Edit project:** change the name. The key is shown read-only.
- **Archive** and **Un-archive**.
- **Project members:** add users from the workspace, set each person's role (lead or member), and remove people. Removing keeps the person's past plans. To add someone new, create the account first in the Users tab.

## `/w/[ws]/settings`: Schedule tab (workspace admins)

Fields for timezone, working days, plan-due time and EOD-due time. Changes apply from the next scheduled check. The workspace name can be changed here. The slug is shown read-only.
