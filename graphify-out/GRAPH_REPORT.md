# Graph Report - dinacharya  (2026-12-05)

## Corpus Check
- 260 files · ~132,811 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1624 nodes · 4988 edges · 85 communities (79 shown, 6 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 100 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fc27217d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db/index.ts
- today.ts
- queries/work-items.ts
- Daily plan and EOD: functionality
- Work items: functionality
- services/blockers.ts
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- result.ts
- services/eod.ts
- (app)/layout.tsx
- Configuration and deploy
- Project board: functionality
- errorMessage
- ok
- Day tab
- work-items-list.tsx
- daily-plan-and-eod/functionality.md
- assertCan
- Tasks
- services/tags.ts
- Decisions and sources
- Tasks
- summary.ts
- Tasks
- work-items/functionality.md
- server/seed-demo.ts
- assertCan
- Architecture overview
- services/day-plans.ts
- actions/day-plans.ts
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
- AppError
- better-auth
- item-picker.tsx
- Button
- allowBuilds
- Leave and holidays: functionality
- Dinacharya
- AGENTS.md
- notifications/screens.md
- day.ts
- Error handling
- links.ts
- session.ts
- ok
- drizzle-kit
- users-tab.tsx
- Data model
- change-password/form.tsx
- memberships.ts
- settings/layout.tsx
- Sprint 6: EOD, day lock and blockers
- assertCan
- Sprint 9: Scheduler and bell
- removeEntry
- Notifications: screens
- Notifications: functionality
- Users and auth: functionality
- Testing
- next
- Sprint 8: Leave and holidays
- eod-form.tsx
- overview.md
- eslint.config.mjs
- Blockers: functionality
- cn
- Users and auth: screens
- app/layout.tsx
- Leave and holidays: screens
- react
- day.ts
- Dinacharya: docs

## God Nodes (most connected - your core abstractions)
1. `AppError` - 114 edges
2. `assertCan()` - 72 edges
3. `drizzle-orm` - 72 edges
4. `db` - 64 edges
5. `ok()` - 63 edges
6. `errorMessage()` - 59 edges
7. `Button()` - 57 edges
8. `vitest` - 54 edges
9. `next` - 53 edges
10. `makeOrg()` - 52 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Review focus` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts
- `Task 1.7: Time helper` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts
- `Test levels` --references--> `previousWorkingDay()`  [INFERRED]
  docs/architecture/testing.md → src/server/time.ts
- `Task 8.2: Holidays service` --references--> `previousWorkingDay()`  [INFERRED]
  docs/sprints/sprint-08-leave-and-holidays.md → src/server/time.ts

## Import Cycles
- None detected.

## Communities (85 total, 6 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.09
Nodes (62): Task 1.2: Environment and logging, Task 4.2: Create with numbering, and notifications, drizzle-orm, vitest, LOCAL_HOSTNAMES, main(), main(), register() (+54 more)

### Community 2 - "today.ts"
Cohesion: 0.19
Nodes (27): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, buildDateRange(), getSuggestions(), Db, getTodayView() (+19 more)

### Community 3 - "queries/work-items.ts"
Cohesion: 0.09
Nodes (32): BoardPage(), instant, toArray(), instant, parseFilters(), toArray(), WorkItemsPage(), BoardHeader() (+24 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "services/blockers.ts"
Cohesion: 0.13
Nodes (21): ErrorAlert(), RaiseBlockerDialog(), handleSubmit(), useActionRunner(), run(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput (+13 more)

### Community 7 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.15
Nodes (13): Coverage (deploy checks), Done when, Manual test script (on the live app), Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards, Task 10.3: Neon and Vercel (owner, guided) (+5 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (36): Action, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm (+28 more)

### Community 11 - "result.ts"
Cohesion: 0.06
Nodes (40): zod, handleNameChange(), isValidSlug(), slugify(), AddHolidayInput, addHolidaySchema, dateField, nameField (+32 more)

### Community 12 - "services/eod.ts"
Cohesion: 0.17
Nodes (10): estimateDays, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, Db, fieldError() (+2 more)

### Community 13 - "(app)/layout.tsx"
Cohesion: 0.22
Nodes (8): AppLayout(), instant, AppHeader(), authClient, Db, listSwitcher(), SwitcherProject, SwitcherWorkspace

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "errorMessage"
Cohesion: 0.16
Nodes (22): WorkspaceAdminsForm(), handleSubmit(), AddLeaveForm(), handleSubmit(), LeaveRow(), MyLeaveList(), PART_LABELS, useActionRunner() (+14 more)

### Community 17 - "ok"
Cohesion: 0.20
Nodes (21): BlockerList(), BlockerRowView(), ErrorAlert(), ErrorAlert(), PRIORITY_OPTIONS, TYPE_OPTIONS, useActionRunner(), run() (+13 more)

### Community 18 - "Day tab"
Cohesion: 0.17
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "work-items-list.tsx"
Cohesion: 0.16
Nodes (15): TagInput(), TagLike, WorkItemTags(), CreateWorkItemForm(), handleSubmit(), ErrorAlert(), PRIORITY_OPTIONS, STATUS_OPTIONS (+7 more)

### Community 20 - "daily-plan-and-eod/functionality.md"
Cohesion: 0.13
Nodes (13): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD, Coverage (+5 more)

### Community 21 - "assertCan"
Cohesion: 0.17
Nodes (22): Task 3.1: Users tab, addExistingUserSchema, createUserSchema, createWsAdminSchema, removeFromWorkspaceSchema, resetPasswordSchema, setWorkspaceRoleSchema, userIdSchema (+14 more)

### Community 22 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.11
Nodes (30): ErrorAlert(), TagRow, TagRowView(), handleRename(), TagsTable(), useActionRunner(), run(), isValidTagName() (+22 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "Tasks"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+5 more)

### Community 26 - "summary.ts"
Cohesion: 0.12
Nodes (22): isMemberOn(), DayPlanSnapshot, EodState, eodState(), EodStateInput, LeavePart, PlanState, planState() (+14 more)

### Community 27 - "Tasks"
Cohesion: 0.13
Nodes (15): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module (+7 more)

### Community 28 - "work-items/functionality.md"
Cohesion: 0.15
Nodes (11): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles, Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail (+3 more)

### Community 29 - "server/seed-demo.ts"
Cohesion: 0.18
Nodes (14): addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant(), nextMonday() (+6 more)

### Community 30 - "assertCan"
Cohesion: 0.15
Nodes (17): AdminPage(), instant, WorkspaceAdminsRoster(), instant, WorkspaceLayout(), HolidaysTable(), HolidaysPage(), instant (+9 more)

### Community 31 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.13
Nodes (26): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, addEntrySchema, createAndPlanWorkItemSchema (+18 more)

### Community 33 - "actions/day-plans.ts"
Cohesion: 0.13
Nodes (19): addEntryActionSchema, AddEntryInput, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, markNoWorkActionSchema, MarkNoWorkInput, removeEntryActionSchema, RemoveEntryInput (+11 more)

### Community 34 - "schema.test.ts"
Cohesion: 0.07
Nodes (45): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+37 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.10
Nodes (25): devDependencies, @playwright/test@1.65.2, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15, @types/node@^20, @types/pg@8.23.1, @types/react@^19 (+17 more)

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
Nodes (23): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0 (+15 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.08
Nodes (33): dotenv@18.0.10, dotenv, @playwright/test, createWorkItem(), loadActor(), WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, addDaysLocal() (+25 more)

### Community 43 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+8 more)

### Community 44 - "AppError"
Cohesion: 0.23
Nodes (14): Task 3.3: Project members and leads, Task 4.8: Tags, AppError, addMemberToProject(), addProjectMember(), Db, loadManagedProject(), removeProjectMember() (+6 more)

### Community 45 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 46 - "item-picker.tsx"
Cohesion: 0.18
Nodes (23): BlockedBadge(), EntriesList(), move(), EntryRow(), ErrorAlert(), ItemPicker(), OverEstimateBadge(), SearchBox() (+15 more)

### Community 47 - "Button"
Cohesion: 0.15
Nodes (21): CreateWorkspaceForm(), handleSubmit(), AddHolidayForm(), handleSubmit(), HolidayRowView(), useActionRunner(), run(), AddMemberForm() (+13 more)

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

### Community 53 - "day.ts"
Cohesion: 0.22
Nodes (11): BoardBlockerList(), toBlockerRow(), EOD_STATE_LABELS, PLAN_STATE_LABELS, OpenBlockersPanel(), OverEstimatePanel(), workItemLink(), BoardBlocker (+3 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "links.ts"
Cohesion: 0.26
Nodes (9): BoardSummary(), COLUMNS, compare(), SortKey, SummaryTable(), boardLink(), addDays(), summaryRange() (+1 more)

### Community 56 - "session.ts"
Cohesion: 0.15
Nodes (21): instant, ProjectLayout(), instant, ProjectPage(), instant, WorkItemDetailPage(), MembersTable(), instant (+13 more)

### Community 57 - "ok"
Cohesion: 0.08
Nodes (49): Task 4.5: Status, assignee, cancel and un-cancel, WorkItemCancelControls(), CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema (+41 more)

### Community 59 - "users-tab.tsx"
Cohesion: 0.15
Nodes (24): AdminRow(), handleResetPassword(), run(), WsAdminRow, instant, UsersPage(), AddExistingUserForm(), handleSubmit() (+16 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "change-password/form.tsx"
Cohesion: 0.48
Nodes (5): ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, changePassword

### Community 62 - "memberships.ts"
Cohesion: 0.07
Nodes (46): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow (+38 more)

### Community 63 - "settings/layout.tsx"
Cohesion: 0.47
Nodes (4): instant, WorkspaceSettingsLayout(), SettingsTabs(), TABS

### Community 64 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 65 - "assertCan"
Cohesion: 0.12
Nodes (25): assertCan(), can(), Resource, createDb(), Db, getHolidaySet(), HolidayRow, loadProjectForSearch() (+17 more)

### Community 66 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.1: Bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+3 more)

### Community 67 - "removeEntry"
Cohesion: 0.33
Nodes (6): removeEntryAction, setTodayNoteAction, loadEntryForActor(), removeEntry(), setEntryDone(), setTodayNote()

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 72 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 73 - "next"
Cohesion: 0.17
Nodes (9): nextConfig, next, ErrorAlert(), NewItemDialog(), handleSubmit(), TYPE_OPTIONS, useActionRunner(), run() (+1 more)

### Community 75 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

### Community 76 - "eod-form.tsx"
Cohesion: 0.16
Nodes (16): instant, TodayPage(), EodForm(), EodRow(), EodStatus, initialRows(), initialStatus(), RowState (+8 more)

### Community 78 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 79 - "Blockers: functionality"
Cohesion: 0.17
Nodes (10): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+2 more)

### Community 82 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 84 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): geistMono, geistSans, metadata

### Community 85 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 86 - "react"
Cohesion: 0.27
Nodes (7): react, DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES, withCurrentTimezone(), updateWorkspaceAction

### Community 88 - "day.ts"
Cohesion: 0.16
Nodes (20): Task 7.2: Board day query, COUNT_LABELS, Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), isOverEstimate(), BoardCounts (+12 more)

### Community 95 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `localDate()` connect `today.ts` to `services/day-plans.ts`, `assertCan`, `services/blockers.ts`, `fixtures.ts`, `Tasks`, `links.ts`, `day.ts`, `summary.ts`, `server/seed-demo.ts`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09320634920634921 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `db/index.ts`, `today.ts`, `queries/work-items.ts`, `services/blockers.ts`, `authz.test.ts`, `result.ts`, `services/eod.ts`, `assertCan`, `services/tags.ts`, `summary.ts`, `Tasks`, `server/seed-demo.ts`, `assertCan`, `services/day-plans.ts`, `fixtures.ts`, `session.ts`, `ok`, `users-tab.tsx`, `memberships.ts`, `settings/layout.tsx`, `assertCan`, `removeEntry`, `day.ts`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `queries/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08826945412311266 - nodes in this community are weakly interconnected._
- **Why does `Sprint 1: Foundation` connect `Tasks` to `overview.md`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._