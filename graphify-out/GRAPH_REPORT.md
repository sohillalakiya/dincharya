# Graph Report - dinacharya  (2026-12-05)

## Corpus Check
- 342 files · ~172,168 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2075 nodes · 7105 edges · 93 communities (89 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 161 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b7251483`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db/index.ts
- members.tsx
- board/page.tsx
- Daily plan and EOD: functionality
- Work items: functionality
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- services/leave.ts
- ConfirmAction
- today-sections.tsx
- Configuration and deploy
- Project board: functionality
- run-due-checks.ts
- bell.tsx
- Day tab
- result.ts
- ok
- app-header.tsx
- services/workspaces.ts
- services/tags.ts
- Decisions and sources
- Tasks
- summary.ts
- server/auth.ts
- Authentication and permissions
- format.ts
- session.ts
- Design System: Dinacharya
- services/day-plans.ts
- day-leaf.tsx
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
- services/eod.ts
- today.ts
- Button
- schedule/form.tsx
- allowBuilds
- member-row.tsx
- Dinacharya
- AGENTS.md
- notifications/screens.md
- queries/work-items.ts
- Error handling
- Implementation sprints
- Label
- work-item-detail.tsx
- admin/page.tsx
- queries/projects.ts
- Data model
- Actor
- actions/projects.ts
- Operations (pilot)
- Blockers: functionality
- AppError
- Architecture overview
- settings/layout.tsx
- overview.md
- Notifications: functionality
- Users and auth: functionality
- services/work-items.ts
- Tasks
- Leave and holidays: functionality
- server/seed.ts
- tick-loop.ts
- switcher.ts
- Testing
- WsClock
- Product
- PageContainer
- select.tsx
- Users and auth: screens
- logo.tsx
- app/layout.tsx
- Sprint 8: Leave and holidays
- Sprint 3: Workspace settings and memberships
- scripts/seed-demo.ts
- Work items: screens
- Leave and holidays: screens
- session.ts
- Sprint 6: EOD, day lock and blockers
- Today (`/today`)

## God Nodes (most connected - your core abstractions)
1. `AppError` - 113 edges
2. `drizzle-orm` - 80 edges
3. `assertCan()` - 74 edges
4. `Button()` - 72 edges
5. `db` - 71 edges
6. `ok()` - 66 edges
7. `vitest` - 65 edges
8. `useAction()` - 61 edges
9. `makeOrg()` - 59 edges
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

## Communities (93 total, 4 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.06
Nodes (103): Testing, Task 1.2: Environment and logging, Task 4.2: Create with numbering, and notifications, Task 9.1: Bell, drizzle-orm, vitest, main(), POST() (+95 more)

### Community 2 - "members.tsx"
Cohesion: 0.17
Nodes (36): FormError(), AddHolidayForm(), HolidayRowView(), HolidaysTable(), MemberRow(), MembersTable(), CreateProjectForm(), handleSubmit() (+28 more)

### Community 3 - "board/page.tsx"
Cohesion: 0.17
Nodes (25): AppError(), MyLeaveList(), BoardPage(), instant, toArray(), BoardSummary(), NotFound(), BoardSummaryCounts() (+17 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "server/seed-demo.ts"
Cohesion: 0.21
Nodes (15): addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant(), nextMonday() (+7 more)

### Community 7 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (36): Action, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm (+28 more)

### Community 11 - "services/leave.ts"
Cohesion: 0.20
Nodes (13): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+5 more)

### Community 12 - "ConfirmAction"
Cohesion: 0.12
Nodes (34): ConfirmAction(), AlertDialog(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay() (+26 more)

### Community 13 - "today-sections.tsx"
Cohesion: 0.24
Nodes (11): date-fns@4.4.0, date-fns, instant, TodayPage(), InkTag(), TONES, ProjectStatus(), TodaySections() (+3 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.17
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "run-due-checks.ts"
Cohesion: 0.08
Nodes (38): Test levels, Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder (+30 more)

### Community 17 - "bell.tsx"
Cohesion: 0.06
Nodes (44): fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), useNotifications() (+36 more)

### Community 18 - "Day tab"
Cohesion: 0.18
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "result.ts"
Cohesion: 0.15
Nodes (19): Task 2.2: Actor, session and actions, zod, handleSubmit(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema (+11 more)

### Community 20 - "ok"
Cohesion: 0.12
Nodes (39): AddMemberForm(), handleSubmit(), AddExistingUserForm(), handleSubmit(), EodForm(), handleSubmit(), rowFor(), capitalize() (+31 more)

### Community 21 - "app-header.tsx"
Cohesion: 0.16
Nodes (14): AppHeader(), HeaderUser, initials(), DropdownMenu(), DropdownMenuContent(), DropdownMenuGroup(), DropdownMenuItem(), DropdownMenuLabel() (+6 more)

### Community 22 - "services/workspaces.ts"
Cohesion: 0.14
Nodes (17): Task 2.6: Workspaces, handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields (+9 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.08
Nodes (41): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+33 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 26 - "summary.ts"
Cohesion: 0.08
Nodes (46): Task 6.1: Submit and edit EOD, Task 7.2: Board day query, Task 8.1: Leave service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks, Db, effectiveEntryStatus() (+38 more)

### Community 27 - "server/auth.ts"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 28 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 29 - "format.ts"
Cohesion: 0.30
Nodes (9): BlockerList(), BlockerRowView(), formatDate(), formatDateTime(), formatDay(), inZone(), resolveBlockerAction, WorkItemDetail (+1 more)

### Community 30 - "session.ts"
Cohesion: 0.17
Nodes (30): instant, LeavePage(), instant, ProjectPage(), HolidaysPage(), instant, instant, ProjectMembersPage() (+22 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.07
Nodes (27): Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Do:, Do's and Don'ts, Don't: (+19 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.07
Nodes (50): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker (+42 more)

### Community 33 - "day-leaf.tsx"
Cohesion: 0.19
Nodes (15): DayLeaf(), eodLine(), hindiWeekday(), LEAVE_TEXT, planLine(), StatusRows(), Tone, TONE_CLASS (+7 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.09
Nodes (30): eslintConfig, devDependencies, eslint@^10, eslint-config-next@16.5.0, @playwright/test@1.65.2, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15 (+22 more)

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
Nodes (19): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0 (+11 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.08
Nodes (37): @playwright/test, dayPlans, planEntries, workspaces, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL (+29 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "services/eod.ts"
Cohesion: 0.18
Nodes (12): estimateDays, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, holidays, workItemNotes (+4 more)

### Community 45 - "today.ts"
Cohesion: 0.19
Nodes (27): Shared names, Task 3.3: Project members and leads, Task 5.1: Today view, Task 8.2: Holidays service, Task 9.3: `runDueChecks`, buildDateRange(), getHolidaySet(), getTodayView() (+19 more)

### Community 46 - "Button"
Cohesion: 0.10
Nodes (34): AdminRow(), handleResetPassword(), ErrorAlert(), WorkspaceAdminsForm(), handleSubmit(), WsAdminRow, CreateUserForm(), handleSubmit() (+26 more)

### Community 47 - "schedule/form.tsx"
Cohesion: 0.12
Nodes (12): DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES, CardFooter(), Field(), FieldLabel(), FieldSeparator() (+4 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "member-row.tsx"
Cohesion: 0.11
Nodes (18): nextConfig, next, instant, BoardBlockerList(), toBlockerRow(), capitalize(), ENTRY_STATUSES, EntryItem() (+10 more)

### Community 50 - "Dinacharya"
Cohesion: 0.50
Nodes (3): Commands, Dinacharya, Local setup

### Community 52 - "notifications/screens.md"
Cohesion: 0.40
Nodes (5): `/admin`: Workspaces section (Super Admin only), App header (every page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 53 - "queries/work-items.ts"
Cohesion: 0.08
Nodes (18): workItemTags, Db, getSuggestions(), PlannableItemSummary, todaysPlannedItemIds(), Db, loadOpenBlockerSet(), loadYesterday() (+10 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 56 - "Label"
Cohesion: 0.10
Nodes (52): @base-ui/react, cn, react, CreateWorkspaceForm(), handleSubmit(), DAYS, DEFAULTS, TIMEZONE_OPTIONS (+44 more)

### Community 57 - "work-item-detail.tsx"
Cohesion: 0.09
Nodes (33): class-variance-authority, lucide-react, LeaveRow(), TagInput(), TagLike, Badge(), badgeVariants, Spinner() (+25 more)

### Community 58 - "admin/page.tsx"
Cohesion: 0.24
Nodes (9): AdminPage(), instant, WorkspaceAdminsRoster(), BoardHeader(), BoardTabs(), TABS, PageHeader(), listWorkspaceAdmins() (+1 more)

### Community 59 - "queries/projects.ts"
Cohesion: 0.08
Nodes (29): instant, ProjectLayout(), instant, WorkItemDetailPage(), instant, parseFilters(), toArray(), WorkItemsPage() (+21 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "Actor"
Cohesion: 0.19
Nodes (13): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+5 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.12
Nodes (25): Task 3.2: Projects, AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField, ProjectIdInput (+17 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 64 - "Blockers: functionality"
Cohesion: 0.17
Nodes (10): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+2 more)

### Community 65 - "AppError"
Cohesion: 0.11
Nodes (41): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), addExistingUserSchema, createUserSchema, createWsAdminSchema, removeFromWorkspaceSchema, resetPasswordSchema (+33 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "settings/layout.tsx"
Cohesion: 0.31
Nodes (4): SettingsTabs(), TABS, TabsList(), tabsListVariants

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
Nodes (42): Task 4.5: Status, assignee, cancel and un-cancel, workItemLink(), CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema (+34 more)

### Community 72 - "Tasks"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+4 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "server/seed.ts"
Cohesion: 0.16
Nodes (8): dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, main(), parseAt(), root, root

### Community 76 - "switcher.ts"
Cohesion: 0.32
Nodes (6): AppLayout(), instant, Db, listSwitcher(), SwitcherProject, SwitcherWorkspace

### Community 77 - "Testing"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification (future work), Testing

### Community 78 - "WsClock"
Cohesion: 0.32
Nodes (5): leaves, Db, EligibleMember, WsClock, kolkata

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "PageContainer"
Cohesion: 0.38
Nodes (7): Loading(), BoardLoading(), Loading(), SectionSkeleton(), SettingsLoading(), PageContainer(), Skeleton()

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 83 - "logo.tsx"
Cohesion: 0.70
Nodes (3): AuthLayout(), Logo(), SunriseMark()

### Community 84 - "app/layout.tsx"
Cohesion: 0.14
Nodes (12): next-themes@^0.4.6, sonner@^2.0.8, next-themes, sonner, archivo, geistMono, hind, metadata (+4 more)

### Community 86 - "Sprint 8: Leave and holidays"
Cohesion: 0.11
Nodes (16): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD, Build plan (future work) (+8 more)

### Community 87 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.22
Nodes (9): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks (+1 more)

### Community 88 - "scripts/seed-demo.ts"
Cohesion: 0.53
Nodes (3): main(), assertLocalDatabase(), LOCAL_HOSTNAMES

### Community 90 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 91 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 92 - "session.ts"
Cohesion: 0.15
Nodes (17): instant, WorkspaceLayout(), instant, WorkspaceSettingsLayout(), instant, SchedulePage(), instant, TagsPage() (+9 more)

### Community 93 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+4 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `can()` connect `queries/projects.ts` to `AppError`, `Architecture overview`, `db/index.ts`, `authz.test.ts`, `switcher.ts`, `today.ts`, `run-due-checks.ts`, `Implementation sprints`, `session.ts`, `session.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.055355584642233856 - nodes in this community are weakly interconnected._
- **Why does `runDueChecks()` connect `run-due-checks.ts` to `db/index.ts`, `Notifications: functionality`, `server/seed-demo.ts`, `Leave and holidays: functionality`, `Scheduler: `runDueChecks(now)` and the tick`, `today.ts`, `Configuration and deploy`, `Sprint 8: Leave and holidays`, `Implementation sprints`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `db/index.ts`, `board/page.tsx`, `server/seed-demo.ts`, `authz.test.ts`, `services/leave.ts`, `result.ts`, `services/workspaces.ts`, `services/tags.ts`, `summary.ts`, `session.ts`, `services/day-plans.ts`, `services/eod.ts`, `today.ts`, `queries/work-items.ts`, `admin/page.tsx`, `queries/projects.ts`, `Actor`, `actions/projects.ts`, `services/work-items.ts`, `session.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `Work items: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `Sprint 10: Pilot deploy` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._