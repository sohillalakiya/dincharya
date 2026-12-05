# Graph Report - dinacharya  (2026-12-05)

## Corpus Check
- 333 files · ~159,896 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1997 nodes · 7021 edges · 94 communities (89 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 159 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `931bcaee`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db/index.ts
- members.tsx
- PageContainer
- Daily plan and EOD: functionality
- Work items: functionality
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- services/leave.ts
- today.ts
- logError
- Configuration and deploy
- Project board: functionality
- validation/workspaces.ts
- lib/notifications.ts
- Day tab
- result.ts
- Badge
- bell.tsx
- services/workspaces.ts
- services/tags.ts
- Decisions and sources
- env.ts
- summary.ts
- member-row.tsx
- Authentication and permissions
- work-item-detail.tsx
- session.ts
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
- server/auth.ts
- time.ts
- ok
- button.tsx
- allowBuilds
- Sprint 8: Leave and holidays
- Dinacharya
- AGENTS.md
- notifications/screens.md
- board/page.tsx
- Error handling
- validation/work-items.ts
- Label
- work-item-detail.tsx
- can
- input-group.tsx
- Data model
- services/holidays.ts
- actions/projects.ts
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
- dotenv
- Tasks
- new-item-dialog.tsx
- work-items/functionality.md
- eslint.config.mjs
- Blockers: functionality
- Tasks
- select.tsx
- Users and auth: screens
- AppError
- app/layout.tsx
- validation/eod.ts
- runDueChecks
- Sprint 5: Daily plan
- Tasks
- logo.tsx
- Leave and holidays: screens
- Tasks
- app/page.tsx
- Dinacharya: docs

## God Nodes (most connected - your core abstractions)
1. `AppError` - 113 edges
2. `drizzle-orm` - 80 edges
3. `assertCan()` - 74 edges
4. `Button()` - 72 edges
5. `db` - 71 edges
6. `ok()` - 66 edges
7. `vitest` - 65 edges
8. `makeOrg()` - 59 edges
9. `useAction()` - 59 edges
10. `makeUser()` - 55 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 6.4: Blockers` --references--> `leadRecipients()`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/notify.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/architecture/scheduler.md → src/server/scheduler/run-due-checks.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/features/leave-and-holidays/functionality.md → src/server/scheduler/run-due-checks.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/features/notifications/functionality.md → src/server/scheduler/run-due-checks.ts

## Import Cycles
- None detected.

## Communities (94 total, 5 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.05
Nodes (116): Testing, Task 4.2: Create with numbering, and notifications, Task 9.1: Bell, drizzle-orm, vitest, main(), GET(), changePasswordSchema (+108 more)

### Community 2 - "members.tsx"
Cohesion: 0.13
Nodes (49): class-variance-authority, cn, lucide-react, AdminPage(), instant, WorkspaceAdminsRoster(), AppError(), MyLeaveList() (+41 more)

### Community 3 - "PageContainer"
Cohesion: 0.11
Nodes (19): Loading(), instant, TodayPage(), BoardLoading(), Loading(), instant, WorkspaceSettingsLayout(), SettingsLoading() (+11 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "server/seed-demo.ts"
Cohesion: 0.12
Nodes (23): handleSubmit(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema (+15 more)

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

### Community 11 - "services/leave.ts"
Cohesion: 0.16
Nodes (14): zod, AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave() (+6 more)

### Community 12 - "today.ts"
Cohesion: 0.07
Nodes (37): Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 7.2: Board day query, Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), isOverEstimate() (+29 more)

### Community 13 - "logError"
Cohesion: 0.53
Nodes (3): logError(), logInfo(), serializeError()

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "validation/workspaces.ts"
Cohesion: 0.21
Nodes (8): handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, nameField, scheduleFields, timeSchema, UpdateWorkspaceInput

### Community 17 - "lib/notifications.ts"
Cohesion: 0.08
Nodes (44): main(), parseAt(), DigestSections(), memberLink(), ItemRef(), Section(), boardLink(), DigestMember (+36 more)

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "result.ts"
Cohesion: 0.33
Nodes (7): Task 2.2: Actor, session and actions, defineAction(), ActionResult, fail(), fromZodError(), actor, schema

### Community 20 - "Badge"
Cohesion: 0.33
Nodes (8): instant, ProjectLayout(), ProjectNav(), ProjectStatusBadges(), TodaySections(), YesterdayEod(), Badge(), badgeVariants

### Community 21 - "bell.tsx"
Cohesion: 0.06
Nodes (35): AppLayout(), instant, AppHeader(), HeaderUser, initials(), fetchNotifications(), formatTime(), NotificationBell() (+27 more)

### Community 22 - "services/workspaces.ts"
Cohesion: 0.33
Nodes (9): Task 2.6: Workspaces, createWorkspaceSchema, updateWorkspaceSchema, createWorkspace(), Db, DEFAULT_SCHEDULE, isUniqueViolation(), resolveSchedule() (+1 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.11
Nodes (31): Task 4.8: Tags, handleRename(), isValidTagName(), normalizeTagName(), TAG_COLORS, TagColor, deleteTagAction, recolorTagAction (+23 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "env.ts"
Cohesion: 0.08
Nodes (22): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+14 more)

### Community 26 - "summary.ts"
Cohesion: 0.08
Nodes (37): isMemberOn(), BoardCounts, BoardDay, BoardTag, Db, GetBoardDayInput, isValidDateString(), OverEstimateItem (+29 more)

### Community 27 - "member-row.tsx"
Cohesion: 0.12
Nodes (24): BlockerList(), BlockerRowView(), BoardBlockerList(), toBlockerRow(), capitalize(), ENTRY_STATUSES, EntryItem(), EOD_STATES (+16 more)

### Community 28 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 29 - "work-item-detail.tsx"
Cohesion: 0.16
Nodes (25): ConfirmAction(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader() (+17 more)

### Community 30 - "session.ts"
Cohesion: 0.13
Nodes (42): nextConfig, next, instant, LeavePage(), instant, WorkspaceLayout(), instant, ProjectPage() (+34 more)

### Community 31 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.08
Nodes (47): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, handleSubmit(), addEntryActionSchema (+39 more)

### Community 33 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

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
Cohesion: 0.11
Nodes (19): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+11 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.09
Nodes (29): @playwright/test, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD, Db (+21 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "server/auth.ts"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 45 - "time.ts"
Cohesion: 0.18
Nodes (26): Shared names, Task 3.3: Project members and leads, Task 9.3: `runDueChecks`, addProjectMember(), loadActor(), dueAt(), dueTimeFor(), isLocked() (+18 more)

### Community 46 - "ok"
Cohesion: 0.14
Nodes (32): AddMemberForm(), handleSubmit(), AddExistingUserForm(), handleSubmit(), EodForm(), handleSubmit(), rowFor(), EntriesList() (+24 more)

### Community 47 - "button.tsx"
Cohesion: 0.11
Nodes (13): @base-ui/react, DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES, CardFooter(), Field(), FieldLabel() (+5 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Sprint 8: Leave and holidays"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Test plan

### Community 50 - "Dinacharya"
Cohesion: 0.50
Nodes (3): Commands, Dinacharya, Local setup

### Community 52 - "notifications/screens.md"
Cohesion: 0.40
Nodes (5): `/admin`: Workspaces section (Super Admin only), App header (every page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 53 - "board/page.tsx"
Cohesion: 0.12
Nodes (21): BoardPage(), instant, toArray(), BoardSummary(), instant, WorkItemDetailPage(), instant, parseFilters() (+13 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "validation/work-items.ts"
Cohesion: 0.19
Nodes (11): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, titleField, typeField (+3 more)

### Community 56 - "Label"
Cohesion: 0.09
Nodes (46): react, CreateWorkspaceForm(), handleSubmit(), DAYS, DEFAULTS, TIMEZONE_OPTIONS, ErrorAlert(), WorkspaceAdminsForm() (+38 more)

### Community 57 - "work-item-detail.tsx"
Cohesion: 0.12
Nodes (26): TagInput(), TagLike, Spinner(), OverEstimateBadge(), PRIORITY_CLASS, PRIORITY_LABELS, PRIORITY_OPTIONS, PriorityBadge() (+18 more)

### Community 58 - "can"
Cohesion: 0.36
Nodes (7): can(), ProjectRef, resolvableBlockerIds(), WorkItemPermissions, workItemPermissions(), item, project

### Community 59 - "input-group.tsx"
Cohesion: 0.36
Nodes (8): PasswordInput(), InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput(), InputGroupTextarea()

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "services/holidays.ts"
Cohesion: 0.19
Nodes (13): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+5 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.08
Nodes (39): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow (+31 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 64 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+4 more)

### Community 65 - "AppError"
Cohesion: 0.14
Nodes (28): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), addExistingUserSchema, createUserSchema, createWsAdminSchema, removeFromWorkspaceSchema, resetPasswordSchema (+20 more)

### Community 66 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 68 - "overview.md"
Cohesion: 0.18
Nodes (3): Header bell (every page), Notifications: screens, Features

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 71 - "services/work-items.ts"
Cohesion: 0.09
Nodes (43): Task 4.5: Status, assignee, cancel and un-cancel, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, changeAssignee(), workItemLink(), addNoteAction, cancelWorkItemAction, changeAssigneeAction (+35 more)

### Community 72 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.16
Nodes (8): pg@8.23.1, dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, pg, root, root

### Community 75 - "Tasks"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 76 - "new-item-dialog.tsx"
Cohesion: 0.15
Nodes (34): AdminRow(), handleResetPassword(), CreateUserForm(), handleSubmit(), MemberRow(), OneTimePassword(), ResetPasswordDialog(), handleReset() (+26 more)

### Community 77 - "work-items/functionality.md"
Cohesion: 0.11
Nodes (16): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project) (+8 more)

### Community 78 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 79 - "Blockers: functionality"
Cohesion: 0.29
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 80 - "Tasks"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+4 more)

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 83 - "AppError"
Cohesion: 0.24
Nodes (14): assertCan(), Resource, loadProjectForSearch(), assertProjectManage(), assertProjectView(), AppError, resolveBlocker(), loadEntryForActor() (+6 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.15
Nodes (10): next-themes@^0.4.6, sonner@^2.0.8, next-themes, sonner, geistMono, geistSans, metadata, RootLayout() (+2 more)

### Community 85 - "validation/eod.ts"
Cohesion: 0.17
Nodes (12): estimateDays, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, dayPlans, Db (+4 more)

### Community 86 - "runDueChecks"
Cohesion: 0.52
Nodes (4): POST(), isValidCronAuth(), sha256(), runDueChecks()

### Community 87 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

### Community 88 - "Tasks"
Cohesion: 0.40
Nodes (5): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 90 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 91 - "Tasks"
Cohesion: 0.40
Nodes (5): Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks

### Community 95 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `runDueChecks()` connect `runDueChecks` to `Implementation sprints`, `Sprint 9: Scheduler and bell`, `db/index.ts`, `Notifications: functionality`, `server/seed-demo.ts`, `Testing`, `Scheduler: `runDueChecks(now)` and the tick`, `Leave and holidays: functionality`, `time.ts`, `Configuration and deploy`, `logError`, `Sprint 8: Leave and holidays`, `lib/notifications.ts`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.052545155993431854 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `db/index.ts` to `server/seed-demo.ts`, `services/leave.ts`, `today.ts`, `lib/notifications.ts`, `Badge`, `bell.tsx`, `services/workspaces.ts`, `services/tags.ts`, `summary.ts`, `session.ts`, `services/day-plans.ts`, `package.json`, `dependencies`, `fixtures.ts`, `board/page.tsx`, `services/holidays.ts`, `actions/projects.ts`, `AppError`, `services/work-items.ts`, `dotenv`, `validation/eod.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `members.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13388937664618086 - nodes in this community are weakly interconnected._
- **Why does `can()` connect `can` to `Implementation sprints`, `db/index.ts`, `Testing`, `authz.test.ts`, `time.ts`, `AppError`, `bell.tsx`, `session.ts`, `Architecture overview`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `PageContainer` be split into smaller, more focused modules?**
  _Cohesion score 0.1066066066066066 - nodes in this community are weakly interconnected._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._