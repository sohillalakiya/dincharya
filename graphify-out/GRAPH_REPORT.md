# Graph Report - dinacharya  (2026-12-04)

## Corpus Check
- 242 files · ~123,212 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1524 nodes · 4574 edges · 90 communities (88 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 90 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `35817e4a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db/index.ts
- Tasks
- board/page.tsx
- Daily plan and EOD: functionality
- Work items: functionality
- ok
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- action.ts
- services/blockers.ts
- (app)/layout.tsx
- Configuration and deploy
- Project board: functionality
- change-password/form.tsx
- ok
- Day tab
- work-items-list.tsx
- `/today`: the member's home page
- assertCan
- Tasks
- services/tags.ts
- Decisions and sources
- raise-blocker-dialog.tsx
- actions/projects.ts
- Sprint 4: Work items and tags
- Blockers: functionality
- server/seed-demo.ts
- time.ts
- Architecture overview
- AppError
- projects-tab.tsx
- schema.test.ts
- CLAUDE.md
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- fixtures.ts
- scripts
- services/workspaces.ts
- workItemLink
- create-workspace-form.tsx
- Sprint 5: Daily plan
- allowBuilds
- Leave and holidays: functionality
- Dinacharya
- AGENTS.md
- notifications/screens.md
- result.ts
- Error handling
- docs/README.md
- today.ts
- server/auth.ts
- validation/work-items.ts
- actions/users.ts
- Data model
- services/eod.ts
- queries/projects.ts
- Authentication and permissions
- Sprint 6: EOD, day lock and blockers
- queries/work-items.ts
- Sprint 9: Scheduler and bell
- day.ts
- next
- Notifications: functionality
- Users and auth: functionality
- Button
- Testing
- getProjectByKey
- log.ts
- Sprint 8: Leave and holidays
- eod-form.tsx
- data-model.md
- leave-and-holidays/screens.md
- react
- admin/page.tsx
- getBoardDay
- Users and auth: screens
- summary.test.ts
- Tasks
- work-item-notes.ts
- dotenv
- new-item-dialog.tsx
- Sprint 3: Workspace settings and memberships
- Work items: screens

## God Nodes (most connected - your core abstractions)
1. `AppError` - 107 edges
2. `drizzle-orm` - 66 edges
3. `assertCan()` - 65 edges
4. `db` - 58 edges
5. `ok()` - 57 edges
6. `vitest` - 52 edges
7. `Button()` - 49 edges
8. `errorMessage()` - 49 edges
9. `makeOrg()` - 48 edges
10. `next` - 48 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts
- `Task 4.7: Notes and re-estimate` --references--> `reEstimate()`  [INFERRED]
  docs/sprints/sprint-04-work-items-and-tags.md → src/server/services/work-item-notes.ts
- `Review focus` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts
- `Task 1.7: Time helper` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts

## Import Cycles
- None detected.

## Communities (90 total, 2 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.13
Nodes (48): Task 4.2: Create with numbering, and notifications, drizzle-orm, vitest, db, Db, loadProjectForSearch(), searchPlannableItems(), todaysPlannedItemIds() (+40 more)

### Community 2 - "Tasks"
Cohesion: 0.13
Nodes (15): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module (+7 more)

### Community 3 - "board/page.tsx"
Cohesion: 0.16
Nodes (15): BoardPage(), instant, toArray(), BoardHeader(), BoardSummaryCounts(), COUNT_LABELS, BoardTabs(), TABS (+7 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "ok"
Cohesion: 0.14
Nodes (25): Task 4.5: Status, assignee, cancel and un-cancel, resolveBlockerAction, cancelWorkItemAction, changeAssigneeAction, deleteNoteAction, deleteWorkItemAction, reEstimateAction, uncancelWorkItemAction (+17 more)

### Community 7 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.2: Board day query, Task 7.3: Day tab UI (+5 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.15
Nodes (13): Coverage (deploy checks), Done when, Manual test script (on the live app), Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards, Task 10.3: Neon and Vercel (owner, guided) (+5 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.06
Nodes (33): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+25 more)

### Community 11 - "action.ts"
Cohesion: 0.34
Nodes (9): zod, defineAction(), changePasswordSchema, ErrorCode, fail(), fromZodError(), getActor(), actor (+1 more)

### Community 12 - "services/blockers.ts"
Cohesion: 0.17
Nodes (17): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema, Db (+9 more)

### Community 13 - "(app)/layout.tsx"
Cohesion: 0.29
Nodes (6): AppLayout(), instant, AppHeader(), authClient, listSwitcher(), SwitcherWorkspace

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "change-password/form.tsx"
Cohesion: 0.28
Nodes (9): run(), ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, useActionRunner(), run(), errorMessage() (+1 more)

### Community 17 - "ok"
Cohesion: 0.25
Nodes (20): ErrorAlert(), PRIORITY_OPTIONS, TYPE_OPTIONS, useActionRunner(), run(), WorkItemAddNote(), WorkItemAssigneeControl(), WorkItemCancelControls() (+12 more)

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "work-items-list.tsx"
Cohesion: 0.25
Nodes (10): CreateWorkItemForm(), handleSubmit(), ErrorAlert(), PRIORITY_OPTIONS, STATUS_OPTIONS, TYPE_OPTIONS, useActionRunner(), run() (+2 more)

### Community 20 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 21 - "assertCan"
Cohesion: 0.18
Nodes (23): Task 3.1: Users tab, assertCan(), addMemberToProject(), addWorkspaceMember(), Db, ensureWorkspaceMember(), loadManagedProject(), removeProjectMember() (+15 more)

### Community 22 - "Tasks"
Cohesion: 0.11
Nodes (17): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+9 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.09
Nodes (38): Task 4.8: Tags, ErrorAlert(), TagRow, TagRowView(), handleRename(), TagsTable(), useActionRunner(), run() (+30 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "raise-blocker-dialog.tsx"
Cohesion: 0.67
Nodes (4): ErrorAlert(), RaiseBlockerDialog(), handleSubmit(), raiseBlockerAction

### Community 26 - "actions/projects.ts"
Cohesion: 0.11
Nodes (27): Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema (+19 more)

### Community 27 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 28 - "Blockers: functionality"
Cohesion: 0.17
Nodes (10): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+2 more)

### Community 29 - "server/seed-demo.ts"
Cohesion: 0.15
Nodes (20): Task 3.3: Project members and leads, auth, Db, Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), seedDemo() (+12 more)

### Community 30 - "time.ts"
Cohesion: 0.23
Nodes (20): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, addDays(), buildDateRange(), getBoardSummary(), dueAt() (+12 more)

### Community 31 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 32 - "AppError"
Cohesion: 0.06
Nodes (76): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, BlockedBadge(), EntriesList() (+68 more)

### Community 33 - "projects-tab.tsx"
Cohesion: 0.30
Nodes (12): instant, ProjectsPage(), CreateProjectForm(), handleSubmit(), ErrorAlert(), ProjectRowView(), handleRename(), ProjectsTable() (+4 more)

### Community 34 - "schema.test.ts"
Cohesion: 0.07
Nodes (45): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+37 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.08
Nodes (31): eslintConfig, devDependencies, drizzle-kit@0.31.11, eslint@^10, eslint-config-next@16.5.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15 (+23 more)

### Community 38 - "components.json"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 39 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 40 - "db"
Cohesion: 0.11
Nodes (17): environment, healthcheck, image, ports, restart, volumes, POSTGRES_DB, POSTGRES_PASSWORD (+9 more)

### Community 41 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @base-ui/react@^1.9.0, better-auth@1.6.35, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4 (+16 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.16
Nodes (15): @playwright/test@1.65.2, @playwright/test, WEB_TEAM_SCHEDULE, ASHA_EMAIL, ASHA_PASSWORD, Db, LEO_EMAIL, LEO_PASSWORD (+7 more)

### Community 43 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+8 more)

### Community 44 - "services/workspaces.ts"
Cohesion: 0.19
Nodes (13): CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema, UpdateWorkspaceInput, updateWorkspaceSchema, createWorkspace() (+5 more)

### Community 45 - "workItemLink"
Cohesion: 0.25
Nodes (11): BlockerList(), BoardBlockerList(), toBlockerRow(), EOD_STATE_LABELS, MemberRow(), PLAN_STATE_LABELS, OpenBlockersPanel(), boardLink() (+3 more)

### Community 46 - "create-workspace-form.tsx"
Cohesion: 0.42
Nodes (6): CreateWorkspaceForm(), handleNameChange(), handleSubmit(), isValidSlug(), slugify(), createWorkspaceAction

### Community 47 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 50 - "Dinacharya"
Cohesion: 0.50
Nodes (3): Commands, Dinacharya, Local setup

### Community 52 - "notifications/screens.md"
Cohesion: 0.40
Nodes (5): `/admin`: Workspaces section (Super Admin only), App header (every page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 53 - "result.ts"
Cohesion: 0.13
Nodes (24): instant, WorkspaceLayout(), instant, WorkspaceSettingsLayout(), instant, SchedulePage(), SettingsTabs(), TABS (+16 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "docs/README.md"
Cohesion: 0.21
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 56 - "today.ts"
Cohesion: 0.18
Nodes (15): instant, TodayPage(), formatTime(), TodaySections(), YesterdayEod(), getSuggestions(), Db, getTodayView() (+7 more)

### Community 57 - "server/auth.ts"
Cohesion: 0.15
Nodes (9): better-auth, LOCAL_HOSTNAMES, main(), GET, POST, register(), Env, env (+1 more)

### Community 58 - "validation/work-items.ts"
Cohesion: 0.19
Nodes (11): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, titleField, typeField (+3 more)

### Community 59 - "actions/users.ts"
Cohesion: 0.12
Nodes (29): AdminRow(), handleResetPassword(), run(), AddExistingUserForm(), handleSubmit(), CreateUserForm(), handleSubmit(), ErrorAlert() (+21 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "services/eod.ts"
Cohesion: 0.21
Nodes (11): estimateDays, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, getDaysWorked(), Db (+3 more)

### Community 62 - "queries/projects.ts"
Cohesion: 0.19
Nodes (19): AddMemberForm(), handleSubmit(), ErrorAlert(), MemberRow(), MembersTable(), useActionRunner(), run(), instant (+11 more)

### Community 63 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 64 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 65 - "queries/work-items.ts"
Cohesion: 0.11
Nodes (22): instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemFilters(), setParam(), toggleTag(), WorkItemsTable() (+14 more)

### Community 66 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.1: Bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+3 more)

### Community 67 - "day.ts"
Cohesion: 0.12
Nodes (25): isMemberOn(), BoardDay, BoardEntry, BoardTag, Db, GetBoardDayInput, isValidDateString(), WorkItemPriority (+17 more)

### Community 68 - "next"
Cohesion: 0.12
Nodes (6): nextConfig, next, geistMono, geistSans, metadata, config

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 71 - "Button"
Cohesion: 0.31
Nodes (7): LoginPage(), BlockerRowView(), ErrorAlert(), useActionRunner(), run(), Button(), buttonVariants

### Community 72 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 73 - "getProjectByKey"
Cohesion: 0.25
Nodes (8): instant, ProjectLayout(), instant, ProjectPage(), instant, WorkItemDetailPage(), getProjectByKey(), listActiveProjectMembers()

### Community 74 - "log.ts"
Cohesion: 0.53
Nodes (3): logError(), logInfo(), serializeError()

### Community 75 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

### Community 76 - "eod-form.tsx"
Cohesion: 0.29
Nodes (9): EodForm(), EodRow(), EodStatus, initialRows(), initialStatus(), RowState, STATUS_OPTIONS, submitEodAction (+1 more)

### Community 77 - "data-model.md"
Cohesion: 0.26
Nodes (3): Header bell (every page), Notifications: screens, Features

### Community 78 - "leave-and-holidays/screens.md"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 79 - "react"
Cohesion: 0.27
Nodes (7): react, DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES, withCurrentTimezone(), updateWorkspaceAction

### Community 80 - "admin/page.tsx"
Cohesion: 0.33
Nodes (9): AdminPage(), instant, WorkspaceAdminsForm(), handleSubmit(), WorkspaceAdminsRoster(), WsAdminRow, createWsAdminAction, listWorkspaceAdmins() (+1 more)

### Community 81 - "getBoardDay"
Cohesion: 0.40
Nodes (8): Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), isOverEstimate(), getBoardDay(), toEntryView(), getWorkItemDetail()

### Community 82 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 83 - "summary.test.ts"
Cohesion: 0.22
Nodes (7): SummaryDateInfo, SummaryInput, addDays(), buildDates(), HOLIDAYS, JOINED_NOV_9, ws

### Community 84 - "Tasks"
Cohesion: 0.22
Nodes (9): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks, updateWorkItemAction (+1 more)

### Community 85 - "work-item-notes.ts"
Cohesion: 0.25
Nodes (8): addNoteAction, addNote(), AddNoteInput, addNoteSchema, Db, DeleteNoteInput, deleteNoteSchema, notedRecipients()

### Community 86 - "dotenv"
Cohesion: 0.16
Nodes (8): pg@8.23.1, dotenv@18.0.10, dotenv, pg, main(), globalSetup(), root, root

### Community 87 - "new-item-dialog.tsx"
Cohesion: 0.39
Nodes (7): ErrorAlert(), NewItemDialog(), handleSubmit(), TYPE_OPTIONS, useActionRunner(), run(), createAndPlanWorkItemAction

### Community 88 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 89 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `AppError` to `db/index.ts`, `Tasks`, `board/page.tsx`, `ok`, `authz.test.ts`, `action.ts`, `services/blockers.ts`, `assertCan`, `services/tags.ts`, `actions/projects.ts`, `server/seed-demo.ts`, `time.ts`, `projects-tab.tsx`, `services/workspaces.ts`, `result.ts`, `actions/users.ts`, `services/eod.ts`, `queries/projects.ts`, `queries/work-items.ts`, `day.ts`, `getProjectByKey`, `admin/page.tsx`, `getBoardDay`, `Tasks`, `work-item-notes.ts`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12640395964210926 - nodes in this community are weakly interconnected._
- **Why does `Shared conventions` connect `schema.test.ts` to `time.ts`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `Tasks` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `Implementation sprints` connect `schema.test.ts` to `docs/README.md`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._