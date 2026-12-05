# Workspaces and projects: screens

Rules behind these screens: [functionality.md](functionality.md).

## App header (every page)

- The app logo and name, **Dinacharya**, link to `/today`. On the login and change-password screens the logo links to `/`.
- A **Today** link, and an **Admin** link to `/admin` shown only to the Super Admin. Added at the pilot deploy, because `/admin` was otherwise reachable only by typing the URL.
- A **Settings** link (a gear icon on a phone) to the workspace's settings, beside the switcher. Inside a workspace it shows when you manage that workspace. Elsewhere (Today, My leave) it shows when you manage exactly one workspace. Added on 2026-12-05, because a workspace admin found settings only inside the switcher menu. The switcher keeps its own Settings item under each workspace you manage.
- A thin saffron **progress line** along the bottom of the header runs while a change saves, and from a click on a link until the next page shows. It covers changes with no button of their own to spin (a select, a checkbox, a note saved on blur). Screen readers hear "Saving…" for a save. With reduced motion the line holds still.
- The switcher and the user menu are menus: they close on an outside click, on Escape and after a choice. The user menu shows the user's name and email.
- Inside a project, a bar under the header shows **Back**, the workspace and project, and links to the project's **Board** and **Work items**.
- A workspace and project switcher. It lists the workspaces and projects the user belongs to. For the Super Admin, it lists every workspace in the organisation (agent's call).
- The notification bell. See [notifications](../notifications/screens.md).
- A user menu with change password, my leave and log out (agent's call). Log out shows "Logging out…" with a spinner as soon as it is clicked, then loads `/login` afresh. That one full page load drops every page the person had cached in the browser, and Back cannot return to a signed-in page.

## Back and loading (every app page)

- **Back** sits at the left of the project bar on every project page, and above the heading on Settings (every tab), `/admin` and `/leave`. Today is the home page and has none.
- Back returns to the page you came from in this app. If you opened the page directly (a fresh tab, a pasted link, just after logging in), it goes up a level instead: a work item to the work items list, the Board or Work items to the project, the project to Today, and Settings, Admin and My leave to Today.
- Every page change shows a loading screen shaped like the page it is opening (a title, then ruled lines; no boxes), under the header and the project bar, which stay in place. The Board, a work item and the settings tabs have their own shapes; the project page and the work items list have theirs; every other page uses the app's general one.
- Buttons keep their spinner until the page shows the change, not just until the server replies.

## `/admin`: Workspaces section (Super Admin only)

- A list of workspaces with name, slug, timezone, number of projects and number of members. Each row links to that workspace's settings, `/w/[slug]/settings/users`.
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
