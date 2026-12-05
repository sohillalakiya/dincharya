# Graph Report - dinacharya  (2026-12-05)

## Corpus Check
- 292 files · ~145,789 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1777 nodes · 5572 edges · 91 communities (84 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 173 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b584742d`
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
- services/leave.ts
- today.ts
- run-due-checks.ts
- Configuration and deploy
- Project board: functionality
- getActor
- lib/notifications.ts
- Day tab
- result.ts
- `/today`: the member's home page
- bell.tsx
- assertCan
- services/tags.ts
- Decisions and sources
- env.ts
- summary.ts
- Tasks
- Authentication and permissions
- server/seed-demo.ts
- users-tab.tsx
- Architecture overview
- services/day-plans.ts
- Implementation sprints
- tick.yml
- CLAUDE.md
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- fixtures.ts
- scripts
- session.ts
- switcher.ts
- item-picker.tsx
- package.json
- allowBuilds
- runDueChecks
- Dinacharya
- AGENTS.md
- notifications/screens.md
- board/page.tsx
- Error handling
- validation/work-items.ts
- actions/workspaces.ts
- Button
- drizzle-kit
- users-tab.tsx
- Data model
- services/holidays.ts
- memberships.ts
- Operations (pilot)
- Sprint 6: EOD, day lock and blockers
- AppError
- Sprint 9: Scheduler and bell
- tick-loop.ts
- overview.md
- Notifications: functionality
- Users and auth: functionality
- services/work-items.ts
- Testing
- Leave and holidays: functionality
- Work items: screens
- Tasks
- new-item-dialog.tsx
- overview.md
- eslint.config.mjs
- Blockers: functionality
- Sprint 2: Login and Super Admin
- Sprint 5: Daily plan
- leave-and-holidays/functionality.md
- useNotifications
- app/layout.tsx
- validation/eod.ts
- errorMessage
- Blockers: screens
- day.ts
- cn
- Dinacharya: docs

## God Nodes (most connected - your core abstractions)
1. `AppError` - 115 edges
2. `drizzle-orm` - 78 edges
3. `assertCan()` - 74 edges
4. `db` - 71 edges
5. `ok()` - 66 edges
6. `vitest` - 63 edges
7. `makeOrg()` - 59 edges
8. `errorMessage()` - 59 edges
9. `Button()` - 57 edges
10. `makeUser()` - 55 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 6.4: Blockers` --references--> `leadRecipients()`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/notify.ts
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts
- `Review focus` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts
- `Task 1.7: Time helper` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts

## Import Cycles
- None detected.

## Communities (91 total, 7 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.08
Nodes (81): Testing, Task 4.2: Create with numbering, and notifications, Task 9.1: Bell, drizzle-orm, vitest, main(), db, account (+73 more)

### Community 2 - "today.ts"
Cohesion: 0.17
Nodes (21): Task 8.2: Holidays service, Task 9.3: `runDueChecks`, isMemberOn(), getHolidaySet(), Db, EligibleMember, runWorkspace(), dueAt() (+13 more)

### Community 3 - "queries/work-items.ts"
Cohesion: 0.13
Nodes (25): instant, WorkItemDetailPage(), instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemFilters(), setParam() (+17 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "services/blockers.ts"
Cohesion: 0.28
Nodes (7): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema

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
Nodes (37): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+29 more)

### Community 11 - "services/leave.ts"
Cohesion: 0.13
Nodes (27): AddLeaveForm(), handleSubmit(), LeaveRow(), MyLeaveList(), PART_LABELS, useActionRunner(), instant, LeavePage() (+19 more)

### Community 12 - "today.ts"
Cohesion: 0.11
Nodes (40): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 7.2: Board day query, Db, effectiveEntryStatus(), effectiveEodNote(), estimateDays (+32 more)

### Community 13 - "run-due-checks.ts"
Cohesion: 0.15
Nodes (20): main(), parseAt(), PlanMissingPayload, Db, leadRecipients(), Tx, getEligibleMembers(), alreadyRan() (+12 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "getActor"
Cohesion: 0.43
Nodes (6): ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, changePassword, getActor()

### Community 17 - "lib/notifications.ts"
Cohesion: 0.14
Nodes (17): DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, itemRef(), NotificationType, PlanReminderPayload (+9 more)

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "result.ts"
Cohesion: 0.23
Nodes (12): zod, markAllReadSchema, MarkReadInput, markReadSchema, defineAction(), changePasswordSchema, ActionResult, ErrorCode (+4 more)

### Community 20 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 21 - "bell.tsx"
Cohesion: 0.14
Nodes (18): GET(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), DigestSections() (+10 more)

### Community 22 - "assertCan"
Cohesion: 0.13
Nodes (23): Task 2.6: Workspaces, AdminPage(), instant, WorkspaceAdminsRoster(), instant, WorkspaceSettingsLayout(), SettingsTabs(), TABS (+15 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.05
Nodes (61): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+53 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "env.ts"
Cohesion: 0.07
Nodes (27): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+19 more)

### Community 26 - "summary.ts"
Cohesion: 0.13
Nodes (23): loadHolidaySet(), DayPlanSnapshot, EodState, eodState(), EodStateInput, LeavePart, PlanState, planState() (+15 more)

### Community 27 - "Tasks"
Cohesion: 0.29
Nodes (7): Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module, Task 2.4: Login and change password, Task 2.5: App shell, Task 2.8: Demo seed, first version, Tasks

### Community 28 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 29 - "server/seed-demo.ts"
Cohesion: 0.18
Nodes (23): Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+15 more)

### Community 30 - "users-tab.tsx"
Cohesion: 0.18
Nodes (17): instant, UsersPage(), AddExistingUserForm(), handleSubmit(), CreateUserForm(), handleSubmit(), ErrorAlert(), MembersTable() (+9 more)

### Community 31 - "Architecture overview"
Cohesion: 0.25
Nodes (8): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map

### Community 32 - "services/day-plans.ts"
Cohesion: 0.07
Nodes (45): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, addEntryActionSchema, AddEntryInput (+37 more)

### Community 33 - "Implementation sprints"
Cohesion: 0.22
Nodes (9): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+1 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.11
Nodes (19): devDependencies, @playwright/test@1.65.2, tailwindcss@4.3.3, tsx@4.23.15, @types/node@^20, @types/pg@8.23.1, @types/react@^19, @types/react-dom@^19 (+11 more)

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
Cohesion: 0.11
Nodes (18): dependencies, better-auth@1.6.35, class-variance-authority@^0.7.1, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, next@16.5.0, pg@8.23.1 (+10 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.06
Nodes (38): dotenv@18.0.10, dotenv, @playwright/test, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD (+30 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "session.ts"
Cohesion: 0.13
Nodes (15): better-auth, GET, POST, instant, WorkspaceLayout(), instant, ProjectLayout(), instant (+7 more)

### Community 45 - "switcher.ts"
Cohesion: 0.19
Nodes (9): AppLayout(), instant, LoginPage(), AppHeader(), authClient, Db, listSwitcher(), SwitcherProject (+1 more)

### Community 46 - "item-picker.tsx"
Cohesion: 0.19
Nodes (28): BlockedBadge(), EntriesList(), move(), EntryRow(), ErrorAlert(), ItemPicker(), OverEstimateBadge(), SearchBox() (+20 more)

### Community 47 - "package.json"
Cohesion: 0.15
Nodes (12): @base-ui/react@^1.9.0, lucide-react@^1.85.0, shadcn@^4.23.1, @tailwindcss/turbopack@4.3.3, name, packageManager, private, version (+4 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "runDueChecks"
Cohesion: 0.16
Nodes (13): Acceptance criteria, Acceptance criteria, Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Test plan (+5 more)

### Community 50 - "Dinacharya"
Cohesion: 0.50
Nodes (3): Commands, Dinacharya, Local setup

### Community 52 - "notifications/screens.md"
Cohesion: 0.40
Nodes (5): `/admin`: Workspaces section (Super Admin only), App header (every page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 53 - "board/page.tsx"
Cohesion: 0.07
Nodes (32): nextConfig, next, BoardPage(), instant, toArray(), BoardSummary(), BlockerList(), BoardBlockerList() (+24 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "validation/work-items.ts"
Cohesion: 0.20
Nodes (10): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, titleField, typeField (+2 more)

### Community 56 - "actions/workspaces.ts"
Cohesion: 0.18
Nodes (13): CreateWorkspaceForm(), handleNameChange(), handleSubmit(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField (+5 more)

### Community 57 - "Button"
Cohesion: 0.19
Nodes (27): Button(), ErrorAlert(), PRIORITY_OPTIONS, TYPE_OPTIONS, useActionRunner(), WorkItemAddNote(), WorkItemAssigneeControl(), WorkItemCancelControls() (+19 more)

### Community 59 - "users-tab.tsx"
Cohesion: 0.15
Nodes (21): AdminRow(), handleResetPassword(), run(), WorkspaceAdminsForm(), handleSubmit(), WsAdminRow, MemberRow(), handleReset() (+13 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "services/holidays.ts"
Cohesion: 0.13
Nodes (22): AddHolidayForm(), handleSubmit(), HolidayRowView(), HolidaysTable(), useActionRunner(), HolidaysPage(), instant, AddHolidayInput (+14 more)

### Community 62 - "memberships.ts"
Cohesion: 0.05
Nodes (66): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow (+58 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 64 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+4 more)

### Community 65 - "AppError"
Cohesion: 0.15
Nodes (28): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), workspaceMembers, AppError, addMemberToProject(), addWorkspaceMember(), Db (+20 more)

### Community 66 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Build notes (2026-12-05), Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts, Task 9.5: End-to-end flow (+3 more)

### Community 69 - "Notifications: functionality"
Cohesion: 0.25
Nodes (8): Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call), Who is checked

### Community 70 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 71 - "services/work-items.ts"
Cohesion: 0.13
Nodes (33): Task 4.5: Status, assignee, cancel and un-cancel, workItemLink(), updateWorkItemSchema, notify(), Db, raiseBlocker(), resolveBlocker(), addNote() (+25 more)

### Community 72 - "Testing"
Cohesion: 0.29
Nodes (7): System shape, Acceptance criteria, Build verification (future work), Test levels, Testing, Sprints, can()

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.29
Nodes (7): Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 75 - "Tasks"
Cohesion: 0.50
Nodes (4): Task 8.1: Leave service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks

### Community 76 - "new-item-dialog.tsx"
Cohesion: 0.12
Nodes (22): instant, TodayPage(), EodForm(), EodRow(), EodStatus, initialRows(), initialStatus(), RowState (+14 more)

### Community 78 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 79 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 80 - "Sprint 2: Login and Super Admin"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Test plan

### Community 81 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

### Community 82 - "leave-and-holidays/functionality.md"
Cohesion: 0.17
Nodes (9): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens (+1 more)

### Community 83 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

### Community 84 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): geistMono, geistSans, metadata

### Community 85 - "validation/eod.ts"
Cohesion: 0.33
Nodes (5): EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema

### Community 86 - "errorMessage"
Cohesion: 0.10
Nodes (26): run(), run(), run(), DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES, useActionRunner() (+18 more)

### Community 87 - "Blockers: screens"
Cohesion: 0.50
Nodes (4): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries)

### Community 88 - "day.ts"
Cohesion: 0.13
Nodes (15): COUNT_LABELS, BoardCounts, BoardDay, BoardEntry, BoardTag, Db, GetBoardDayInput, isValidDateString() (+7 more)

### Community 95 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `runDueChecks()` connect `runDueChecks` to `db/index.ts`, `today.ts`, `Testing`, `Scheduler: `runDueChecks(now)` and the tick`, `today.ts`, `run-due-checks.ts`, `Configuration and deploy`, `env.ts`, `server/seed-demo.ts`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07529072234954588 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `db/index.ts`, `queries/work-items.ts`, `authz.test.ts`, `services/leave.ts`, `today.ts`, `result.ts`, `assertCan`, `services/tags.ts`, `summary.ts`, `Tasks`, `server/seed-demo.ts`, `users-tab.tsx`, `services/day-plans.ts`, `session.ts`, `item-picker.tsx`, `board/page.tsx`, `services/holidays.ts`, `memberships.ts`, `services/work-items.ts`, `day.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `queries/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1349206349206349 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `db/index.ts` to `today.ts`, `queries/work-items.ts`, `services/leave.ts`, `today.ts`, `run-due-checks.ts`, `result.ts`, `bell.tsx`, `assertCan`, `services/tags.ts`, `summary.ts`, `server/seed-demo.ts`, `users-tab.tsx`, `services/day-plans.ts`, `dependencies`, `fixtures.ts`, `session.ts`, `switcher.ts`, `package.json`, `board/page.tsx`, `services/holidays.ts`, `memberships.ts`, `AppError`, `services/work-items.ts`, `day.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._