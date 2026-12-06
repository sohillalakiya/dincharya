# Graph Report - dinacharya  (2026-12-06)

## Corpus Check
- 362 files · ~199,453 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2219 nodes · 7489 edges · 109 communities (102 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 170 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `38e9714b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db/index.ts
- schema/index.ts
- Button
- Daily plan and EOD: functionality
- Work items: functionality
- server/seed-demo.ts
- run-due-checks.test.ts
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- run-due-checks.ts
- work-item-detail.tsx
- services/leave.ts
- Configuration and deploy
- Project board: functionality
- [number]/page.tsx
- PageContainer
- queries/projects.ts
- today.ts
- Button
- run-due-checks.ts
- actions/workspaces.ts
- services/tags.ts
- Decisions and sources
- env.ts
- summary.ts
- Users and auth: screens
- result.ts
- Sprint 9: Scheduler and bell
- item-picker.tsx
- Design System: Dinacharya
- services/day-plans.ts
- validation/work-items.ts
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
- users-tab.tsx
- Day tab
- notifications.test.ts
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- AGENTS.md
- field.tsx
- actions/users.ts
- Error handling
- Implementation sprints
- app/page.tsx
- work-items-list.tsx
- Sprint 7: Project board and 30-day summary
- p/[key]/page.tsx
- Data model
- members.tsx
- actions/projects.ts
- Operations (pilot)
- Blockers: functionality
- button.tsx
- Architecture overview
- pending.ts
- overview.md
- Notifications: functionality
- Users and auth: functionality
- services/work-items.ts
- Tasks
- Leave and holidays: functionality
- dotenv
- @base-ui/react
- tabs.tsx
- day.ts
- actions/blockers.ts
- Product
- ok
- select.tsx
- Dinacharya: docs
- PageHeader
- app/layout.tsx
- addEntry
- work-items/functionality.md
- actions/eod.ts
- settings/layout.tsx
- db/index.ts
- Sprint 8: Leave and holidays
- utils.ts
- next
- Work items: screens
- member-row.tsx
- bell.tsx
- board-blocker-list.tsx
- Testing
- Today (`/today`)
- work-items/page.tsx
- better-auth
- Workspaces and projects: screens
- vercel.json
- actions/notifications.ts
- Leave and holidays: screens
- Authentication and permissions
- eslint.config.mjs
- logError
- Surface brief: Login (`/login`) and Change password (`/change-password`)

## God Nodes (most connected - your core abstractions)
1. `AppError` - 115 edges
2. `drizzle-orm` - 81 edges
3. `assertCan()` - 75 edges
4. `Button()` - 72 edges
5. `db` - 71 edges
6. `ok()` - 69 edges
7. `vitest` - 65 edges
8. `useAction()` - 64 edges
9. `makeOrg()` - 60 edges
10. `makeUser()` - 56 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/architecture/scheduler.md → src/server/scheduler/run-due-checks.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/features/leave-and-holidays/functionality.md → src/server/scheduler/run-due-checks.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/features/notifications/functionality.md → src/server/scheduler/run-due-checks.ts
- `Coverage` --references--> `runDueChecks()`  [INFERRED]
  docs/sprints/sprint-08-leave-and-holidays.md → src/server/scheduler/run-due-checks.ts

## Import Cycles
- None detected.

## Communities (109 total, 7 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.13
Nodes (52): Testing, Task 4.2: Create with numbering, and notifications, vitest, db, actorFor(), APP_AND_AUTH_TABLES, resetDb(), Db (+44 more)

### Community 2 - "schema/index.ts"
Cohesion: 0.10
Nodes (30): drizzle-orm, account, session, user, verification, dayPlans, planEntries, planEntryStatusEnum (+22 more)

### Community 3 - "Button"
Cohesion: 0.20
Nodes (26): handleResetPassword(), ResetPasswordDialog(), handleReset(), RaiseBlockerDialog(), handleSubmit(), NewItemDialog(), handleSubmit(), Dialog() (+18 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "server/seed-demo.ts"
Cohesion: 0.15
Nodes (31): Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+23 more)

### Community 7 - "run-due-checks.test.ts"
Cohesion: 0.14
Nodes (15): projectMembers, workspaceMembers, Db, addMemberToProject(), Db, loadManagedProject(), removeProjectMember(), setProjectRole() (+7 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (35): adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm, leaveSubjectOutside (+27 more)

### Community 11 - "run-due-checks.ts"
Cohesion: 0.11
Nodes (22): DigestSections(), memberLink(), ItemRef(), Section(), DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload (+14 more)

### Community 12 - "work-item-detail.tsx"
Cohesion: 0.11
Nodes (32): humanize(), daysLabel(), EOD_TONE, ErrorAlert(), Section(), WorkItemActions(), WorkItemAddNote(), WorkItemDailyLog() (+24 more)

### Community 13 - "services/leave.ts"
Cohesion: 0.20
Nodes (13): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+5 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.17
Nodes (12): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+4 more)

### Community 16 - "[number]/page.tsx"
Cohesion: 0.24
Nodes (11): instant, WorkItemDetailPage(), can(), listActiveProjectMembers(), listWorkspaceMembers(), ProjectRef, resolvableBlockerIds(), WorkItemPermissions (+3 more)

### Community 17 - "PageContainer"
Cohesion: 0.31
Nodes (11): Loading(), BoardLoading(), ProjectLoading(), WorkItemsLoading(), Loading(), SectionSkeleton(), SettingsLoading(), PageContainer() (+3 more)

### Community 18 - "queries/projects.ts"
Cohesion: 0.20
Nodes (8): assertProjectManage(), Db, listProjectMemberCandidates(), listProjectMembers(), listProjects(), ProjectMemberCandidate, ProjectMemberRow, ProjectRow

### Community 19 - "today.ts"
Cohesion: 0.15
Nodes (29): Shared names, Task 5.1: Today view, buildDateRange(), Db, getSuggestions(), todaysPlannedItemIds(), Db, getTodayView() (+21 more)

### Community 20 - "Button"
Cohesion: 0.14
Nodes (24): TagRowView(), handleRename(), ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, BlockerRowView(), ConfirmAction() (+16 more)

### Community 21 - "run-due-checks.ts"
Cohesion: 0.14
Nodes (26): Test levels, Task 9.3: `runDueChecks`, boardLink(), blockers, workItemNotes, leadRecipients(), Tx, buildDigest() (+18 more)

### Community 22 - "actions/workspaces.ts"
Cohesion: 0.18
Nodes (10): handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema (+2 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.07
Nodes (44): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+36 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "env.ts"
Cohesion: 0.07
Nodes (25): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+17 more)

### Community 26 - "summary.ts"
Cohesion: 0.10
Nodes (22): anyOf(), BoardSummary(), DayPlanSnapshot, EodState, EodStateInput, LeavePart, PlanState, PlanStateInput (+14 more)

### Community 27 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 28 - "result.ts"
Cohesion: 0.27
Nodes (12): Task 2.2: Actor, session and actions, zod, defineAction(), changePassword, changePasswordSchema, ActionResult, ErrorCode, fail() (+4 more)

### Community 29 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 30 - "item-picker.tsx"
Cohesion: 0.16
Nodes (30): capitalize(), daysText(), EntriesList(), move(), EntryRow(), saveNote(), ErrorAlert(), ItemCode() (+22 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (41): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+33 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.09
Nodes (27): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput (+19 more)

### Community 33 - "validation/work-items.ts"
Cohesion: 0.19
Nodes (11): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, titleField, typeField (+3 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.09
Nodes (27): devDependencies, dotenv@18.0.10, drizzle-kit@0.31.11, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15, @types/node@^20, @types/pg@8.23.1 (+19 more)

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
Nodes (20): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0 (+12 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.08
Nodes (31): @playwright/test@1.65.2, @playwright/test, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD (+23 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "users-tab.tsx"
Cohesion: 0.11
Nodes (30): AdminRow(), WorkspaceAdminsRoster(), WsAdminRow, CreateUserForm(), handleSubmit(), MemberRow(), NO_SUGGESTIONS, OneTimePassword() (+22 more)

### Community 45 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 46 - "notifications.test.ts"
Cohesion: 0.24
Nodes (9): Task 9.1: Bell, GET(), notifications, Db, listNotifications(), Db, markAllRead(), markRead() (+1 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Button"
Cohesion: 0.08
Nodes (57): cn, react, CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, WorkspaceAdminsForm(), handleSubmit() (+49 more)

### Community 50 - "Dinacharya"
Cohesion: 0.07
Nodes (30): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, A typical day, Alerts (+22 more)

### Community 52 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 53 - "actions/users.ts"
Cohesion: 0.18
Nodes (11): addExistingUserSchema, createUserSchema, createWsAdminSchema, removeFromWorkspaceSchema, resetPasswordSchema, roleSchema, searchUsersToAddAction, searchUsersToAddSchema (+3 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 57 - "work-items-list.tsx"
Cohesion: 0.11
Nodes (29): TagInput(), TagLike, Badge(), badgeVariants, OverEstimateBadge(), PRIORITY_LABELS, PRIORITY_OPTIONS, PRIORITY_TONE (+21 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "p/[key]/page.tsx"
Cohesion: 0.36
Nodes (7): instant, ProjectPage(), Card(), CardContent(), CardDescription(), CardHeader(), CardTitle()

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "members.tsx"
Cohesion: 0.13
Nodes (49): AdminPage(), instant, AppError(), LeaveRow(), MyLeaveList(), HolidayRowView(), HolidaysTable(), MemberRow() (+41 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.08
Nodes (36): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow (+28 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 64 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 65 - "button.tsx"
Cohesion: 0.12
Nodes (20): lucide-react, ProjectLayout(), AppHeader(), HeaderUser, initials(), BackButton(), useVisitCounter(), ProjectNav() (+12 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 68 - "overview.md"
Cohesion: 0.22
Nodes (3): Header bell (every page), Notifications: screens, Features

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+5 more)

### Community 71 - "services/work-items.ts"
Cohesion: 0.11
Nodes (45): Task 2.6: Workspaces, Task 4.5: Status, assignee, cancel and un-cancel, workItemLink(), Action, assertCan(), Resource, notify(), loadProjectForSearch() (+37 more)

### Community 72 - "Tasks"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+4 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.14
Nodes (8): dotenv, main(), main(), parseAt(), nextTickAt(), globalSetup(), root, root

### Community 75 - "@base-ui/react"
Cohesion: 0.22
Nodes (7): @base-ui/react, EodForm(), handleSubmit(), rowFor(), initialRow(), initialStatus(), submitEodAction

### Community 76 - "tabs.tsx"
Cohesion: 0.29
Nodes (4): class-variance-authority@^0.7.1, class-variance-authority, TabsList(), tabsListVariants

### Community 77 - "day.ts"
Cohesion: 0.07
Nodes (43): Task 6.1: Submit and edit EOD, Task 7.2: Board day query, Task 8.1: Leave service, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), Db (+35 more)

### Community 78 - "actions/blockers.ts"
Cohesion: 0.28
Nodes (7): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "ok"
Cohesion: 0.19
Nodes (13): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+5 more)

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 83 - "PageHeader"
Cohesion: 0.43
Nodes (4): BoardHeader(), BoardTabs(), TABS, PageHeader()

### Community 84 - "app/layout.tsx"
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "addEntry"
Cohesion: 0.19
Nodes (20): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, addEntry(), createAndPlanWorkItem() (+12 more)

### Community 86 - "work-items/functionality.md"
Cohesion: 0.10
Nodes (17): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project) (+9 more)

### Community 87 - "actions/eod.ts"
Cohesion: 0.33
Nodes (5): EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema

### Community 88 - "settings/layout.tsx"
Cohesion: 0.47
Nodes (4): instant, WorkspaceSettingsLayout(), SettingsTabs(), TABS

### Community 89 - "db/index.ts"
Cohesion: 0.08
Nodes (35): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), main(), AppLayout(), instant, instant, instant (+27 more)

### Community 90 - "Sprint 8: Leave and holidays"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow (+2 more)

### Community 91 - "utils.ts"
Cohesion: 0.06
Nodes (52): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+44 more)

### Community 92 - "next"
Cohesion: 0.13
Nodes (23): nextConfig, next, instant, LeavePage(), instant, WorkspaceLayout(), AddHolidayForm(), HolidaysPage() (+15 more)

### Community 93 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 94 - "member-row.tsx"
Cohesion: 0.20
Nodes (20): BoardPage(), instant, toArray(), capitalize(), EntryItem(), MemberRow(), attentionFirst(), ENTRY_STATUSES (+12 more)

### Community 95 - "bell.tsx"
Cohesion: 0.15
Nodes (19): fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), useNotifications() (+11 more)

### Community 96 - "board-blocker-list.tsx"
Cohesion: 0.47
Nodes (5): BlockerList(), BoardBlockerList(), toBlockerRow(), BoardBlocker, BlockerRow

### Community 97 - "Testing"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification (future work), Testing

### Community 99 - "work-items/page.tsx"
Cohesion: 0.21
Nodes (11): instant, parseFilters(), toArray(), WorkItemsPage(), FilterChip(), WorkItemFilters(), setParam(), toggleTag() (+3 more)

### Community 100 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 101 - "Workspaces and projects: screens"
Cohesion: 0.33
Nodes (6): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 103 - "actions/notifications.ts"
Cohesion: 0.60
Nodes (3): markAllReadSchema, MarkReadInput, markReadSchema

### Community 104 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 105 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 106 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 109 - "logError"
Cohesion: 0.53
Nodes (3): logError(), logInfo(), serializeError()

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `Button` to `Button`, `pending.ts`, `@base-ui/react`, `users-tab.tsx`, `work-item-detail.tsx`, `Product`, `Dinacharya`, `Button`, `item-picker.tsx`, `Decisions and sources`, `work-items-list.tsx`, `next`, `members.tsx`, `bell.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1340181557572862 - nodes in this community are weakly interconnected._
- **Why does `Dinacharya` connect `Dinacharya` to `overview.md`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `schema/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10083256244218317 - nodes in this community are weakly interconnected._
- **Why does `Contributing` connect `Dinacharya` to `Button`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `Work items: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._