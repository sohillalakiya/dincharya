# Graph Report - dinacharya  (2026-12-04)

## Corpus Check
- 207 files · ~101,346 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1356 nodes · 3766 edges · 84 communities (79 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 77 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e05c48c1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Blockers: functionality
- db/index.ts
- users-tab.tsx
- queries/work-items.ts
- Daily plan and EOD: functionality
- Work items: functionality
- Tasks
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- ok
- result.ts
- plannable.ts
- Configuration and deploy
- Project board: functionality
- Users and auth: functionality
- session.ts
- Day tab
- services/work-items.ts
- `/today`: the member's home page
- ok
- Tasks
- services/tags.ts
- Decisions and sources
- Button
- actions/projects.ts
- item-picker.tsx
- time.ts
- Sprint 4: Work items and tags
- Architecture overview
- services/day-plans.ts
- schedule/form.tsx
- schema.test.ts
- CLAUDE.md
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- dotenv
- scripts
- services/workspaces.ts
- Sprint 5: Daily plan
- validation/work-items.ts
- eslint.config.mjs
- allowBuilds
- Leave and holidays: functionality
- Dinacharya
- AGENTS.md
- notifications/screens.md
- services/day-plans.ts
- Error handling
- features/README.md
- server/seed-demo.ts
- better-auth
- fixtures.ts
- errorMessage
- Data model
- Users and auth: screens
- services/users.ts
- Authentication and permissions
- requireActor
- Sprint 3: Workspace settings and memberships
- Tasks
- members.tsx
- next
- Notifications: functionality
- new-item-dialog.tsx
- cn
- localDate
- Sprint 6: EOD, day lock and blockers
- Testing
- Sprint 8: Leave and holidays
- AppError
- notify.ts
- Sprint 9: Scheduler and bell
- memberships.ts
- app/layout.tsx
- Dinacharya: docs
- Tasks
- Notifications: screens

## God Nodes (most connected - your core abstractions)
1. `AppError` - 95 edges
2. `assertCan()` - 60 edges
3. `drizzle-orm` - 54 edges
4. `ok()` - 52 edges
5. `db` - 49 edges
6. `Button()` - 43 edges
7. `vitest` - 43 edges
8. `errorMessage()` - 41 edges
9. `next` - 39 edges
10. `makeOrg()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts
- `Task 4.7: Notes and re-estimate` --references--> `reEstimate()`  [INFERRED]
  docs/sprints/sprint-04-work-items-and-tags.md → src/server/services/work-item-notes.ts
- `Test levels` --references--> `previousWorkingDay()`  [INFERRED]
  docs/architecture/testing.md → src/server/time.ts
- `Task 8.2: Holidays service` --references--> `previousWorkingDay()`  [INFERRED]
  docs/sprints/sprint-08-leave-and-holidays.md → src/server/time.ts

## Import Cycles
- None detected.

## Communities (84 total, 5 thin omitted)

### Community 0 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 1 - "db/index.ts"
Cohesion: 0.10
Nodes (51): Task 1.2: Environment and logging, Task 4.2: Create with numbering, and notifications, drizzle-orm, vitest, LOCAL_HOSTNAMES, main(), main(), register() (+43 more)

### Community 2 - "users-tab.tsx"
Cohesion: 0.28
Nodes (13): UsersPage(), AddExistingUserForm(), handleSubmit(), CreateUserForm(), handleSubmit(), ErrorAlert(), MemberRow(), MembersTable() (+5 more)

### Community 3 - "queries/work-items.ts"
Cohesion: 0.13
Nodes (20): instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemFilters(), setParam(), toggleTag(), WorkItemsTable() (+12 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.08
Nodes (24): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+16 more)

### Community 6 - "Tasks"
Cohesion: 0.14
Nodes (14): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+6 more)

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
Nodes (31): Action, Resource, adminInA, adminOfA, adminOfB, dayPlanOwnedByOther, dayPlanOwnedByPm, memberInA (+23 more)

### Community 11 - "ok"
Cohesion: 0.14
Nodes (18): TagInput(), TagLike, CreateWorkItemForm(), handleSubmit(), ErrorAlert(), PRIORITY_OPTIONS, STATUS_OPTIONS, TYPE_OPTIONS (+10 more)

### Community 12 - "result.ts"
Cohesion: 0.16
Nodes (17): zod, ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, defineAction(), changePassword, changePasswordSchema (+9 more)

### Community 13 - "plannable.ts"
Cohesion: 0.15
Nodes (15): estimateDays, isOverEstimate(), Db, getSuggestions(), loadProjectForSearch(), PlannableItemSummary, searchPlannableItems(), todaysPlannedItemIds() (+7 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 17 - "session.ts"
Cohesion: 0.13
Nodes (16): AppLayout(), instant, instant, AppHeader(), authClient, can(), Db, listSwitcher() (+8 more)

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "services/work-items.ts"
Cohesion: 0.13
Nodes (35): Task 4.5: Status, assignee, cancel and un-cancel, workItemLink(), reEstimateSchema, addNoteAction, cancelWorkItemAction, changeStatusAction, deleteWorkItemAction, assertCan() (+27 more)

### Community 20 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 21 - "ok"
Cohesion: 0.24
Nodes (21): ErrorAlert(), PRIORITY_OPTIONS, TYPE_OPTIONS, useActionRunner(), WorkItemAddNote(), WorkItemAssigneeControl(), WorkItemCancelControls(), WorkItemDailyLog() (+13 more)

### Community 22 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.10
Nodes (34): Task 4.8: Tags, ErrorAlert(), TagRow, TagRowView(), handleRename(), TagsTable(), useActionRunner(), run() (+26 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "Button"
Cohesion: 0.23
Nodes (12): react, CreateProjectForm(), handleSubmit(), ErrorAlert(), ProjectRowView(), ProjectsTable(), useActionRunner(), LoginPage() (+4 more)

### Community 26 - "actions/projects.ts"
Cohesion: 0.12
Nodes (28): Task 3.2: Projects, handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField (+20 more)

### Community 27 - "item-picker.tsx"
Cohesion: 0.23
Nodes (20): EntriesList(), move(), EntryRow(), ErrorAlert(), ItemPicker(), OverEstimateBadge(), SearchBox(), search() (+12 more)

### Community 28 - "time.ts"
Cohesion: 0.23
Nodes (21): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, getTodayView(), submitPlan(), dueAt(), dueTimeFor() (+13 more)

### Community 29 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 31 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.12
Nodes (22): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, markNoWorkActionSchema, MarkNoWorkInput, removeEntryActionSchema (+14 more)

### Community 33 - "schedule/form.tsx"
Cohesion: 0.31
Nodes (6): DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES, withCurrentTimezone(), updateWorkspaceAction

### Community 34 - "schema.test.ts"
Cohesion: 0.07
Nodes (42): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+34 more)

### Community 36 - "env"
Cohesion: 0.07
Nodes (32): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+24 more)

### Community 37 - "package.json"
Cohesion: 0.11
Nodes (24): devDependencies, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15, @types/node@^20, @types/pg@8.23.1, @types/react@^19, @types/react-dom@^19 (+16 more)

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
Cohesion: 0.10
Nodes (21): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0 (+13 more)

### Community 42 - "dotenv"
Cohesion: 0.12
Nodes (10): pg@8.23.1, dotenv@18.0.10, drizzle-kit@0.31.11, @playwright/test@1.65.2, dotenv, drizzle-kit, pg, @playwright/test (+2 more)

### Community 43 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+8 more)

### Community 44 - "services/workspaces.ts"
Cohesion: 0.14
Nodes (19): CreateWorkspaceForm(), handleNameChange(), handleSubmit(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField (+11 more)

### Community 45 - "Sprint 5: Daily plan"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker (+4 more)

### Community 46 - "validation/work-items.ts"
Cohesion: 0.20
Nodes (10): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, titleField, typeField, UpdateWorkItemInput (+2 more)

### Community 47 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Leave and holidays: functionality"
Cohesion: 0.14
Nodes (12): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave (+4 more)

### Community 50 - "Dinacharya"
Cohesion: 0.50
Nodes (3): Commands, Dinacharya, Local setup

### Community 52 - "notifications/screens.md"
Cohesion: 0.40
Nodes (5): `/admin`: Workspaces section (Super Admin only), App header (every page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 53 - "services/day-plans.ts"
Cohesion: 0.16
Nodes (20): createAndPlanWorkItemSchema, markNoWorkSchema, setTodayNoteSchema, submitPlanSchema, undoNoWorkSchema, addEntry(), createAndPlanWorkItem(), Db (+12 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "features/README.md"
Cohesion: 0.13
Nodes (10): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Features, Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list (+2 more)

### Community 56 - "server/seed-demo.ts"
Cohesion: 0.25
Nodes (14): Task 3.3: Project members and leads, Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), seedDemo(), SeedDemoResult, WEB_TEAM_SCHEDULE (+6 more)

### Community 57 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 58 - "fixtures.ts"
Cohesion: 0.23
Nodes (10): ASHA_EMAIL, ASHA_PASSWORD, Db, LEO_EMAIL, LEO_PASSWORD, WEB_PROJECT_KEY, WEB_TEAM_SCHEDULE, WEB_TEAM_SLUG (+2 more)

### Community 59 - "errorMessage"
Cohesion: 0.18
Nodes (18): AdminRow(), handleResetPassword(), run(), WorkspaceAdminsForm(), handleSubmit(), WorkspaceAdminsRoster(), WsAdminRow, run() (+10 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 62 - "services/users.ts"
Cohesion: 0.17
Nodes (22): Task 3.1: Users tab, addExistingUserSchema, createUserSchema, createWsAdminSchema, removeFromWorkspaceSchema, resetPasswordSchema, setWorkspaceRoleAction, setWorkspaceRoleSchema (+14 more)

### Community 63 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 64 - "requireActor"
Cohesion: 0.16
Nodes (18): AdminPage(), instant, instant, TodayPage(), instant, WorkspaceLayout(), instant, ProjectsPage() (+10 more)

### Community 65 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 66 - "Tasks"
Cohesion: 0.22
Nodes (9): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks, updateWorkItemAction (+1 more)

### Community 67 - "members.tsx"
Cohesion: 0.30
Nodes (11): AddMemberForm(), handleSubmit(), ErrorAlert(), MemberRow(), MembersTable(), useActionRunner(), addProjectMemberAction, removeProjectMemberAction (+3 more)

### Community 68 - "next"
Cohesion: 0.19
Nodes (6): nextConfig, next, instant, WorkspaceSettingsLayout(), SettingsTabs(), TABS

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "new-item-dialog.tsx"
Cohesion: 0.24
Nodes (11): ErrorAlert(), NewItemDialog(), handleSubmit(), TYPE_OPTIONS, useActionRunner(), run(), formatTime(), TodaySections() (+3 more)

### Community 72 - "localDate"
Cohesion: 0.60
Nodes (3): isMemberOn(), WsClock, kolkata

### Community 73 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 74 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 75 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

### Community 76 - "AppError"
Cohesion: 0.19
Nodes (16): Task 2.2: Actor, session and actions, instant, ProjectLayout(), instant, ProjectPage(), instant, WorkItemDetailPage(), instant (+8 more)

### Community 77 - "notify.ts"
Cohesion: 0.50
Nodes (3): Db, NotificationType, Tx

### Community 78 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.1: Bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+3 more)

### Community 79 - "memberships.ts"
Cohesion: 0.31
Nodes (7): createDb(), addMemberToProject(), Db, loadManagedProject(), removeProjectMember(), setProjectRole(), Tx

### Community 80 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): geistMono, geistSans, metadata

### Community 81 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 82 - "Tasks"
Cohesion: 0.67
Nodes (3): Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `AppError` to `requireActor`, `db/index.ts`, `Tasks`, `queries/work-items.ts`, `next`, `authz.test.ts`, `result.ts`, `plannable.ts`, `services/workspaces.ts`, `memberships.ts`, `session.ts`, `services/work-items.ts`, `services/day-plans.ts`, `services/tags.ts`, `server/seed-demo.ts`, `actions/projects.ts`, `time.ts`, `services/users.ts`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10098831985624439 - nodes in this community are weakly interconnected._
- **Why does `Shared conventions` connect `schema.test.ts` to `time.ts`?**
  _High betweenness centrality (0.094) - this node is a cross-community bridge._
- **Should `queries/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13230769230769232 - nodes in this community are weakly interconnected._
- **Why does `Implementation sprints` connect `schema.test.ts` to `overview.md`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._