# Graph Report - dinacharya  (2026-12-03)

## Corpus Check
- 148 files · ~63,603 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 927 nodes · 1917 edges · 50 communities (45 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 39 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a0812218`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- docs/README.md
- factories.ts
- Tasks
- Tasks
- Daily plan and EOD: functionality
- Work items: functionality
- Sprint 5: Daily plan
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- Sprint 6: EOD, day lock and blockers
- Sprint 3: Workspace settings and memberships
- Authentication and permissions
- Sprint 9: Scheduler and bell
- Configuration and deploy
- Project board: functionality
- Users and auth: functionality
- Sprint 8: Leave and holidays
- Day tab
- result.ts
- Data model
- Decisions and sources
- `/today`: the member's home page
- services/users.ts
- Blockers: functionality
- data-model.md
- Workspaces and projects: functionality
- time.ts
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
- next
- @playwright/test
- authz.test.ts
- eslint.config.mjs
- allowBuilds
- Dinacharya
- AGENTS.md
- Error handling
- users-and-auth/screens.md
- work-items/screens.md
- Workspaces and projects: screens

## God Nodes (most connected - your core abstractions)
1. `AppError` - 35 edges
2. `drizzle-orm` - 31 edges
3. `vitest` - 25 edges
4. `assertCan()` - 24 edges
5. `db` - 24 edges
6. `next` - 24 edges
7. `errorMessage()` - 18 edges
8. `requireActor()` - 17 edges
9. `Button()` - 17 edges
10. `ok()` - 16 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts
- `Task 8.2: Holidays service` --references--> `previousWorkingDay()`  [INFERRED]
  docs/sprints/sprint-08-leave-and-holidays.md → src/server/time.ts
- `Shared names` --references--> `AppError`  [INFERRED]
  docs/sprints/README.md → src/server/result.ts
- `Task 2.2: Actor, session and actions` --references--> `AppError`  [INFERRED]
  docs/sprints/sprint-02-login-and-super-admin.md → src/server/result.ts

## Import Cycles
- None detected.

## Communities (50 total, 5 thin omitted)

### Community 0 - "docs/README.md"
Cohesion: 0.23
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 1 - "factories.ts"
Cohesion: 0.08
Nodes (48): drizzle-orm, vitest, LOCAL_HOSTNAMES, main(), main(), instant, TodayPage(), register() (+40 more)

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

### Community 10 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 11 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.1: Users tab, Task 3.2: Projects, Task 3.3: Project members and leads (+4 more)

### Community 12 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 13 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.1: Bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+3 more)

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

### Community 19 - "result.ts"
Cohesion: 0.08
Nodes (32): zod, ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, isValidSlug(), CreateWorkspaceInput, createWorkspaceSchema (+24 more)

### Community 23 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 26 - "services/users.ts"
Cohesion: 0.07
Nodes (70): react@19.3.1, react, CreateWorkspaceForm(), handleNameChange(), handleSubmit(), AdminPage(), instant, AdminRow() (+62 more)

### Community 27 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 31 - "Workspaces and projects: functionality"
Cohesion: 0.05
Nodes (36): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+28 more)

### Community 32 - "time.ts"
Cohesion: 0.07
Nodes (49): Acceptance criteria, Build verification (future work), Test levels, Testing, Definition of done (every sprint), Demo data, Execution mode, How a sprint runs (+41 more)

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
Cohesion: 0.09
Nodes (22): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+14 more)

### Community 42 - "dotenv"
Cohesion: 0.16
Nodes (8): pg@8.23.1, dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, pg, root, root

### Community 43 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+8 more)

### Community 44 - "next"
Cohesion: 0.06
Nodes (31): nextConfig, better-auth@1.6.35, better-auth, next, GET, POST, AppLayout(), instant (+23 more)

### Community 46 - "authz.test.ts"
Cohesion: 0.10
Nodes (18): Action, Resource, adminInA, adminOfA, memberInA, memberInB, memberOfA, memberOfAActor (+10 more)

### Community 47 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 50 - "Dinacharya"
Cohesion: 0.50
Nodes (3): Commands, Dinacharya, Local setup

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "users-and-auth/screens.md"
Cohesion: 0.18
Nodes (9): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens (+1 more)

### Community 56 - "work-items/screens.md"
Cohesion: 0.18
Nodes (9): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins) (+1 more)

### Community 57 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (7): Header bell (every page), Notifications: screens, `/admin`: Workspaces section (Super Admin only), App header (every page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Shared conventions` connect `time.ts` to `schema.test.ts`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `factories.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08456760630673674 - nodes in this community are weakly interconnected._
- **Why does `Implementation sprints` connect `time.ts` to `docs/README.md`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `Tasks` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._
- **Why does `Shared names` connect `time.ts` to `services/users.ts`, `result.ts`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Should `Tasks` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._