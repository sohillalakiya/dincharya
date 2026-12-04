# Graph Report - dinacharya  (2026-12-04)

## Corpus Check
- 213 files · ~106,051 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1387 nodes · 3930 edges · 73 communities (69 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 88 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `16cb3f4e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db/index.ts
- result.ts
- queries/work-items.ts
- Daily plan and EOD: functionality
- Work items: functionality
- errorMessage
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
- `/today`: the member's home page
- ok
- Tasks
- services/tags.ts
- Decisions and sources
- tags-tab.tsx
- actions/projects.ts
- queries/projects.ts
- services/eod.ts
- Sprint 4: Work items and tags
- overview.md
- Architecture overview
- services/day-plans.ts
- projects-tab.tsx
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
- setItemTags
- login/page.tsx
- eslint.config.mjs
- allowBuilds
- Leave and holidays: functionality
- Dinacharya
- AGENTS.md
- notifications/screens.md
- eod-form.tsx
- Error handling
- Blockers: functionality
- Work items: screens
- better-auth
- fixtures.ts
- users-tab.tsx
- Data model
- Users and auth: screens
- authz.ts
- Authentication and permissions
- Dinacharya: docs
- Sprint 3: Workspace settings and memberships
- WorkItemFilters
- admin/page.tsx
- next
- Notifications: functionality
- log.ts
- Sprint 8: Leave and holidays
- docs/README.md

## God Nodes (most connected - your core abstractions)
1. `AppError` - 99 edges
2. `assertCan()` - 62 edges
3. `drizzle-orm` - 56 edges
4. `ok()` - 54 edges
5. `db` - 51 edges
6. `Button()` - 45 edges
7. `vitest` - 44 edges
8. `errorMessage()` - 43 edges
9. `makeOrg()` - 40 edges
10. `next` - 40 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Review focus` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts
- `Task 1.7: Time helper` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts
- `Task 8.2: Holidays service` --references--> `previousWorkingDay()`  [INFERRED]
  docs/sprints/sprint-08-leave-and-holidays.md → src/server/time.ts

## Import Cycles
- None detected.

## Communities (73 total, 4 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.07
Nodes (74): drizzle-orm, vitest, LOCAL_HOSTNAMES, main(), main(), instant, WorkspaceLayout(), instant (+66 more)

### Community 2 - "result.ts"
Cohesion: 0.20
Nodes (15): zod, ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, defineAction(), changePassword, changePasswordSchema (+7 more)

### Community 3 - "queries/work-items.ts"
Cohesion: 0.16
Nodes (17): instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemsTable(), assertProjectView(), Db, listActiveProjectMembers() (+9 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "errorMessage"
Cohesion: 0.11
Nodes (23): run(), run(), DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES, instant, SchedulePage() (+15 more)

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
Nodes (29): adminInA, adminOfA, adminOfB, dayPlanOwnedByOther, dayPlanOwnedByPm, memberInA, memberInB, memberOfA (+21 more)

### Community 11 - "ok"
Cohesion: 0.15
Nodes (14): TagInput(), TagLike, CreateWorkItemForm(), handleSubmit(), ErrorAlert(), PRIORITY_OPTIONS, STATUS_OPTIONS, TYPE_OPTIONS (+6 more)

### Community 12 - "Tasks"
Cohesion: 0.13
Nodes (15): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module (+7 more)

### Community 13 - "requireActor"
Cohesion: 0.19
Nodes (14): instant, TodayPage(), instant, ProjectLayout(), instant, ProjectPage(), instant, WorkItemDetailPage() (+6 more)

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
Cohesion: 0.47
Nodes (4): AppLayout(), instant, AppHeader(), listSwitcher()

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "AppError"
Cohesion: 0.05
Nodes (91): Task 3.1: Users tab, Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, Task 4.1: Validation and estimate rule, Task 4.2: Create with numbering, and notifications, Task 4.3: Days worked (+83 more)

### Community 20 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 21 - "ok"
Cohesion: 0.20
Nodes (29): Button(), ErrorAlert(), PRIORITY_OPTIONS, TYPE_OPTIONS, useActionRunner(), WorkItemAddNote(), WorkItemAssigneeControl(), WorkItemCancelControls() (+21 more)

### Community 22 - "Tasks"
Cohesion: 0.09
Nodes (19): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+11 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.17
Nodes (18): Task 4.8: Tags, searchTagsAction, Db, deleteTag(), DeleteTagInput, deleteTagSchema, loadManagedTag(), recolorTag() (+10 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "tags-tab.tsx"
Cohesion: 0.33
Nodes (9): TagsPage(), ErrorAlert(), TagRow, TagRowView(), handleRename(), TagsTable(), deleteTagAction, recolorTagAction (+1 more)

### Community 26 - "actions/projects.ts"
Cohesion: 0.13
Nodes (25): Task 3.2: Projects, AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField, ProjectIdInput (+17 more)

### Community 27 - "queries/projects.ts"
Cohesion: 0.20
Nodes (18): AddMemberForm(), handleSubmit(), ErrorAlert(), MemberRow(), MembersTable(), useActionRunner(), instant, ProjectMembersPage() (+10 more)

### Community 28 - "services/eod.ts"
Cohesion: 0.05
Nodes (60): Acceptance criteria, Build verification (future work), Test levels, Testing, Shared names, Task 5.1: Today view, Coverage, Done when (+52 more)

### Community 29 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 31 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.05
Nodes (77): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker (+69 more)

### Community 33 - "projects-tab.tsx"
Cohesion: 0.23
Nodes (15): instant, ProjectsPage(), CreateProjectForm(), handleSubmit(), ErrorAlert(), ProjectRowView(), handleRename(), ProjectsTable() (+7 more)

### Community 34 - "schema.test.ts"
Cohesion: 0.07
Nodes (45): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+37 more)

### Community 36 - "env"
Cohesion: 0.07
Nodes (32): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+24 more)

### Community 37 - "package.json"
Cohesion: 0.10
Nodes (26): devDependencies, drizzle-kit@0.31.11, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15, @types/node@^20, @types/pg@8.23.1, @types/react@^19 (+18 more)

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
Cohesion: 0.19
Nodes (7): pg@8.23.1, dotenv@18.0.10, dotenv, pg, globalSetup(), root, root

### Community 43 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+8 more)

### Community 44 - "services/workspaces.ts"
Cohesion: 0.18
Nodes (13): CreateWorkspaceForm(), handleNameChange(), handleSubmit(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField (+5 more)

### Community 45 - "setItemTags"
Cohesion: 0.31
Nodes (8): isValidTagName(), normalizeTagName(), TAG_COLORS, TagColor, findOrCreateTag(), isUniqueViolation(), renameTag(), setItemTags()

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

### Community 53 - "eod-form.tsx"
Cohesion: 0.23
Nodes (11): react@19.3.1, react, EodForm(), EodRow(), EodStatus, initialRows(), initialStatus(), RowState (+3 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 56 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 57 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 58 - "fixtures.ts"
Cohesion: 0.16
Nodes (14): @playwright/test@1.65.2, @playwright/test, ASHA_EMAIL, ASHA_PASSWORD, Db, LEO_EMAIL, LEO_PASSWORD, RAVI_EMAIL (+6 more)

### Community 59 - "users-tab.tsx"
Cohesion: 0.13
Nodes (27): instant, UsersPage(), AddExistingUserForm(), handleSubmit(), CreateUserForm(), handleSubmit(), ErrorAlert(), MemberRow() (+19 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 62 - "authz.ts"
Cohesion: 0.29
Nodes (6): Action, can(), Resource, Db, SwitcherProject, SwitcherWorkspace

### Community 63 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 64 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 65 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 66 - "WorkItemFilters"
Cohesion: 1.00
Nodes (3): WorkItemFilters(), setParam(), toggleTag()

### Community 67 - "admin/page.tsx"
Cohesion: 0.24
Nodes (13): AdminPage(), instant, AdminRow(), handleResetPassword(), run(), WorkspaceAdminsForm(), handleSubmit(), WorkspaceAdminsRoster() (+5 more)

### Community 68 - "next"
Cohesion: 0.13
Nodes (6): nextConfig, next, TABS, geistMono, geistSans, metadata

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 72 - "log.ts"
Cohesion: 0.53
Nodes (3): logError(), logInfo(), serializeError()

### Community 75 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

### Community 81 - "docs/README.md"
Cohesion: 0.19
Nodes (5): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Features

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `AppError` to `services/day-plans.ts`, `db/index.ts`, `projects-tab.tsx`, `admin/page.tsx`, `queries/work-items.ts`, `result.ts`, `errorMessage`, `users-tab.tsx`, `authz.test.ts`, `Tasks`, `requireActor`, `setItemTags`, `services/tags.ts`, `actions/projects.ts`, `queries/projects.ts`, `services/eod.ts`, `authz.ts`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0743978243978244 - nodes in this community are weakly interconnected._
- **Why does `Shared conventions` connect `schema.test.ts` to `services/eod.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `Implementation sprints` connect `schema.test.ts` to `overview.md`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `Work items: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._