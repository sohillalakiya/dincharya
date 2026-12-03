# Graph Report - dinacharya  (2026-12-03)

## Corpus Check
- 158 files · ~67,205 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 981 nodes · 2140 edges · 61 communities (54 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 40 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ef880ded`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Dinacharya: docs
- factories.ts
- Tasks
- Tasks
- Daily plan and EOD: functionality
- Work items: functionality
- Sprint 5: Daily plan
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- services/projects.ts
- Sprint 3: Workspace settings and memberships
- Authentication and permissions
- Button
- Configuration and deploy
- Project board: functionality
- Users and auth: functionality
- Sprint 8: Leave and holidays
- Day tab
- services/workspaces.ts
- users-tab.tsx
- result.ts
- env.ts
- admin/page.tsx
- Decisions and sources
- Workspaces and projects: functionality
- actions/users.ts
- Blockers: functionality
- Implementation sprints
- create-workspace-form.tsx
- data-model.md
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
- (app)/layout.tsx
- @playwright/test
- authz.test.ts
- eslint.config.mjs
- allowBuilds
- Leave and holidays: functionality
- Dinacharya
- AGENTS.md
- next
- Error handling
- project-board/functionality.md
- work-items/screens.md
- Workspaces and projects: screens
- app/layout.tsx
- log.ts
- cn

## God Nodes (most connected - your core abstractions)
1. `AppError` - 46 edges
2. `drizzle-orm` - 35 edges
3. `assertCan()` - 30 edges
4. `db` - 29 edges
5. `next` - 28 edges
6. `vitest` - 26 edges
7. `requireActor()` - 23 edges
8. `errorMessage()` - 21 edges
9. `ok()` - 21 edges
10. `Button()` - 20 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts
- `Task 8.2: Holidays service` --references--> `previousWorkingDay()`  [INFERRED]
  docs/sprints/sprint-08-leave-and-holidays.md → src/server/time.ts
- `Testing` --references--> `makeOrg()`  [INFERRED]
  docs/sprints/README.md → tests/helpers/factories.ts
- `Shared names` --references--> `AppError`  [INFERRED]
  docs/sprints/README.md → src/server/result.ts

## Import Cycles
- None detected.

## Communities (61 total, 7 thin omitted)

### Community 0 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 1 - "factories.ts"
Cohesion: 0.07
Nodes (76): drizzle-orm, vitest, main(), instant, TodayPage(), instant, WorkspaceLayout(), instant (+68 more)

### Community 2 - "Tasks"
Cohesion: 0.12
Nodes (16): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.2: Create with numbering, and notifications, Task 4.3: Days worked (+8 more)

### Community 3 - "Tasks"
Cohesion: 0.13
Nodes (15): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module (+7 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "Sprint 5: Daily plan"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker (+4 more)

### Community 7 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.2: Board day query, Task 7.3: Day tab UI (+5 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.15
Nodes (13): Coverage (deploy checks), Done when, Manual test script (on the live app), Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards, Task 10.3: Neon and Vercel (owner, guided) (+5 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "services/projects.ts"
Cohesion: 0.11
Nodes (32): instant, ProjectsPage(), CreateProjectForm(), handleSubmit(), ErrorAlert(), ProjectRowView(), handleRename(), ProjectsTable() (+24 more)

### Community 11 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.1: Users tab, Task 3.2: Projects, Task 3.3: Project members and leads (+4 more)

### Community 12 - "Authentication and permissions"
Cohesion: 0.22
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 13 - "Button"
Cohesion: 0.17
Nodes (12): react, DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES, instant, SchedulePage(), LoginPage() (+4 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 17 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "services/workspaces.ts"
Cohesion: 0.19
Nodes (13): CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema, UpdateWorkspaceInput, updateWorkspaceSchema, createWorkspace() (+5 more)

### Community 20 - "users-tab.tsx"
Cohesion: 0.21
Nodes (15): instant, UsersPage(), AddExistingUserForm(), handleSubmit(), CreateUserForm(), handleSubmit(), ErrorAlert(), MembersTable() (+7 more)

### Community 21 - "result.ts"
Cohesion: 0.31
Nodes (10): zod, defineAction(), changePasswordSchema, ActionResult, ErrorCode, fail(), fromZodError(), getActor() (+2 more)

### Community 22 - "env.ts"
Cohesion: 0.24
Nodes (6): Task 1.2: Environment and logging, LOCAL_HOSTNAMES, main(), register(), envSchema, parseEnv()

### Community 23 - "admin/page.tsx"
Cohesion: 0.33
Nodes (9): AdminPage(), instant, WorkspaceAdminsForm(), handleSubmit(), WorkspaceAdminsRoster(), WsAdminRow, createWsAdminAction, listWorkspaceAdmins() (+1 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 26 - "actions/users.ts"
Cohesion: 0.19
Nodes (18): AdminRow(), handleResetPassword(), run(), MemberRow(), handleReset(), addExistingUserSchema, createUserSchema, createWsAdminSchema (+10 more)

### Community 27 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 28 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 29 - "create-workspace-form.tsx"
Cohesion: 0.42
Nodes (6): CreateWorkspaceForm(), handleNameChange(), handleSubmit(), isValidSlug(), slugify(), createWorkspaceAction

### Community 31 - "Architecture overview"
Cohesion: 0.07
Nodes (25): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables, Approach (+17 more)

### Community 32 - "time.ts"
Cohesion: 0.05
Nodes (60): Acceptance criteria, Build verification (future work), Test levels, Testing, Shared names, Acceptance (foundation checks), Global constraints, Manual test script (+52 more)

### Community 33 - "errorMessage"
Cohesion: 0.42
Nodes (6): ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, errorMessage(), changePassword

### Community 34 - "schema.test.ts"
Cohesion: 0.09
Nodes (35): Testing, account, session, user, verification, blockers, dayPlans, planEntries (+27 more)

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

### Community 44 - "(app)/layout.tsx"
Cohesion: 0.14
Nodes (10): better-auth@1.6.35, better-auth, GET, POST, AppLayout(), instant, AppHeader(), authClient (+2 more)

### Community 46 - "authz.test.ts"
Cohesion: 0.08
Nodes (22): Action, Resource, adminInA, adminOfA, memberInA, memberInB, memberOfA, memberOfAActor (+14 more)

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

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "project-board/functionality.md"
Cohesion: 0.29
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 56 - "work-items/screens.md"
Cohesion: 0.11
Nodes (16): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project) (+8 more)

### Community 57 - "Workspaces and projects: screens"
Cohesion: 0.13
Nodes (12): Header bell (every page), Notifications: screens, `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins), `/admin`: Workspaces section (Super Admin only) (+4 more)

### Community 58 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): geistMono, geistSans, metadata

### Community 59 - "log.ts"
Cohesion: 0.53
Nodes (3): logError(), logInfo(), serializeError()

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `factories.ts` to `time.ts`, `Tasks`, `services/projects.ts`, `Button`, `authz.test.ts`, `services/workspaces.ts`, `users-tab.tsx`, `result.ts`, `admin/page.tsx`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `factories.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06993548387096774 - nodes in this community are weakly interconnected._
- **Why does `Shared names` connect `time.ts` to `factories.ts`, `actions/users.ts`, `Implementation sprints`, `result.ts`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Should `Tasks` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `Shared conventions` connect `Implementation sprints` to `time.ts`, `schema.test.ts`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Should `Tasks` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._