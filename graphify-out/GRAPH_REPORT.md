# Graph Report - dinacharya  (2026-12-03)

## Corpus Check
- 181 files · ~78,496 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1125 nodes · 2668 edges · 71 communities (66 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 61 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7013797b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- docs/README.md
- db/index.ts
- Tasks
- queries/work-items.ts
- Daily plan and EOD: functionality
- Work items: functionality
- action.ts
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- AppError
- actions/projects.ts
- features/README.md
- session.ts
- Configuration and deploy
- Project board: functionality
- Users and auth: functionality
- Sprint 5: Daily plan
- Day tab
- actions/workspaces.ts
- `/today`: the member's home page
- actions/users.ts
- Tasks
- server/seed-demo.ts
- Decisions and sources
- Workspaces and projects: functionality
- ok
- Blockers: functionality
- fixtures.ts
- members.tsx
- Architecture overview
- time.ts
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
- proxy.ts
- Sprint 6: EOD, day lock and blockers
- authz.test.ts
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
- next
- result.ts
- Data model
- users-tab.tsx
- (app)/layout.tsx
- Authentication and permissions
- app/layout.tsx
- localDate
- Testing
- Implementation sprints
- Sprint 3: Workspace settings and memberships
- Notifications: functionality
- Sprint 1: Foundation

## God Nodes (most connected - your core abstractions)
1. `AppError` - 61 edges
2. `drizzle-orm` - 40 edges
3. `assertCan()` - 37 edges
4. `db` - 37 edges
5. `next` - 33 edges
6. `vitest` - 33 edges
7. `requireActor()` - 29 edges
8. `errorMessage()` - 27 edges
9. `ok()` - 26 edges
10. `Button()` - 25 edges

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

## Communities (71 total, 5 thin omitted)

### Community 0 - "docs/README.md"
Cohesion: 0.23
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 1 - "db/index.ts"
Cohesion: 0.09
Nodes (44): better-auth, dotenv, vitest, LOCAL_HOSTNAMES, main(), main(), GET, POST (+36 more)

### Community 2 - "Tasks"
Cohesion: 0.13
Nodes (15): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+7 more)

### Community 3 - "queries/work-items.ts"
Cohesion: 0.07
Nodes (41): instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemDailyLog(), WorkItemDetailView(), WorkItemEstimatePanel(), WorkItemHeader() (+33 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "action.ts"
Cohesion: 0.06
Nodes (38): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module (+30 more)

### Community 7 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.2: Board day query, Task 7.3: Day tab UI (+5 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.15
Nodes (13): Coverage (deploy checks), Done when, Manual test script (on the live app), Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards, Task 10.3: Neon and Vercel (owner, guided) (+5 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "AppError"
Cohesion: 0.22
Nodes (24): Task 3.1: Users tab, assertCan(), AppError, addMemberToProject(), addProjectMember(), addWorkspaceMember(), Db, ensureWorkspaceMember() (+16 more)

### Community 11 - "actions/projects.ts"
Cohesion: 0.16
Nodes (15): AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField, ProjectIdInput, projectIdSchema (+7 more)

### Community 12 - "features/README.md"
Cohesion: 0.18
Nodes (9): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins) (+1 more)

### Community 13 - "session.ts"
Cohesion: 0.12
Nodes (19): instant, TodayPage(), instant, can(), Resource, createDb(), notify(), Db (+11 more)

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
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker (+4 more)

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "actions/workspaces.ts"
Cohesion: 0.18
Nodes (13): CreateWorkspaceForm(), handleNameChange(), handleSubmit(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField (+5 more)

### Community 20 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 21 - "actions/users.ts"
Cohesion: 0.17
Nodes (20): AdminRow(), handleResetPassword(), run(), WorkspaceAdminsForm(), handleSubmit(), WsAdminRow, handleReset(), addExistingUserSchema (+12 more)

### Community 22 - "Tasks"
Cohesion: 0.20
Nodes (10): Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration, Task 1.5: Better Auth wiring, Task 1.6: Result types, Task 1.7: Time helper, Task 1.8: Test harness (+2 more)

### Community 23 - "server/seed-demo.ts"
Cohesion: 0.15
Nodes (24): Task 3.2: Projects, Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), seedDemo(), SeedDemoResult, archiveProject() (+16 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 26 - "ok"
Cohesion: 0.27
Nodes (14): CreateProjectForm(), handleSubmit(), ErrorAlert(), ProjectRowView(), handleRename(), ProjectsTable(), useActionRunner(), Button() (+6 more)

### Community 27 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 28 - "fixtures.ts"
Cohesion: 0.18
Nodes (6): @playwright/test@1.65.2, @playwright/test, WEB_PROJECT_KEY, WEB_TEAM_SLUG, WENDY_EMAIL, WENDY_PASSWORD

### Community 29 - "members.tsx"
Cohesion: 0.30
Nodes (11): AddMemberForm(), handleSubmit(), ErrorAlert(), MemberRow(), MembersTable(), useActionRunner(), addProjectMemberAction, removeProjectMemberAction (+3 more)

### Community 31 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 32 - "time.ts"
Cohesion: 0.29
Nodes (16): Shared names, Task 5.1: Today view, Task 9.3: `runDueChecks`, dueAt(), dueTimeFor(), isLocked(), isoDayOfWeek(), isPastDue() (+8 more)

### Community 33 - "schedule/form.tsx"
Cohesion: 0.15
Nodes (17): react@19.3.1, react, run(), run(), DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES (+9 more)

### Community 34 - "schema.test.ts"
Cohesion: 0.09
Nodes (37): Testing, Task 4.2: Create with numbering, and notifications, drizzle-orm, account, session, user, verification, blockers (+29 more)

### Community 36 - "env"
Cohesion: 0.07
Nodes (32): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+24 more)

### Community 37 - "package.json"
Cohesion: 0.08
Nodes (31): @base-ui/react@^1.9.0, shadcn@^4.23.1, devDependencies, dotenv@18.0.10, drizzle-kit@0.31.11, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15 (+23 more)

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
Nodes (19): dependencies, better-auth@1.6.35, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+11 more)

### Community 42 - "dotenv"
Cohesion: 0.22
Nodes (4): pg@8.23.1, pg, root, root

### Community 43 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+8 more)

### Community 45 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.1: Submit and edit EOD, Task 6.2: Day lock on read, Task 6.3: Yesterday section (+4 more)

### Community 46 - "authz.test.ts"
Cohesion: 0.08
Nodes (23): Action, adminInA, adminOfA, adminOfB, memberInA, memberInB, memberOfA, memberOfAActor (+15 more)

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

### Community 58 - "next"
Cohesion: 0.12
Nodes (17): nextConfig, next, AdminPage(), instant, WorkspaceAdminsRoster(), instant, WorkspaceLayout(), instant (+9 more)

### Community 59 - "result.ts"
Cohesion: 0.17
Nodes (18): instant, ProjectLayout(), instant, ProjectPage(), instant, WorkItemDetailPage(), instant, ProjectMembersPage() (+10 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "users-tab.tsx"
Cohesion: 0.25
Nodes (14): UsersPage(), AddExistingUserForm(), handleSubmit(), CreateUserForm(), handleSubmit(), ErrorAlert(), MemberRow(), MembersTable() (+6 more)

### Community 62 - "(app)/layout.tsx"
Cohesion: 0.23
Nodes (6): AppLayout(), instant, LoginPage(), AppHeader(), authClient, SwitcherWorkspace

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

### Community 67 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 68 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow (+2 more)

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Sprint 1: Foundation"
Cohesion: 0.33
Nodes (6): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Test plan

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `AppError` to `time.ts`, `db/index.ts`, `queries/work-items.ts`, `action.ts`, `session.ts`, `authz.test.ts`, `server/seed-demo.ts`, `next`, `result.ts`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09275594760759155 - nodes in this community are weakly interconnected._
- **Why does `Shared names` connect `time.ts` to `localDate`, `Implementation sprints`, `action.ts`, `AppError`, `actions/users.ts`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `Tasks` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `Implementation sprints` connect `Implementation sprints` to `docs/README.md`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Should `queries/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06568832983927324 - nodes in this community are weakly interconnected._