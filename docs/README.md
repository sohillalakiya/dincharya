# Dinacharya: docs

Dinacharya (दिनचर्या, "daily routine") is an internal web portal for daily work tracking.
- **Work items first:** every activity starts as a work item (Task, Bug, Feature, Improvement, Research or Support), created with a description and an estimate in days.
- **Daily cycle:** each morning, members pick the work items they will work on. At the end of the day, they post an update on each one.
- **Leads:** blockers reach the project lead at once. Leads get a digest when plans or updates are missing, work is not done, or a work item runs over its estimate. On the project board, leads and workspace admins can see who did what on any date. A member sees only their own row, and only their own and unassigned work items.

Status: design approved on 2026-12-02 and changed the same day to "work items first". A readiness review on 2026-12-02 fixed contradictions and recorded the owner's hosting and repository decisions. The app is built: sprints 1 to 9 are merged, and sprint 10 deployed the pilot on 2026-12-05 (see [sprints/README.md](sprints/README.md) for what remains). Changes since then (PRs #11 to #18: the Calendar Leaf redesign, workspace roles, tags and priority in Today's new-item pop-up, board filters, no late marks on days off, deleting planned work items, a member-only board, and reopening an emptied plan), and PRs #20 to #27 (Today items private until submitted, Today search as you type, Edit and Edit tags in the Work items row menu and tags in the Edit form, a final EOD that leaves Today, members see only their own and unassigned work items, tags required on create, several Super Admins, read-only past days on Today, a created-date filter, "Create only" and "Your open items", a tag Combobox, paged lists with 10, 25 or 50 rows, collapsible EOD rows, a live clock, editing your own name on `/profile`, and Done at EOD closing the work item) are recorded in the feature docs, not in a sprint. To run the app, start with the repository's [README](../README.md).

## Docs map

```
docs/
├── README.md                      this file
├── architecture/
│   ├── overview.md                intent, constraints, approach, system shape, routes
│   ├── data-model.md              tables, columns, constraints, calculated values
│   ├── auth-permissions.md        login, sessions, roles, permission matrix
│   ├── scheduler.md               runDueChecks and the 2-hour tick
│   ├── error-handling.md          result shape, error codes, concurrency
│   ├── testing.md                 test levels and build verification
│   ├── configuration.md           environment variables, setup commands, deploy steps
│   └── decisions.md               decisions, agent's calls, superseded choices, sources
├── operations.md                  running the pilot: secrets, tick, migrations, logs, password resets
├── sprints/                       README.md (index and conventions), sprint-01 to sprint-10
└── features/
    ├── README.md                  feature index
    ├── users-and-auth/            screens.md, functionality.md
    ├── workspaces-and-projects/   screens.md, functionality.md
    ├── work-items/                screens.md, functionality.md
    ├── daily-plan-and-eod/        screens.md, functionality.md
    ├── blockers/                  screens.md, functionality.md
    ├── project-board/             screens.md, functionality.md
    ├── notifications/             screens.md, functionality.md
    └── leave-and-holidays/        screens.md, functionality.md
```

- Architecture: start with [architecture/overview.md](architecture/overview.md).
- Features: start with [features/README.md](features/README.md). In each feature folder, `screens.md` describes what the user sees, and `functionality.md` describes rules, inputs, edge cases and acceptance criteria.

## Build plan

The app was built in 10 sprints, each with its own tasks, tests and manual test script. See [sprints/README.md](sprints/README.md) for each sprint's status.

| Sprint | Scope |
|---|---|
| 1 | [Foundation](sprints/sprint-01-foundation.md): repository, tooling, whole database schema, test harness, CI |
| 2 | [Login and Super Admin](sprints/sprint-02-login-and-super-admin.md) |
| 3 | [Workspace settings and memberships](sprints/sprint-03-workspace-settings.md) |
| 4 | [Work items and tags](sprints/sprint-04-work-items-and-tags.md) |
| 5 | [Daily plan](sprints/sprint-05-daily-plan.md) |
| 6 | [EOD, day lock and blockers](sprints/sprint-06-eod-and-blockers.md) |
| 7 | [Project board and 30-day summary](sprints/sprint-07-project-board.md) |
| 8 | [Leave and holidays](sprints/sprint-08-leave-and-holidays.md) |
| 9 | [Scheduler and bell](sprints/sprint-09-scheduler-and-bell.md) |
| 10 | [Pilot deploy](sprints/sprint-10-pilot-deploy.md) |

The user starts each sprint and accepts it at the end.
