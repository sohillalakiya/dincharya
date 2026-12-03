# Graph Report - dinacharya  (2026-12-03)

## Corpus Check
- 185 files · ~84,618 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1187 nodes · 2982 edges · 74 communities (69 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c6ec401c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Blockers: functionality
- db/index.ts
- Tasks
- queries/work-items.ts
- Daily plan and EOD: functionality
- Work items: functionality
- Tasks
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- ok
- Work items: screens
- result.ts
- Configuration and deploy
- Project board: functionality
- Users and auth: functionality
- Sprint 5: Daily plan
- Day tab
- assertCan
- `/today`: the member's home page
- actions/users.ts
- env.ts
- work-items-list.tsx
- Decisions and sources
- Workspaces and projects: functionality
- requireActor
- work-items/page.tsx
- validation/work-items.ts
- docs/README.md
- Architecture overview
- time.ts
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
- getWorkspaceBySlug
- Sprint 6: EOD, day lock and blockers
- next
- eslint.config.mjs
- allowBuilds
- Leave and holidays: functionality
- Dinacharya
- AGENTS.md
- notifications/screens.md
- Sprint 8: Leave and holidays
- Error handling
- data-model.md
- Sprint 9: Scheduler and bell
- users-and-auth/screens.md
- queries/projects.ts
- services/workspaces.ts
- Data model
- users-tab.tsx
- AppError
- Authentication and permissions
- app/layout.tsx
- localDate
- Testing
- queries/projects.ts
- Sprint 3: Workspace settings and memberships
- Notifications: functionality
- better-auth
- Tasks
- notify.ts
- drizzle-kit

## God Nodes (most connected - your core abstractions)
1. `AppError` - 73 edges
2. `assertCan()` - 47 edges
3. `drizzle-orm` - 44 edges
4. `db` - 40 edges
5. `vitest` - 36 edges
6. `ok()` - 35 edges
7. `next` - 34 edges
8. `Button()` - 32 edges
9. `errorMessage()` - 30 edges
10. `requireActor()` - 29 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts
- `Test levels` --references--> `previousWorkingDay()`  [INFERRED]
  docs/architecture/testing.md → src/server/time.ts
- `Task 8.2: Holidays service` --references--> `previousWorkingDay()`  [INFERRED]
  docs/sprints/sprint-08-leave-and-holidays.md → src/server/time.ts
- `Review focus` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts

## Import Cycles
- None detected.

## Communities (74 total, 5 thin omitted)

### Community 0 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 1 - "db/index.ts"
Cohesion: 0.11
Nodes (45): drizzle-orm, vitest, main(), instant, TodayPage(), auth, createDb(), db (+37 more)

### Community 2 - "Tasks"
Cohesion: 0.12
Nodes (16): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.2: Create with numbering, and notifications, Task 4.3: Days worked (+8 more)

### Community 3 - "queries/work-items.ts"
Cohesion: 0.13
Nodes (15): instant, WorkItemDetailPage(), isOverEstimate(), assertProjectView(), Db, getDaysWorked(), getWorkItemDetail(), listActiveProjectMembers() (+7 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "Tasks"
Cohesion: 0.13
Nodes (15): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module (+7 more)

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
Cohesion: 0.07
Nodes (31): Action, can(), Resource, Actor, adminInA, adminOfA, adminOfB, memberInA (+23 more)

### Community 11 - "ok"
Cohesion: 0.15
Nodes (34): Button(), ErrorAlert(), PRIORITY_OPTIONS, TYPE_OPTIONS, useActionRunner(), WorkItemAddNote(), WorkItemAssigneeControl(), WorkItemCancelControls() (+26 more)

### Community 12 - "Work items: screens"
Cohesion: 0.18
Nodes (9): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins) (+1 more)

### Community 13 - "result.ts"
Cohesion: 0.21
Nodes (13): zod, defineAction(), changePasswordSchema, logError(), logInfo(), serializeError(), ActionResult, ErrorCode (+5 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 17 - "Sprint 5: Daily plan"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.1: Today view, Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today" (+5 more)

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "assertCan"
Cohesion: 0.18
Nodes (24): workItemLink(), assertCan(), notify(), addNote(), AddNoteInput, Db, deleteNote(), DeleteNoteInput (+16 more)

### Community 20 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 21 - "actions/users.ts"
Cohesion: 0.16
Nodes (17): AdminRow(), handleResetPassword(), run(), WorkspaceAdminsForm(), handleSubmit(), WsAdminRow, handleReset(), addExistingUserSchema (+9 more)

### Community 22 - "env.ts"
Cohesion: 0.09
Nodes (21): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+13 more)

### Community 23 - "work-items-list.tsx"
Cohesion: 0.24
Nodes (10): CreateWorkItemForm(), handleSubmit(), ErrorAlert(), PRIORITY_OPTIONS, STATUS_OPTIONS, TYPE_OPTIONS, createWorkItemAction, ActiveProjectMember (+2 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 26 - "requireActor"
Cohesion: 0.38
Nodes (5): instant, ProjectLayout(), instant, ProjectPage(), getProjectByKey()

### Community 27 - "work-items/page.tsx"
Cohesion: 0.21
Nodes (10): instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemFilters(), setParam(), toggleTag(), WorkItemsTable() (+2 more)

### Community 28 - "validation/work-items.ts"
Cohesion: 0.17
Nodes (12): estimateDays, CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, titleField (+4 more)

### Community 29 - "docs/README.md"
Cohesion: 0.23
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 31 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 32 - "time.ts"
Cohesion: 0.31
Nodes (15): Shared names, Task 9.3: `runDueChecks`, dueAt(), dueTimeFor(), isLocked(), isoDayOfWeek(), isPastDue(), isWorkingDay() (+7 more)

### Community 33 - "errorMessage"
Cohesion: 0.12
Nodes (20): react@19.3.1, react, run(), run(), DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES (+12 more)

### Community 34 - "schema.test.ts"
Cohesion: 0.07
Nodes (45): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+37 more)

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
Cohesion: 0.09
Nodes (22): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+14 more)

### Community 42 - "dotenv"
Cohesion: 0.15
Nodes (8): pg@8.23.1, dotenv@18.0.10, @playwright/test@1.65.2, dotenv, pg, @playwright/test, root, root

### Community 43 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+8 more)

### Community 44 - "getWorkspaceBySlug"
Cohesion: 0.25
Nodes (10): instant, WorkspaceLayout(), instant, WorkspaceSettingsLayout(), instant, SchedulePage(), SettingsTabs(), TABS (+2 more)

### Community 45 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.1: Submit and edit EOD, Task 6.2: Day lock on read, Task 6.3: Yesterday section (+4 more)

### Community 46 - "next"
Cohesion: 0.13
Nodes (8): nextConfig, next, AppLayout(), instant, LoginPage(), AppHeader(), authClient, SwitcherWorkspace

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
Cohesion: 0.22
Nodes (7): Header bell (every page), Notifications: screens, `/admin`: Workspaces section (Super Admin only), App header (every page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 53 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 56 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.1: Bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+3 more)

### Community 57 - "users-and-auth/screens.md"
Cohesion: 0.18
Nodes (9): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens (+1 more)

### Community 58 - "queries/projects.ts"
Cohesion: 0.06
Nodes (53): Task 3.2: Projects, instant, ProjectsPage(), CreateProjectForm(), handleSubmit(), ErrorAlert(), ProjectRowView(), handleRename() (+45 more)

### Community 59 - "services/workspaces.ts"
Cohesion: 0.11
Nodes (24): CreateWorkspaceForm(), handleNameChange(), handleSubmit(), AdminPage(), instant, WorkspaceAdminsRoster(), isValidSlug(), slugify() (+16 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "users-tab.tsx"
Cohesion: 0.20
Nodes (18): instant, UsersPage(), AddExistingUserForm(), handleSubmit(), CreateUserForm(), handleSubmit(), ErrorAlert(), MemberRow() (+10 more)

### Community 62 - "AppError"
Cohesion: 0.21
Nodes (23): Task 3.1: Users tab, AppError, addMemberToProject(), addProjectMember(), addWorkspaceMember(), Db, ensureWorkspaceMember(), loadManagedProject() (+15 more)

### Community 63 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 64 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): geistMono, geistSans, metadata

### Community 65 - "localDate"
Cohesion: 0.53
Nodes (4): isMemberOn(), localDate(), WsClock, kolkata

### Community 66 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 67 - "queries/projects.ts"
Cohesion: 0.20
Nodes (18): AddMemberForm(), handleSubmit(), ErrorAlert(), MemberRow(), MembersTable(), useActionRunner(), instant, ProjectMembersPage() (+10 more)

### Community 68 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 71 - "Tasks"
Cohesion: 0.50
Nodes (4): Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks

### Community 72 - "notify.ts"
Cohesion: 0.50
Nodes (3): Db, NotificationType, Tx

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `AppError` to `time.ts`, `db/index.ts`, `queries/work-items.ts`, `queries/projects.ts`, `queries/projects.ts`, `Tasks`, `work-items/page.tsx`, `authz.test.ts`, `getWorkspaceBySlug`, `result.ts`, `assertCan`, `requireActor`, `services/workspaces.ts`, `users-tab.tsx`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10548245614035087 - nodes in this community are weakly interconnected._
- **Why does `Shared names` connect `time.ts` to `localDate`, `schema.test.ts`, `ok`, `result.ts`, `AppError`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `Tasks` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `Shared conventions` connect `schema.test.ts` to `time.ts`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `queries/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1341991341991342 - nodes in this community are weakly interconnected._