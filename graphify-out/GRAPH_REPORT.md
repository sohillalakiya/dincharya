# Graph Report - dinacharya  (2026-12-04)

## Corpus Check
- 242 files · ~123,297 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1523 nodes · 4568 edges · 89 communities (85 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 90 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `10be5242`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db/index.ts
- Tasks
- board/page.tsx
- Daily plan and EOD: functionality
- Work items: functionality
- AppError
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- action.ts
- actions/blockers.ts
- (app)/layout.tsx
- Configuration and deploy
- Project board: functionality
- errorMessage
- ok
- Day tab
- work-items-list.tsx
- `/today`: the member's home page
- assertCan
- Tasks
- services/tags.ts
- Decisions and sources
- actions/day-plans.ts
- services/projects.ts
- schema.test.ts
- Blockers: functionality
- server/seed-demo.ts
- time.ts
- Architecture overview
- services/day-plans.ts
- projects-tab.tsx
- schema/workspaces.ts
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
- server/auth.ts
- validation/workspaces.ts
- Sprint 5: Daily plan
- allowBuilds
- Leave and holidays: functionality
- Dinacharya
- AGENTS.md
- notifications/screens.md
- result.ts
- Error handling
- Dinacharya: docs
- addEntry
- server/auth.ts
- validation/work-items.ts
- actions/users.ts
- Data model
- today.ts
- queries/projects.ts
- work-items/functionality.md
- Sprint 6: EOD, day lock and blockers
- queries/work-items.ts
- Sprint 9: Scheduler and bell
- day.ts
- next
- Notifications: functionality
- Users and auth: functionality
- Implementation sprints
- Testing
- schema/work-items.ts
- log.ts
- Sprint 8: Leave and holidays
- Button
- data-model.md
- leave-and-holidays/screens.md
- actions/eod.ts
- session.ts
- day.ts
- Users and auth: screens
- Sprint 2: Login and Super Admin
- app/layout.tsx
- Notifications: screens
- dotenv
- new-item-dialog.tsx
- Sprint 3: Workspace settings and memberships

## God Nodes (most connected - your core abstractions)
1. `AppError` - 107 edges
2. `drizzle-orm` - 66 edges
3. `assertCan()` - 65 edges
4. `db` - 58 edges
5. `ok()` - 57 edges
6. `vitest` - 52 edges
7. `errorMessage()` - 49 edges
8. `Button()` - 49 edges
9. `makeOrg()` - 48 edges
10. `next` - 48 edges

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

## Communities (89 total, 4 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.14
Nodes (44): Task 4.2: Create with numbering, and notifications, drizzle-orm, vitest, db, actorFor(), APP_AND_AUTH_TABLES, resetDb(), Db (+36 more)

### Community 2 - "Tasks"
Cohesion: 0.22
Nodes (9): Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module, Task 2.4: Login and change password, Task 2.5: App shell, Task 2.6: Workspaces, Task 2.7: Memberships and workspace admins, Task 2.8: Demo seed, first version (+1 more)

### Community 3 - "board/page.tsx"
Cohesion: 0.12
Nodes (22): BoardPage(), instant, toArray(), BlockerList(), BoardBlockerList(), toBlockerRow(), BoardHeader(), BoardSummaryCounts() (+14 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "AppError"
Cohesion: 0.15
Nodes (34): Task 4.5: Status, assignee, cancel and un-cancel, workItemLink(), assertCan(), Db, leadRecipients(), NotificationType, notify(), Tx (+26 more)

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
Nodes (32): Action, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm (+24 more)

### Community 11 - "action.ts"
Cohesion: 0.35
Nodes (8): zod, defineAction(), changePasswordSchema, fail(), fromZodError(), getActor(), actor, schema

### Community 12 - "actions/blockers.ts"
Cohesion: 0.28
Nodes (7): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema

### Community 13 - "(app)/layout.tsx"
Cohesion: 0.29
Nodes (6): AppLayout(), instant, AppHeader(), authClient, listSwitcher(), SwitcherWorkspace

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "errorMessage"
Cohesion: 0.11
Nodes (24): CreateWorkspaceForm(), handleSubmit(), run(), DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES, run() (+16 more)

### Community 17 - "ok"
Cohesion: 0.15
Nodes (33): ErrorAlert(), PRIORITY_OPTIONS, TYPE_OPTIONS, useActionRunner(), WorkItemAddNote(), WorkItemAssigneeControl(), WorkItemCancelControls(), WorkItemDailyLog() (+25 more)

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "work-items-list.tsx"
Cohesion: 0.17
Nodes (14): TagInput(), TagLike, CreateWorkItemForm(), handleSubmit(), ErrorAlert(), PRIORITY_OPTIONS, STATUS_OPTIONS, TYPE_OPTIONS (+6 more)

### Community 20 - "`/today`: the member's home page"
Cohesion: 0.22
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 21 - "assertCan"
Cohesion: 0.25
Nodes (15): Task 3.1: Users tab, Resource, ensureWorkspaceMember(), removeWorkspaceMember(), assertWorkspaceInOrg(), addExistingUser(), assertPasswordLength(), createUser() (+7 more)

### Community 22 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.07
Nodes (47): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+39 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "actions/day-plans.ts"
Cohesion: 0.13
Nodes (20): Task 5.2: Plan entries, move(), addEntryActionSchema, createAndPlanWorkItemActionSchema, markNoWorkActionSchema, removeEntryActionSchema, reorderEntriesSchema, searchPlannableItemsSchema (+12 more)

### Community 26 - "services/projects.ts"
Cohesion: 0.26
Nodes (12): Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, archiveProject(), createProject(), Db, isUniqueViolation() (+4 more)

### Community 27 - "schema.test.ts"
Cohesion: 0.18
Nodes (13): Testing, dayPlans, planEntries, planEntryStatusEnum, checkRunKindEnum, checkRuns, workItems, projects (+5 more)

### Community 28 - "Blockers: functionality"
Cohesion: 0.17
Nodes (10): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+2 more)

### Community 29 - "server/seed-demo.ts"
Cohesion: 0.15
Nodes (23): Task 3.3: Project members and leads, Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), seedDemo(), SeedDemoResult, WEB_TEAM_SCHEDULE (+15 more)

### Community 30 - "time.ts"
Cohesion: 0.20
Nodes (23): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, instant, TodayPage(), getTodayView(), loadOpenBlockerSet() (+15 more)

### Community 31 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.13
Nodes (20): AddEntryInput, addEntrySchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, MarkNoWorkInput, markNoWorkSchema, RemoveEntryInput, removeEntrySchema (+12 more)

### Community 33 - "projects-tab.tsx"
Cohesion: 0.26
Nodes (13): CreateProjectForm(), handleSubmit(), ErrorAlert(), ProjectRowView(), handleRename(), ProjectsTable(), useActionRunner(), buttonVariants (+5 more)

### Community 34 - "schema/workspaces.ts"
Cohesion: 0.21
Nodes (12): user, blockers, holidays, leavePartEnum, leaves, notifications, organizations, projectMemberRoleEnum (+4 more)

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
Nodes (25): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+17 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.17
Nodes (15): @playwright/test@1.65.2, @playwright/test, WEB_TEAM_SCHEDULE, ASHA_EMAIL, ASHA_PASSWORD, Db, LEO_EMAIL, LEO_PASSWORD (+7 more)

### Community 43 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+8 more)

### Community 44 - "services/workspaces.ts"
Cohesion: 0.29
Nodes (9): createWorkspaceSchema, updateWorkspaceSchema, ErrorCode, createWorkspace(), Db, DEFAULT_SCHEDULE, isUniqueViolation(), resolveSchedule() (+1 more)

### Community 45 - "server/auth.ts"
Cohesion: 0.15
Nodes (10): better-auth@1.6.35, better-auth, GET, POST, config, auth, account, session (+2 more)

### Community 46 - "validation/workspaces.ts"
Cohesion: 0.21
Nodes (8): handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, nameField, scheduleFields, timeSchema, UpdateWorkspaceInput

### Community 47 - "Sprint 5: Daily plan"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow (+2 more)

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
Cohesion: 0.11
Nodes (22): instant, WorkspaceLayout(), instant, ProjectLayout(), instant, ProjectPage(), instant, WorkspaceSettingsLayout() (+14 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 56 - "addEntry"
Cohesion: 0.23
Nodes (13): Task 5.3: Submit plan and "no work today", markNoWorkAction, submitPlanAction, undoNoWorkAction, addEntry(), createAndPlanWorkItem(), findDayPlan(), findOrCreateDayPlan() (+5 more)

### Community 57 - "server/auth.ts"
Cohesion: 0.21
Nodes (7): Task 1.2: Environment and logging, LOCAL_HOSTNAMES, main(), register(), env, envSchema, parseEnv()

### Community 58 - "validation/work-items.ts"
Cohesion: 0.19
Nodes (11): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, titleField, typeField (+3 more)

### Community 59 - "actions/users.ts"
Cohesion: 0.11
Nodes (33): AdminRow(), handleResetPassword(), run(), WorkspaceAdminsForm(), handleSubmit(), WorkspaceAdminsRoster(), WsAdminRow, AddExistingUserForm() (+25 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "today.ts"
Cohesion: 0.13
Nodes (19): estimateDays, isOverEstimate(), Db, getSuggestions(), loadProjectForSearch(), PlannableItemSummary, searchPlannableItems(), todaysPlannedItemIds() (+11 more)

### Community 62 - "queries/projects.ts"
Cohesion: 0.10
Nodes (31): AddMemberForm(), handleSubmit(), ErrorAlert(), MemberRow(), MembersTable(), useActionRunner(), run(), instant (+23 more)

### Community 63 - "work-items/functionality.md"
Cohesion: 0.15
Nodes (11): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles, Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail (+3 more)

### Community 64 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 65 - "queries/work-items.ts"
Cohesion: 0.11
Nodes (27): instant, WorkItemDetailPage(), instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemFilters(), setParam() (+19 more)

### Community 66 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.1: Bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+3 more)

### Community 67 - "day.ts"
Cohesion: 0.11
Nodes (25): isMemberOn(), DayPlanSnapshot, EodState, eodState(), EodStateInput, LeavePart, PlanState, planState() (+17 more)

### Community 68 - "next"
Cohesion: 0.14
Nodes (10): nextConfig, next, react, LoginPage(), ErrorAlert(), RaiseBlockerDialog(), handleSubmit(), useActionRunner() (+2 more)

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 71 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 72 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 73 - "schema/work-items.ts"
Cohesion: 0.25
Nodes (7): tags, workItemNoteKindEnum, workItemNotes, workItemPriorityEnum, workItemStatusEnum, workItemTags, workItemTypeEnum

### Community 74 - "log.ts"
Cohesion: 0.53
Nodes (3): logError(), logInfo(), serializeError()

### Community 75 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

### Community 76 - "Button"
Cohesion: 0.20
Nodes (23): EodForm(), EodRow(), EodStatus, initialRows(), initialStatus(), RowState, STATUS_OPTIONS, BlockedBadge() (+15 more)

### Community 78 - "leave-and-holidays/screens.md"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 79 - "actions/eod.ts"
Cohesion: 0.33
Nodes (5): EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema

### Community 80 - "session.ts"
Cohesion: 0.18
Nodes (14): AdminPage(), instant, can(), createDb(), Db, Db, SwitcherProject, Db (+6 more)

### Community 81 - "day.ts"
Cohesion: 0.13
Nodes (17): COUNT_LABELS, Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), BoardCounts, BoardDay, BoardEntry (+9 more)

### Community 82 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 83 - "Sprint 2: Login and Super Admin"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Test plan

### Community 84 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): geistMono, geistSans, metadata

### Community 86 - "dotenv"
Cohesion: 0.16
Nodes (9): dotenv@18.0.10, dotenv, main(), Db, SeedInput, SeedResult, globalSetup(), root (+1 more)

### Community 87 - "new-item-dialog.tsx"
Cohesion: 0.22
Nodes (12): ErrorAlert(), NewItemDialog(), handleSubmit(), TYPE_OPTIONS, useActionRunner(), run(), formatTime(), TodaySections() (+4 more)

### Community 88 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `AppError` to `db/index.ts`, `Tasks`, `board/page.tsx`, `authz.test.ts`, `action.ts`, `assertCan`, `services/tags.ts`, `actions/day-plans.ts`, `services/projects.ts`, `server/seed-demo.ts`, `time.ts`, `services/day-plans.ts`, `services/workspaces.ts`, `result.ts`, `addEntry`, `today.ts`, `queries/projects.ts`, `queries/work-items.ts`, `day.ts`, `session.ts`, `day.ts`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14352501168770454 - nodes in this community are weakly interconnected._
- **Why does `localDate()` connect `time.ts` to `services/day-plans.ts`, `day.ts`, `AppError`, `fixtures.ts`, `day.ts`, `today.ts`, `Tasks`, `addEntry`, `server/seed-demo.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `board/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12183908045977011 - nodes in this community are weakly interconnected._
- **Why does `Shared conventions` connect `Implementation sprints` to `schema.test.ts`, `time.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._