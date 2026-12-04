# Graph Report - dinacharya  (2026-12-05)

## Corpus Check
- 285 files · ~143,448 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1757 nodes · 5470 edges · 86 communities (82 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 124 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f689ca0b`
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
- today.ts
- run-due-checks.ts
- Configuration and deploy
- Project board: functionality
- Button
- lib/notifications.ts
- Day tab
- work-items-list.tsx
- `/today`: the member's home page
- bell.tsx
- Tasks
- services/tags.ts
- Decisions and sources
- env.ts
- summary.ts
- Tasks
- Authentication and permissions
- schema.test.ts
- errorMessage
- Architecture overview
- services/day-plans.ts
- Implementation sprints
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
- server/auth.ts
- better-auth
- item-picker.tsx
- members.tsx
- allowBuilds
- runDueChecks
- Dinacharya
- AGENTS.md
- notifications/screens.md
- board/page.tsx
- Error handling
- eod-form.tsx
- create-workspace-form.tsx
- ok
- dotenv
- users-tab.tsx
- Data model
- holidays-tab.tsx
- memberships.ts
- schema/work-items.ts
- Sprint 6: EOD, day lock and blockers
- AppError
- Sprint 9: Scheduler and bell
- tick-loop.ts
- overview.md
- Notifications: functionality
- Users and auth: functionality
- links.ts
- Testing
- next
- Work items: screens
- Sprint 8: Leave and holidays
- new-item-dialog.tsx
- overview.md
- eslint.config.mjs
- Blockers: functionality
- Users and auth: screens
- app/layout.tsx
- Leave and holidays: screens
- react
- day.ts
- Dinacharya: docs

## God Nodes (most connected - your core abstractions)
1. `AppError` - 114 edges
2. `drizzle-orm` - 78 edges
3. `assertCan()` - 72 edges
4. `db` - 71 edges
5. `ok()` - 66 edges
6. `vitest` - 62 edges
7. `makeOrg()` - 59 edges
8. `errorMessage()` - 59 edges
9. `Button()` - 57 edges
10. `makeUser()` - 55 edges

## Surprising Connections (you probably didn't know these)
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/architecture/scheduler.md → src/server/scheduler/run-due-checks.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/features/notifications/functionality.md → src/server/scheduler/run-due-checks.ts
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts
- `Test levels` --references--> `previousWorkingDay()`  [INFERRED]
  docs/architecture/testing.md → src/server/time.ts

## Import Cycles
- None detected.

## Communities (86 total, 4 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.09
Nodes (65): Task 4.2: Create with numbering, and notifications, drizzle-orm, vitest, main(), db, Db, Db, SeedInput (+57 more)

### Community 2 - "today.ts"
Cohesion: 0.22
Nodes (23): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, getHolidaySet(), getTodayView(), loadOpenBlockerSet(), loadYesterday() (+15 more)

### Community 3 - "queries/work-items.ts"
Cohesion: 0.10
Nodes (29): instant, ProjectLayout(), instant, WorkItemDetailPage(), instant, parseFilters(), toArray(), WorkItemsPage() (+21 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "services/blockers.ts"
Cohesion: 0.24
Nodes (10): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema, resolveBlockerAction (+2 more)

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
Nodes (46): Task 9.1: Bell, zod, GET(), MyLeaveList(), instant, LeavePage(), EodRowInput, eodRowSchema (+38 more)

### Community 12 - "today.ts"
Cohesion: 0.15
Nodes (18): estimateDays, isOverEstimate(), Db, getSuggestions(), loadProjectForSearch(), searchPlannableItems(), todaysPlannedItemIds(), Db (+10 more)

### Community 13 - "run-due-checks.ts"
Cohesion: 0.16
Nodes (21): main(), parseAt(), ScheduledContext, leadRecipients(), notify(), Tx, getEligibleMembers(), alreadyRan() (+13 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "Button"
Cohesion: 0.21
Nodes (11): ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, LoginPage(), BlockerRowView(), ErrorAlert(), useActionRunner() (+3 more)

### Community 17 - "lib/notifications.ts"
Cohesion: 0.14
Nodes (17): DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, itemRef(), NotificationType, PlanMissingPayload (+9 more)

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "work-items-list.tsx"
Cohesion: 0.26
Nodes (11): CreateWorkItemForm(), handleSubmit(), ErrorAlert(), PRIORITY_OPTIONS, STATUS_OPTIONS, TYPE_OPTIONS, useActionRunner(), run() (+3 more)

### Community 20 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 21 - "bell.tsx"
Cohesion: 0.17
Nodes (17): fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), useNotifications() (+9 more)

### Community 22 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.09
Nodes (38): Task 4.8: Tags, ErrorAlert(), TagRow, TagRowView(), handleRename(), TagsTable(), useActionRunner(), run() (+30 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "env.ts"
Cohesion: 0.16
Nodes (11): Task 1.2: Environment and logging, LOCAL_HOSTNAMES, main(), POST(), register(), isValidCronAuth(), sha256(), Env (+3 more)

### Community 26 - "summary.ts"
Cohesion: 0.11
Nodes (23): BoardSummary(), COLUMNS, compare(), SortKey, SummaryTable(), isMemberOn(), addDays(), buildDateRange() (+15 more)

### Community 27 - "Tasks"
Cohesion: 0.13
Nodes (15): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module (+7 more)

### Community 28 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 29 - "schema.test.ts"
Cohesion: 0.18
Nodes (13): Testing, dayPlans, planEntries, planEntryStatusEnum, checkRunKindEnum, checkRuns, workItems, projects (+5 more)

### Community 30 - "errorMessage"
Cohesion: 0.28
Nodes (13): AddLeaveForm(), handleSubmit(), LeaveRow(), PART_LABELS, useActionRunner(), run(), BoardLeaveActions(), handleRecord() (+5 more)

### Community 31 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.07
Nodes (55): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker (+47 more)

### Community 33 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 34 - "schema/workspaces.ts"
Cohesion: 0.21
Nodes (12): user, blockers, holidays, leavePartEnum, leaves, notifications, organizations, projectMemberRoleEnum (+4 more)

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
Cohesion: 0.08
Nodes (23): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+15 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.05
Nodes (67): Task 3.3: Project members and leads, @playwright/test, CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema, UpdateWorkspaceInput (+59 more)

### Community 43 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+8 more)

### Community 44 - "server/auth.ts"
Cohesion: 0.24
Nodes (6): GET, POST, auth, account, session, verification

### Community 45 - "better-auth"
Cohesion: 0.40
Nodes (3): better-auth@1.6.35, better-auth, config

### Community 46 - "item-picker.tsx"
Cohesion: 0.21
Nodes (24): BlockedBadge(), EntriesList(), move(), EntryRow(), ErrorAlert(), ItemPicker(), OverEstimateBadge(), SearchBox() (+16 more)

### Community 47 - "members.tsx"
Cohesion: 0.29
Nodes (11): AddMemberForm(), handleSubmit(), ErrorAlert(), MemberRow(), useActionRunner(), run(), addProjectMemberAction, removeProjectMemberAction (+3 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "runDueChecks"
Cohesion: 0.16
Nodes (13): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave (+5 more)

### Community 50 - "Dinacharya"
Cohesion: 0.50
Nodes (3): Commands, Dinacharya, Local setup

### Community 52 - "notifications/screens.md"
Cohesion: 0.40
Nodes (5): `/admin`: Workspaces section (Super Admin only), App header (every page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 53 - "board/page.tsx"
Cohesion: 0.12
Nodes (24): BoardPage(), instant, toArray(), BlockerList(), BoardBlockerList(), toBlockerRow(), BoardHeader(), BoardSummaryCounts() (+16 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "eod-form.tsx"
Cohesion: 0.29
Nodes (9): EodForm(), EodRow(), EodStatus, initialRows(), initialStatus(), RowState, STATUS_OPTIONS, submitEodAction (+1 more)

### Community 56 - "create-workspace-form.tsx"
Cohesion: 0.42
Nodes (6): CreateWorkspaceForm(), handleNameChange(), handleSubmit(), isValidSlug(), slugify(), createWorkspaceAction

### Community 57 - "ok"
Cohesion: 0.06
Nodes (71): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+63 more)

### Community 58 - "dotenv"
Cohesion: 0.16
Nodes (8): pg@8.23.1, dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, pg, root, root

### Community 59 - "users-tab.tsx"
Cohesion: 0.11
Nodes (33): AdminRow(), handleResetPassword(), run(), WorkspaceAdminsForm(), handleSubmit(), WsAdminRow, AddExistingUserForm(), handleSubmit() (+25 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "holidays-tab.tsx"
Cohesion: 0.33
Nodes (9): AddHolidayForm(), handleSubmit(), HolidayRowView(), HolidaysTable(), useActionRunner(), run(), addHolidayAction, removeHolidayAction (+1 more)

### Community 62 - "memberships.ts"
Cohesion: 0.07
Nodes (50): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow (+42 more)

### Community 63 - "schema/work-items.ts"
Cohesion: 0.25
Nodes (7): tags, workItemNoteKindEnum, workItemNotes, workItemPriorityEnum, workItemStatusEnum, workItemTags, workItemTypeEnum

### Community 64 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 65 - "AppError"
Cohesion: 0.05
Nodes (86): Task 3.1: Users tab, AdminPage(), instant, WorkspaceAdminsRoster(), AppLayout(), instant, instant, WorkspaceLayout() (+78 more)

### Community 66 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Build notes (2026-12-05), Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts, Task 9.5: End-to-end flow (+3 more)

### Community 68 - "overview.md"
Cohesion: 0.22
Nodes (6): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Header bell (every page), Notifications: screens

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 71 - "links.ts"
Cohesion: 0.60
Nodes (4): DigestSections(), memberLink(), Section(), boardLink()

### Community 72 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 73 - "next"
Cohesion: 0.19
Nodes (8): nextConfig, next, ErrorAlert(), RaiseBlockerDialog(), handleSubmit(), useActionRunner(), run(), raiseBlockerAction

### Community 74 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 75 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

### Community 76 - "new-item-dialog.tsx"
Cohesion: 0.18
Nodes (14): instant, TodayPage(), ErrorAlert(), NewItemDialog(), handleSubmit(), TYPE_OPTIONS, useActionRunner(), run() (+6 more)

### Community 78 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 79 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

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
Cohesion: 0.12
Nodes (25): Task 7.2: Board day query, Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), BoardDay, BoardEntry, BoardTag (+17 more)

### Community 95 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `runDueChecks()` connect `runDueChecks` to `db/index.ts`, `today.ts`, `Notifications: functionality`, `Scheduler: `runDueChecks(now)` and the tick`, `fixtures.ts`, `run-due-checks.ts`, `Configuration and deploy`, `env.ts`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09102475133009484 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `services/day-plans.ts`, `db/index.ts`, `today.ts`, `queries/work-items.ts`, `services/blockers.ts`, `fixtures.ts`, `result.ts`, `today.ts`, `run-due-checks.ts`, `authz.test.ts`, `board/page.tsx`, `services/tags.ts`, `day.ts`, `ok`, `summary.ts`, `Tasks`, `memberships.ts`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `queries/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0953058321479374 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `db/index.ts` to `queries/work-items.ts`, `services/blockers.ts`, `result.ts`, `today.ts`, `run-due-checks.ts`, `services/tags.ts`, `summary.ts`, `schema.test.ts`, `services/day-plans.ts`, `schema/workspaces.ts`, `package.json`, `dependencies`, `fixtures.ts`, `board/page.tsx`, `ok`, `dotenv`, `memberships.ts`, `schema/work-items.ts`, `AppError`, `day.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._