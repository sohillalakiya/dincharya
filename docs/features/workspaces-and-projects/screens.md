# Workspaces and projects: screens

Rules behind these screens: [functionality.md](functionality.md).

## App header (every page)

- The app logo and name, **Dinacharya**, link to `/today`. On the login and change-password screens the logo links to `/`.
- A **Today** link (hidden on a phone, where the logo does the same), and an **Admin** link to `/admin` shown only to Super Admins. Added at the pilot deploy, because `/admin` was otherwise reachable only by typing the URL.
- A **Settings** link (a gear icon on a phone) to the workspace's settings, beside the switcher. Inside a workspace it shows when you manage that workspace. Elsewhere (Today, My leave) it shows when you manage exactly one workspace. Added on 2026-12-05, because a workspace admin found settings only inside the switcher menu. The switcher keeps its own Settings item under each workspace you manage.
- A thin saffron **progress line** along the bottom of the header runs while a change saves, and from a click on a link until the next page shows. It covers changes with no button of their own to spin (a select, a checkbox, a note saved on blur). Screen readers hear "Saving…" for a save. With reduced motion the line holds still.
- The switcher and the user menu are menus: they close on an outside click, on Escape and after a choice. The user menu shows the user's name and email.
- Inside a project, a bar under the header shows **Back**, the workspace and project (an "archived" mark on an archived one), and links to the project's **Board** and **Work items**.
- A workspace and project switcher, named after the workspace you are in. It lists the workspaces and projects the user belongs to, each project linking to its project page. For the Super Admin, it lists every workspace in the organisation (agent's call). Workspace admins and the Super Admin see every project in a workspace they manage, archived ones marked "archived".
- The notification bell. See [notifications](../notifications/screens.md).
- A user menu with the user's initials (and name on a wide screen): profile, my leave, change password, a theme choice (Light, Dark or System) and log out (agent's call). Log out shows "Logging out…" with a spinner as soon as it is clicked, then loads `/login` afresh. That one full page load drops every page the person had cached in the browser, and Back cannot return to a signed-in page.

## Back and loading (every app page)

- **Back** sits at the left of the project bar on every project page, and above the heading on Settings (every tab), `/admin`, `/leave` and `/profile`. Today is the home page and has none.
- Back returns to the page you came from in this app. If you opened the page directly (a fresh tab, a pasted link, just after logging in), it goes up a level instead: a work item to the work items list, the Board or Work items to the project, the project to Today, and Settings, Admin, My leave and Profile to Today.
- Every page change shows a loading screen shaped like the page it is opening (a title, then ruled lines; no boxes), under the header and the project bar, which stay in place. The Board, a work item and the settings tabs have their own shapes; the project page and the work items list have theirs; every other page uses the app's general one.
- Buttons keep their spinner until the page shows the change, not just until the server replies.

## `/admin`: Workspaces section (Super Admin only)

- A list of workspaces with name, slug, timezone, number of projects and number of members, under a count of workspaces. Each name links to that workspace's settings, `/w/[slug]/settings/users`.
- **New workspace:** name, slug (filled from the name until edited by hand, and editable until saved), timezone, working days, plan-due time and EOD-due time, with the defaults from [functionality.md](functionality.md#inputs). After saving, the form clears; the slug is shown read-only on the workspace's Schedule tab.
- **Add a workspace admin:** workspace, name, email and temporary password. An existing account with that email is made an admin; a new email gets a new account. Demote and remove are in the **Workspace admins** section. See [users-and-auth](../users-and-auth/screens.md).
- The **Super Admins** and **Add a Super Admin** sections come last. See [users-and-auth](../users-and-auth/screens.md#admin-super-admins-section-super-admin-only).

## `/w/[ws]/p/[key]`: project page

The project's name and key, and two links: **Board** (each member's day, open blockers, items over estimate and a summary over a date range) and **Work items**. See [project-board](../project-board/screens.md) and [work-items](../work-items/screens.md).

## `/w/[ws]/settings`: workspace settings (workspace admins)

- Only WS admins of the workspace and the Super Admin can open it; anyone else gets a not-found page. `/w/[ws]/settings` opens the Users tab.
- The heading shows the workspace name and its slug, then the tabs: Users, Projects, Schedule, Tags and Holidays. Users is in [users-and-auth](../users-and-auth/screens.md), Tags in [work-items](../work-items/screens.md), Holidays in [leave-and-holidays](../leave-and-holidays/screens.md).

## `/w/[ws]/settings`: Projects tab (workspace admins)

- A list of projects with key, name, leads ("No lead" when none), member count and status (Active or Archived).
- **Create project:** project name and project key (for example `WEB`). The key is upper-cased as you type.
- Each row has a **Members** button and a ⋯ menu with **Rename** (edit the name in place; the key never changes) and **Archive** or **Un-archive** (no confirmation, since it can be undone).

## `/w/[ws]/settings/projects/[key]`: project members (workspace admins)

- A list of the project's members with name, email, role (Lead or Member) and joined date. An "Archived" mark shows on an archived project.
- Each row has a ⋯ menu with **Make lead** or **Make member**, and **Remove**, which asks first. Removing keeps the person's past plans.
- **Add member:** pick a user from the workspace's active members who are not in the project yet, and a role (Member by default). To add someone new, create the account first in the Users tab.

## `/w/[ws]/settings`: Schedule tab (workspace admins)

Fields for the workspace name, timezone, working days, plan-due time and EOD-due time. The slug is shown read-only. Changes apply from the next scheduled check.
