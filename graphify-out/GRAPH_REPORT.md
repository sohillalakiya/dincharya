# Graph Report - dinacharya  (2026-12-04)

## Corpus Check
- 216 files · ~106,903 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1394 nodes · 3984 edges · 78 communities (74 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 88 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `51abb8ef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db/index.ts
- result.ts
- queries/work-items.ts
- Daily plan and EOD: functionality
- Work items: functionality
- react
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- ok
- Tasks
- requireActor
- Configuration and deploy
- Project board: functionality
- Users and auth: functionality
- (app)/layout.tsx
- Day tab
- AppError
- daily-plan-and-eod/functionality.md
- ok
- Tasks
- services/tags.ts
- Decisions and sources
- getWorkspaceBySlug
- actions/projects.ts
- queries/projects.ts
- time.ts
- assertCan
- overview.md
- Architecture overview
- services/day-plans.ts
- errorMessage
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
- create-workspace-form.tsx
- today.ts
- AppError
- eslint.config.mjs
- allowBuilds
- Leave and holidays: functionality
- Dinacharya
- AGENTS.md
- notifications/screens.md
- eod-form.tsx
- Error handling
- Blockers: functionality
- server/seed-demo.ts
- better-auth
- fixtures.ts
- users-tab.tsx
- Data model
- Users and auth: screens
- session.ts
- work-items/functionality.md
- Sprint 6: EOD, day lock and blockers
- Sprint 3: Workspace settings and memberships
- Sprint 9: Scheduler and bell
- admin/page.tsx
- next
- Notifications: functionality
- getTodayView
- localDate
- getWorkItemDetail
- Testing
- Leave and holidays: screens
- Sprint 8: Leave and holidays
- cn
- Notifications: screens

## God Nodes (most connected - your core abstractions)
1. `AppError` - 99 edges
2. `assertCan()` - 62 edges
3. `drizzle-orm` - 58 edges
4. `ok()` - 54 edges
5. `db` - 52 edges
6. `vitest` - 46 edges
7. `Button()` - 45 edges
8. `errorMessage()` - 43 edges
9. `makeOrg()` - 41 edges
10. `next` - 40 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts
- `Review focus` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts
- `Task 1.7: Time helper` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts
- `Test levels` --references--> `previousWorkingDay()`  [INFERRED]
  docs/architecture/testing.md → src/server/time.ts

## Import Cycles
- None detected.

## Communities (78 total, 4 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.10
Nodes (55): Task 1.2: Environment and logging, Task 4.2: Create with numbering, and notifications, drizzle-orm, vitest, LOCAL_HOSTNAMES, main(), main(), register() (+47 more)

### Community 2 - "result.ts"
Cohesion: 0.10
Nodes (24): zod, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, CreateWorkspaceInput, createWorkspaceSchema (+16 more)

### Community 3 - "queries/work-items.ts"
Cohesion: 0.16
Nodes (17): instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemsTable(), assertProjectView(), Db, listActiveProjectMembers() (+9 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "react"
Cohesion: 0.14
Nodes (12): react, DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES, instant, SchedulePage(), TagInput() (+4 more)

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
Cohesion: 0.19
Nodes (14): CreateWorkItemForm(), handleSubmit(), ErrorAlert(), PRIORITY_OPTIONS, STATUS_OPTIONS, TYPE_OPTIONS, WorkItemFilters(), setParam() (+6 more)

### Community 12 - "Tasks"
Cohesion: 0.13
Nodes (15): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module (+7 more)

### Community 13 - "requireActor"
Cohesion: 0.21
Nodes (14): instant, ProjectLayout(), instant, ProjectPage(), instant, WorkItemDetailPage(), MembersTable(), instant (+6 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 17 - "(app)/layout.tsx"
Cohesion: 0.29
Nodes (6): AppLayout(), instant, AppHeader(), authClient, listSwitcher(), SwitcherWorkspace

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "AppError"
Cohesion: 0.06
Nodes (57): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+49 more)

### Community 20 - "daily-plan-and-eod/functionality.md"
Cohesion: 0.13
Nodes (13): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD, Coverage (+5 more)

### Community 21 - "ok"
Cohesion: 0.22
Nodes (24): Button(), ErrorAlert(), PRIORITY_OPTIONS, TYPE_OPTIONS, useActionRunner(), WorkItemAddNote(), WorkItemAssigneeControl(), WorkItemCancelControls() (+16 more)

### Community 22 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.11
Nodes (33): Task 4.8: Tags, ErrorAlert(), TagRow, TagRowView(), handleRename(), useActionRunner(), isValidTagName(), normalizeTagName() (+25 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "getWorkspaceBySlug"
Cohesion: 0.17
Nodes (10): instant, WorkspaceLayout(), instant, WorkspaceSettingsLayout(), SettingsTabs(), TABS, instant, TagsPage() (+2 more)

### Community 26 - "actions/projects.ts"
Cohesion: 0.09
Nodes (40): Task 3.2: Projects, instant, ProjectsPage(), CreateProjectForm(), handleSubmit(), ErrorAlert(), ProjectRowView(), handleRename() (+32 more)

### Community 27 - "queries/projects.ts"
Cohesion: 0.33
Nodes (10): AddMemberForm(), handleSubmit(), ErrorAlert(), MemberRow(), useActionRunner(), addProjectMemberAction, removeProjectMemberAction, setProjectRoleAction (+2 more)

### Community 28 - "time.ts"
Cohesion: 0.27
Nodes (17): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, dueAt(), dueTimeFor(), isLocked(), isoDayOfWeek() (+9 more)

### Community 29 - "assertCan"
Cohesion: 0.14
Nodes (28): Task 3.1: Users tab, Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, addExistingUserSchema, createUserSchema, createWsAdminSchema (+20 more)

### Community 30 - "overview.md"
Cohesion: 0.19
Nodes (4): Features, Build plan (future work), Dinacharya: docs, Docs map

### Community 31 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.06
Nodes (74): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, EntriesList(), move() (+66 more)

### Community 33 - "errorMessage"
Cohesion: 0.15
Nodes (17): run(), run(), run(), ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, run() (+9 more)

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
Cohesion: 0.16
Nodes (8): pg@8.23.1, dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, pg, root, root

### Community 43 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+8 more)

### Community 44 - "create-workspace-form.tsx"
Cohesion: 0.42
Nodes (6): CreateWorkspaceForm(), handleNameChange(), handleSubmit(), isValidSlug(), slugify(), createWorkspaceAction

### Community 45 - "today.ts"
Cohesion: 0.18
Nodes (14): estimateDays, isOverEstimate(), Db, getSuggestions(), loadProjectForSearch(), PlannableItemSummary, searchPlannableItems(), todaysPlannedItemIds() (+6 more)

### Community 46 - "AppError"
Cohesion: 0.21
Nodes (15): AppError, Db, fieldError(), loadWorkspaceAndHolidays(), submitEod(), addMemberToProject(), addProjectMember(), Db (+7 more)

### Community 47 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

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

### Community 53 - "eod-form.tsx"
Cohesion: 0.19
Nodes (10): LoginPage(), EodForm(), EodRow(), EodStatus, initialRows(), initialStatus(), RowState, STATUS_OPTIONS (+2 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "Blockers: functionality"
Cohesion: 0.17
Nodes (10): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+2 more)

### Community 56 - "server/seed-demo.ts"
Cohesion: 0.24
Nodes (13): Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), seedDemo(), SeedDemoResult, WEB_TEAM_SCHEDULE, seed() (+5 more)

### Community 57 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 58 - "fixtures.ts"
Cohesion: 0.16
Nodes (14): @playwright/test@1.65.2, @playwright/test, ASHA_EMAIL, ASHA_PASSWORD, Db, LEO_EMAIL, LEO_PASSWORD, RAVI_EMAIL (+6 more)

### Community 59 - "users-tab.tsx"
Cohesion: 0.15
Nodes (24): AdminRow(), handleResetPassword(), run(), instant, UsersPage(), AddExistingUserForm(), handleSubmit(), CreateUserForm() (+16 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 62 - "session.ts"
Cohesion: 0.18
Nodes (13): can(), createDb(), Db, Db, SwitcherProject, Db, WorkspaceMemberProject, Db (+5 more)

### Community 63 - "work-items/functionality.md"
Cohesion: 0.15
Nodes (11): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles, Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail (+3 more)

### Community 64 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 65 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 66 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.1: Bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+3 more)

### Community 67 - "admin/page.tsx"
Cohesion: 0.33
Nodes (9): AdminPage(), instant, WorkspaceAdminsForm(), handleSubmit(), WorkspaceAdminsRoster(), WsAdminRow, createWsAdminAction, listWorkspaceAdmins() (+1 more)

### Community 68 - "next"
Cohesion: 0.15
Nodes (5): nextConfig, next, geistMono, geistSans, metadata

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "getTodayView"
Cohesion: 0.39
Nodes (6): instant, TodayPage(), formatTime(), TodaySections(), getTodayView(), TodayView

### Community 71 - "localDate"
Cohesion: 0.36
Nodes (6): isMemberOn(), localDate(), WsClock, setupDailyPlanFixture(), setupWorkItemsFixture(), kolkata

### Community 72 - "getWorkItemDetail"
Cohesion: 0.48
Nodes (5): Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), getWorkItemDetail()

### Community 73 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 74 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 75 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `AppError` to `db/index.ts`, `result.ts`, `queries/work-items.ts`, `react`, `authz.test.ts`, `Tasks`, `requireActor`, `AppError`, `services/tags.ts`, `getWorkspaceBySlug`, `actions/projects.ts`, `time.ts`, `assertCan`, `services/day-plans.ts`, `today.ts`, `server/seed-demo.ts`, `users-tab.tsx`, `session.ts`, `admin/page.tsx`, `getWorkItemDetail`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09655499367888748 - nodes in this community are weakly interconnected._
- **Why does `Shared conventions` connect `schema.test.ts` to `time.ts`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `result.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1021021021021021 - nodes in this community are weakly interconnected._
- **Why does `Implementation sprints` connect `schema.test.ts` to `overview.md`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._