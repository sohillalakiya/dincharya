# Graph Report - dinacharya  (2026-12-04)

## Corpus Check
- 208 files · ~102,756 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1360 nodes · 3795 edges · 82 communities (80 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 88 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e51199c1`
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
- plannable.ts
- Configuration and deploy
- Project board: functionality
- Users and auth: functionality
- (app)/layout.tsx
- Day tab
- services/work-items.ts
- `/today`: the member's home page
- ok
- Tasks
- services/tags.ts
- Decisions and sources
- tags-tab.tsx
- actions/projects.ts
- addEntry
- time.ts
- Sprint 4: Work items and tags
- overview.md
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
- react
- Error handling
- features/README.md
- server/seed-demo.ts
- better-auth
- fixtures.ts
- users-tab.tsx
- Data model
- Users and auth: screens
- services/users.ts
- Authentication and permissions
- create-workspace-form.tsx
- Sprint 3: Workspace settings and memberships
- Tasks
- admin/page.tsx
- next
- Notifications: functionality
- plannable.ts
- settings/layout.tsx
- log.ts
- Sprint 6: EOD, day lock and blockers
- Testing
- Sprint 8: Leave and holidays
- requireActor
- work-item-notes.ts
- Sprint 9: Scheduler and bell
- Leave and holidays: screens
- docs/README.md
- Tasks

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
- `Task 4.6: Edit and delete` --references--> `updateWorkItem()`  [INFERRED]
  docs/sprints/sprint-04-work-items-and-tags.md → src/server/services/work-items.ts
- `Review focus` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts
- `Task 1.7: Time helper` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts

## Import Cycles
- None detected.

## Communities (82 total, 2 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.10
Nodes (52): Task 4.2: Create with numbering, and notifications, drizzle-orm, vitest, main(), instant, auth, createDb(), db (+44 more)

### Community 2 - "result.ts"
Cohesion: 0.31
Nodes (10): zod, defineAction(), changePasswordSchema, ActionResult, ErrorCode, fail(), fromZodError(), getActor() (+2 more)

### Community 3 - "queries/work-items.ts"
Cohesion: 0.12
Nodes (25): instant, WorkItemDetailPage(), instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemFilters(), setParam() (+17 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "errorMessage"
Cohesion: 0.20
Nodes (14): run(), run(), useActionRunner(), run(), run(), ErrorAlert(), NewItemDialog(), handleSubmit() (+6 more)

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
Nodes (30): Action, adminInA, adminOfA, adminOfB, dayPlanOwnedByOther, dayPlanOwnedByPm, memberInA, memberInB (+22 more)

### Community 11 - "ok"
Cohesion: 0.15
Nodes (16): TagInput(), TagLike, CreateWorkItemForm(), handleSubmit(), ErrorAlert(), PRIORITY_OPTIONS, STATUS_OPTIONS, TYPE_OPTIONS (+8 more)

### Community 12 - "Tasks"
Cohesion: 0.13
Nodes (15): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module (+7 more)

### Community 13 - "plannable.ts"
Cohesion: 0.14
Nodes (25): instant, TodayPage(), EntriesList(), move(), ErrorAlert(), ItemPicker(), OverEstimateBadge(), SearchBox() (+17 more)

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
Cohesion: 0.22
Nodes (7): AppLayout(), instant, LoginPage(), AppHeader(), authClient, listSwitcher(), SwitcherWorkspace

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "services/work-items.ts"
Cohesion: 0.15
Nodes (28): Task 4.5: Status, assignee, cancel and un-cancel, updateWorkItemSchema, cancelWorkItemAction, changeAssigneeAction, changeStatusAction, deleteNoteAction, deleteWorkItemAction, uncancelWorkItemAction (+20 more)

### Community 20 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 21 - "ok"
Cohesion: 0.28
Nodes (20): Button(), ErrorAlert(), PRIORITY_OPTIONS, TYPE_OPTIONS, useActionRunner(), WorkItemAddNote(), WorkItemAssigneeControl(), WorkItemCancelControls() (+12 more)

### Community 22 - "Tasks"
Cohesion: 0.09
Nodes (21): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+13 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.14
Nodes (25): Task 4.8: Tags, isValidTagName(), normalizeTagName(), TAG_COLORS, TagColor, Db, deleteTag(), DeleteTagInput (+17 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "tags-tab.tsx"
Cohesion: 0.36
Nodes (9): ErrorAlert(), TagRow, TagRowView(), handleRename(), TagsTable(), useActionRunner(), deleteTagAction, recolorTagAction (+1 more)

### Community 26 - "actions/projects.ts"
Cohesion: 0.06
Nodes (57): Task 3.2: Projects, AddMemberForm(), handleSubmit(), ErrorAlert(), MemberRow(), MembersTable(), useActionRunner(), run() (+49 more)

### Community 27 - "addEntry"
Cohesion: 0.17
Nodes (17): Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, markNoWorkAction, submitPlanAction, undoNoWorkAction (+9 more)

### Community 28 - "time.ts"
Cohesion: 0.21
Nodes (21): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, isMemberOn(), dueAt(), dueTimeFor(), isLocked() (+13 more)

### Community 29 - "Sprint 4: Work items and tags"
Cohesion: 0.16
Nodes (11): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens, Coverage, Done when, Manual test script (+3 more)

### Community 30 - "overview.md"
Cohesion: 0.24
Nodes (3): Header bell (every page), Notifications: screens, Features

### Community 31 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.09
Nodes (39): Task 5.2: Plan entries, EntryRow(), addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema (+31 more)

### Community 33 - "schedule/form.tsx"
Cohesion: 0.31
Nodes (6): DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES, withCurrentTimezone(), updateWorkspaceAction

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
Cohesion: 0.16
Nodes (8): pg@8.23.1, dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, pg, root, root

### Community 43 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+8 more)

### Community 44 - "services/workspaces.ts"
Cohesion: 0.19
Nodes (13): CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema, UpdateWorkspaceInput, updateWorkspaceSchema, createWorkspace() (+5 more)

### Community 45 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

### Community 46 - "validation/work-items.ts"
Cohesion: 0.17
Nodes (12): estimateDays, isOverEstimate(), CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema (+4 more)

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

### Community 53 - "react"
Cohesion: 0.33
Nodes (7): react@19.3.1, react, ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, changePassword

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "features/README.md"
Cohesion: 0.17
Nodes (10): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+2 more)

### Community 56 - "server/seed-demo.ts"
Cohesion: 0.22
Nodes (17): Task 3.3: Project members and leads, Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), seedDemo(), SeedDemoResult, WEB_TEAM_SCHEDULE (+9 more)

### Community 57 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 58 - "fixtures.ts"
Cohesion: 0.16
Nodes (14): @playwright/test@1.65.2, @playwright/test, ASHA_EMAIL, ASHA_PASSWORD, Db, LEO_EMAIL, LEO_PASSWORD, RAVI_EMAIL (+6 more)

### Community 59 - "users-tab.tsx"
Cohesion: 0.15
Nodes (23): AdminRow(), handleResetPassword(), run(), WsAdminRow, instant, UsersPage(), AddExistingUserForm(), handleSubmit() (+15 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 62 - "services/users.ts"
Cohesion: 0.14
Nodes (32): Task 3.1: Users tab, addExistingUserSchema, createUserSchema, createWsAdminSchema, removeFromWorkspaceSchema, resetPasswordSchema, setWorkspaceRoleAction, setWorkspaceRoleSchema (+24 more)

### Community 63 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 64 - "create-workspace-form.tsx"
Cohesion: 0.42
Nodes (6): CreateWorkspaceForm(), handleNameChange(), handleSubmit(), isValidSlug(), slugify(), createWorkspaceAction

### Community 65 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 66 - "Tasks"
Cohesion: 0.29
Nodes (7): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 67 - "admin/page.tsx"
Cohesion: 0.36
Nodes (8): AdminPage(), instant, WorkspaceAdminsForm(), handleSubmit(), WorkspaceAdminsRoster(), createWsAdminAction, listWorkspaceAdmins(), listWorkspaces()

### Community 68 - "next"
Cohesion: 0.15
Nodes (5): nextConfig, next, geistMono, geistSans, metadata

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "plannable.ts"
Cohesion: 0.33
Nodes (7): Db, getSuggestions(), loadProjectForSearch(), PlannableItemSummary, searchPlannableItems(), todaysPlannedItemIds(), getDaysWorked()

### Community 71 - "settings/layout.tsx"
Cohesion: 0.47
Nodes (4): instant, WorkspaceSettingsLayout(), SettingsTabs(), TABS

### Community 72 - "log.ts"
Cohesion: 0.53
Nodes (3): logError(), logInfo(), serializeError()

### Community 73 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 74 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 75 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

### Community 76 - "requireActor"
Cohesion: 0.21
Nodes (11): instant, WorkspaceLayout(), instant, ProjectLayout(), instant, ProjectPage(), instant, SchedulePage() (+3 more)

### Community 77 - "work-item-notes.ts"
Cohesion: 0.18
Nodes (12): Db, NotificationType, notify(), Tx, addNote(), AddNoteInput, addNoteSchema, Db (+4 more)

### Community 78 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.1: Bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+3 more)

### Community 79 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 81 - "docs/README.md"
Cohesion: 0.22
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 82 - "Tasks"
Cohesion: 0.67
Nodes (3): Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `services/users.ts` to `db/index.ts`, `result.ts`, `queries/work-items.ts`, `authz.test.ts`, `Tasks`, `services/work-items.ts`, `services/tags.ts`, `actions/projects.ts`, `addEntry`, `time.ts`, `services/day-plans.ts`, `services/workspaces.ts`, `server/seed-demo.ts`, `users-tab.tsx`, `admin/page.tsx`, `plannable.ts`, `settings/layout.tsx`, `requireActor`, `work-item-notes.ts`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1006637168141593 - nodes in this community are weakly interconnected._
- **Why does `Shared conventions` connect `schema.test.ts` to `time.ts`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `queries/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12043010752688173 - nodes in this community are weakly interconnected._
- **Why does `Implementation sprints` connect `schema.test.ts` to `docs/README.md`?**
  _High betweenness centrality (0.084) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._