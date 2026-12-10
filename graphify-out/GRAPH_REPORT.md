# Graph Report - dinacharya  (2026-12-10)

## Corpus Check
- 417 files · ~265,528 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2542 nodes · 9053 edges · 121 communities (111 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 254 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cebfb407`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- AppError
- services/work-items.ts
- work-item-detail.tsx
- vitest
- Work items: functionality
- useAction
- work-items/page.tsx
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- field.tsx
- members.tsx
- services/workspaces.ts
- Configuration and deploy
- Project board: functionality
- can
- defineAction
- plannable.ts
- PageContainer
- work-items-list.tsx
- session.ts
- Tasks
- services/tags.ts
- Decisions and sources
- Surface brief: Project board (`/w/[ws]/p/[key]/board`)
- users-tab.tsx
- actions/day-plans.ts
- mcp/format.ts
- past-day-sections.tsx
- Workspaces and projects: screens
- Design System: Dinacharya
- work-item-detail.tsx
- Sprint 9: Scheduler and bell
- tick.yml
- drizzle-orm
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- @playwright/test
- scripts
- run-due-checks.ts
- project-board/screens.md
- eod-form.tsx
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- p/[key]/page.tsx
- makeOrg
- Sprint 6: EOD, day lock and blockers
- Sprint 8: Leave and holidays
- Sprint 7: Project board and 30-day summary
- zod
- action.ts
- today-sections.tsx
- write.ts
- Data model
- db/index.ts
- actions/projects.ts
- Operations (pilot)
- tick-loop.ts
- Sprint 3: Workspace settings and memberships
- Architecture overview
- Daily plan and EOD: functionality
- overview.md
- Notifications: functionality
- Users and auth: functionality
- PasswordInput
- day-leaf.tsx
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- pending.ts
- queries/work-items.ts
- services/api-tokens.ts
- Product
- lucide-react
- member-row.tsx
- F1. Assignee on create, and "assigned to you" on Today
- next
- app/layout.tsx
- board-dateline.tsx
- select.tsx
- mcp.ts
- change-password/form.tsx
- admin/page.tsx
- tabs.tsx
- better-auth
- runDueChecks
- Implementation sprints
- docs/README.md
- Work items: screens
- digest.ts
- actions/blockers.ts
- Today (`/today`)
- actions/holidays.ts
- bell.tsx
- run-due-checks.test.ts
- vercel.json
- actions/leave.ts
- lib/notifications.ts
- Getting started
- requireActor
- scripts/migrate-on-build.ts
- AI assistant access (MCP): functionality
- Users and auth: screens
- boardLink
- eslint.config.mjs
- Error handling
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- Features
- Dinacharya: open issues and bugs
- getActor
- AGENTS.md
- tick.ts
- CLAUDE.md
- AI assistant access (MCP): screens

## God Nodes (most connected - your core abstractions)
1. `AppError` - 128 edges
2. `drizzle-orm` - 95 edges
3. `Button()` - 83 edges
4. `db` - 82 edges
5. `assertCan()` - 79 edges
6. `useAction()` - 78 edges
7. `vitest` - 77 edges
8. `ok()` - 75 edges
9. `makeOrg()` - 72 edges
10. `makeUser()` - 67 edges

## Surprising Connections (you probably didn't know these)
- `System shape` --references--> `can()`  [INFERRED]
  docs/architecture/overview.md → src/server/authz.ts
- `Roles and permissions` --references--> `can()`  [INFERRED]
  README.md → src/server/authz.ts
- `Authorization` --references--> `assertCan()`  [INFERRED]
  docs/architecture/auth-permissions.md → src/server/authz.ts
- `Task 4.6: Edit and delete` --references--> `updateWorkItem()`  [INFERRED]
  docs/sprints/sprint-04-work-items-and-tags.md → src/server/services/work-items.ts
- `Private until submitted (user's call, 2026-12-07)` --references--> `visibleWorkItem()`  [INFERRED]
  docs/features/work-items/functionality.md → src/server/work-item-visibility.ts

## Import Cycles
- None detected.

## Communities (121 total, 10 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "AppError"
Cohesion: 0.06
Nodes (76): Super Admins (user's call, 2026-12-08), Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, Task 3.2: Projects, Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks (+68 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.10
Nodes (48): Task 4.5: Status, assignee, cancel and un-cancel, changeAssignee(), workItemLink(), excerpt(), reEstimateSchema, updateWorkItemSchema, changeAssigneeAction, assertCan() (+40 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.12
Nodes (42): CopyBlock(), LIFETIMES, NewTokenDialog(), handleCreate(), TokenSetup(), OneTimePassword(), ResetPasswordDialog(), RaiseBlockerDialog() (+34 more)

### Community 4 - "vitest"
Cohesion: 0.16
Nodes (21): Testing, Task 4.2: Create with numbering, and notifications, vitest, tags, workItems, workItemTags, resetDb(), Db (+13 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+8 more)

### Community 6 - "useAction"
Cohesion: 0.11
Nodes (41): TokenRow(), TagRowView(), handleRename(), capitalize(), daysText(), EntriesList(), move(), EntryRow() (+33 more)

### Community 7 - "work-items/page.tsx"
Cohesion: 0.15
Nodes (20): TodayPage(), instant, parseFilters(), toArray(), WorkItemsPage(), UsersPage(), Pager(), changeSize() (+12 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.18
Nodes (11): Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call), Time helper (+3 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (36): adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm, leaveSubjectOutside (+28 more)

### Community 11 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 12 - "members.tsx"
Cohesion: 0.15
Nodes (18): @base-ui/react, cn, lucide-react, react, HolidayRowView(), ProjectRowView(), handleRename(), COLOR_NAMES (+10 more)

### Community 13 - "services/workspaces.ts"
Cohesion: 0.07
Nodes (35): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+27 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "can"
Cohesion: 0.26
Nodes (9): instant, WorkItemDetailPage(), listActiveProjectMembers(), ProjectRef, resolvableBlockerIds(), WorkItemPermissions, workItemPermissions(), item (+1 more)

### Community 17 - "defineAction"
Cohesion: 0.27
Nodes (9): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles, Task 2.2: Actor, session and actions, defineAction(), fail() (+1 more)

### Community 18 - "plannable.ts"
Cohesion: 0.13
Nodes (24): Notes, Test levels, What a token can do, Who sees which items (user's call, 2026-12-10), actsOnWorkItem(), can(), Db, getSuggestions() (+16 more)

### Community 19 - "PageContainer"
Cohesion: 0.31
Nodes (11): Loading(), BoardLoading(), ProjectLoading(), WorkItemsLoading(), Loading(), SectionSkeleton(), SettingsLoading(), PageContainer() (+3 more)

### Community 20 - "work-items-list.tsx"
Cohesion: 0.10
Nodes (33): TagLike, buttonVariants(), buttonVariantsBase, NotSubmittedBadge(), OverEstimateBadge(), PRIORITY_LABELS, PRIORITY_OPTIONS, PRIORITY_TONE (+25 more)

### Community 21 - "session.ts"
Cohesion: 0.08
Nodes (36): instant, WorkspaceLayout(), instant, instant, instant, SchedulePage(), instant, instant (+28 more)

### Community 22 - "Tasks"
Cohesion: 0.08
Nodes (22): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+14 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.07
Nodes (43): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+35 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 26 - "users-tab.tsx"
Cohesion: 0.11
Nodes (32): sonner, SuperAdminLine(), handleResetPassword(), SuperAdminRow, AdminRow(), handleResetPassword(), WsAdminRow, MemberRow() (+24 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.08
Nodes (31): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput (+23 more)

### Community 28 - "mcp/format.ts"
Cohesion: 0.31
Nodes (15): formatDateTime(), BoardDay, boardEntry(), entry(), formatBoardDay(), blocker(), formatPlannable(), formatToday() (+7 more)

### Community 29 - "past-day-sections.tsx"
Cohesion: 0.23
Nodes (10): Task 6.3: Yesterday section, STATUS_LABELS, pastPlanLine(), TONE_CLASS, capitalize(), PastDaySections(), PastEntry(), StateLine() (+2 more)

### Community 30 - "Workspaces and projects: screens"
Cohesion: 0.11
Nodes (15): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins), Header bell (every page), Notifications: screens, `/admin`: Workspaces section (Super Admin only), App header (every page) (+7 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.04
Nodes (45): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+37 more)

### Community 32 - "work-item-detail.tsx"
Cohesion: 0.10
Nodes (41): BlockerList(), BlockerRowView(), ConfirmAction(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription() (+33 more)

### Community 33 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "drizzle-orm"
Cohesion: 0.09
Nodes (36): drizzle-orm, AppLayout(), instant, user, blockers, dayPlans, planEntries, planEntryStatusEnum (+28 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.09
Nodes (29): devDependencies, drizzle-kit@0.31.11, @modelcontextprotocol/client@2.5.0, @playwright/test@1.65.2, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15, @types/node@^20 (+21 more)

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
Cohesion: 0.12
Nodes (17): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, date-fns@4.4.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, @modelcontextprotocol/server@2.5.0, next@16.5.0 (+9 more)

### Community 42 - "@playwright/test"
Cohesion: 0.08
Nodes (33): @playwright/test, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD, Db (+25 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "run-due-checks.ts"
Cohesion: 0.18
Nodes (16): PlanReminderPayload, Tx, getEligibleMembers(), alreadyRan(), assertValidTimezone(), CheckKind, claimCheck(), Db (+8 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "eod-form.tsx"
Cohesion: 0.23
Nodes (15): EodForm(), handleSubmit(), rowFor(), showFieldErrors(), EodRow(), EodStatus, initialRow(), initialStatus() (+7 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Button"
Cohesion: 0.08
Nodes (55): CreateWorkspaceForm(), DEFAULTS, TIMEZONE_OPTIONS, SuperAdminForm(), handleSubmit(), WorkspaceAdminsForm(), handleSubmit(), AddLeaveForm() (+47 more)

### Community 50 - "Dinacharya"
Cohesion: 0.13
Nodes (15): A typical day, Alerts, Commands, Contents, Contributing, Deployment, Dinacharya, Documentation (+7 more)

### Community 51 - "p/[key]/page.tsx"
Cohesion: 0.23
Nodes (10): instant, ProjectPage(), BoardHeader(), BoardTabs(), PageHeader(), Card(), CardContent(), CardDescription() (+2 more)

### Community 52 - "makeOrg"
Cohesion: 0.18
Nodes (38): actorFor(), makeHoliday(), makeMember(), makeOrg(), makeProject(), makeUser(), makeWorkspace(), setup() (+30 more)

### Community 53 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.4: Blockers, Task 6.5: Demo seed and end-to-end flow (+2 more)

### Community 54 - "Sprint 8: Leave and holidays"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow (+2 more)

### Community 55 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 56 - "zod"
Cohesion: 0.09
Nodes (20): zod, estimateDays, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, UpdateMyNameInput (+12 more)

### Community 57 - "action.ts"
Cohesion: 0.25
Nodes (10): AI assistant access (MCP) follow-ups, logError(), logInfo(), serializeError(), defineTool(), runTool(), ToolConfig, toolError() (+2 more)

### Community 58 - "today-sections.tsx"
Cohesion: 0.33
Nodes (9): DayClosed(), ProjectStatus(), TodaySections(), YesterdayEod(), formatDay(), ASSIGNEE_MINE, workItemsLink(), isEodClosed() (+1 more)

### Community 59 - "write.ts"
Cohesion: 0.08
Nodes (55): Read tools (built), The MCP server (`/api/mcp`), Write tools (built), Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow (+47 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "db/index.ts"
Cohesion: 0.09
Nodes (17): main(), main(), changePasswordSchema, auth, db, account, session, verification (+9 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.16
Nodes (15): AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField, ProjectIdInput, projectIdSchema (+7 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.22
Nodes (9): AI assistant tokens, Checks after any change, If Vercel suspends the Hobby project, Migrations, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password (+1 more)

### Community 65 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "Daily plan and EOD: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+8 more)

### Community 68 - "overview.md"
Cohesion: 0.27
Nodes (4): Acceptance criteria, Build verification (future work), Testing, Features

### Community 69 - "Notifications: functionality"
Cohesion: 0.25
Nodes (8): Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call), Who is checked

### Community 70 - "Users and auth: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Account creation, Changing your own name (user's call, 2026-12-08), Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules (+6 more)

### Community 71 - "PasswordInput"
Cohesion: 0.27
Nodes (9): LoginPage(), PasswordInput(), InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants, InputGroupInput() (+1 more)

### Community 72 - "day-leaf.tsx"
Cohesion: 0.12
Nodes (26): Decisions needed, dayHref(), DayLeaf(), eodLine(), LEAVE_TEXT, Line, pastEodLine(), planLine() (+18 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.27
Nodes (4): dotenv@18.0.10, dotenv, root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.11
Nodes (17): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+9 more)

### Community 76 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 77 - "queries/work-items.ts"
Cohesion: 0.05
Nodes (82): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 7.2: Board day query, Task 8.2: Holidays service, Task 9.3: `runDueChecks`, Db, effectiveEntryStatus() (+74 more)

### Community 78 - "services/api-tokens.ts"
Cohesion: 0.11
Nodes (28): DELETE, GET, handle(), handler, POST, createApiTokenActionSchema, CreateApiTokenInput, createApiTokenSchema (+20 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "lucide-react"
Cohesion: 0.22
Nodes (10): AppHeader(), HeaderUser, initials(), useVisitCounter(), DropdownMenuGroup(), DropdownMenuLabel(), DropdownMenuRadioGroup(), DropdownMenuRadioItem() (+2 more)

### Community 81 - "member-row.tsx"
Cohesion: 0.13
Nodes (28): BoardPage(), instant, toArray(), anyOf(), BoardSummary(), BoardBlockerList(), toBlockerRow(), capitalize() (+20 more)

### Community 82 - "F1. Assignee on create, and "assigned to you" on Today"
Cohesion: 0.18
Nodes (10): Dinacharya: future tasks, F1. Assignee on create, and "assigned to you" on Today, F2. Every member sees every work item, How it works today, Questions to settle first, Questions to settle first, What the owner asked for (2026-12-10), What the owner asked for (2026-12-10) (+2 more)

### Community 83 - "next"
Cohesion: 0.14
Nodes (9): nextConfig, date-fns, next, instant, SettingsTabs(), TABS, instant, TABS (+1 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "board-dateline.tsx"
Cohesion: 0.18
Nodes (17): @date-fns/tz@1.5.0, @date-fns/tz, AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline(), DueRow(), nextDue() (+9 more)

### Community 86 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 87 - "mcp.ts"
Cohesion: 0.44
Nodes (7): call(), clients, connect(), MCP_URL, setupWebTeam(), tokenFor(), newItem

### Community 88 - "change-password/form.tsx"
Cohesion: 0.27
Nodes (9): ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, confirm(), setOpen(), errorMessage(), run() (+1 more)

### Community 89 - "admin/page.tsx"
Cohesion: 0.16
Nodes (36): AdminPage(), instant, SuperAdminsRoster(), WorkspaceAdminsRoster(), AppError(), MyLeaveList(), ApiTokens(), HolidaysTable() (+28 more)

### Community 90 - "tabs.tsx"
Cohesion: 0.29
Nodes (4): class-variance-authority@^0.7.1, class-variance-authority, TabsList(), tabsListVariants

### Community 91 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 92 - "runDueChecks"
Cohesion: 0.31
Nodes (7): Acceptance criteria, Acceptance criteria, Running the scheduler locally, POST(), isValidCronAuth(), sha256(), runDueChecks()

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "docs/README.md"
Cohesion: 0.12
Nodes (13): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+5 more)

### Community 95 - "Work items: screens"
Cohesion: 0.33
Nodes (6): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 96 - "digest.ts"
Cohesion: 0.22
Nodes (8): DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, buildDigest(), DigestInput, blocker, empty

### Community 97 - "actions/blockers.ts"
Cohesion: 0.28
Nodes (7): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema

### Community 99 - "actions/holidays.ts"
Cohesion: 0.28
Nodes (6): AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema

### Community 100 - "bell.tsx"
Cohesion: 0.11
Nodes (24): fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), useNotifications() (+16 more)

### Community 101 - "run-due-checks.test.ts"
Cohesion: 0.11
Nodes (11): Task 9.1: Bell, Db, Db, markAllRead(), markRead(), JOINED, THU_0115, THU_0315 (+3 more)

### Community 103 - "actions/leave.ts"
Cohesion: 0.28
Nodes (6): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema

### Community 104 - "lib/notifications.ts"
Cohesion: 0.21
Nodes (11): EXCERPT_LENGTH, itemRef(), NOTED_VERB, notificationDetail(), NotificationType, PlanMissingPayload, plural(), ScheduledContext (+3 more)

### Community 105 - "Getting started"
Cohesion: 0.22
Nodes (9): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+1 more)

### Community 106 - "requireActor"
Cohesion: 0.12
Nodes (27): instant, LeavePage(), instant, ProfilePage(), instant, ProjectLayout(), HolidaysPage(), WorkspaceSettingsLayout() (+19 more)

### Community 107 - "scripts/migrate-on-build.ts"
Cohesion: 0.46
Nodes (5): pg@8.23.1, pg, main(), directDatabaseUrl(), shouldMigrateOnBuild()

### Community 108 - "AI assistant access (MCP): functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, AI assistant access (MCP): functionality, Connecting an assistant, Edge cases, Inputs, Personal access tokens, Purpose (user's call, 2026-12-09), When a token stops working

### Community 109 - "Users and auth: screens"
Cohesion: 0.29
Nodes (7): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, `/profile`: your own details (user's call, 2026-12-08), Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 110 - "boardLink"
Cohesion: 0.39
Nodes (7): DigestSections(), memberLink(), ItemRef(), Section(), boardLink(), DigestMember, EodDigestPayload

### Community 111 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 112 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 114 - "Features"
Cohesion: 0.40
Nodes (5): Features, For every member, For project leads, For the Super Admin, For workspace admins

### Community 115 - "Dinacharya: open issues and bugs"
Cohesion: 0.50
Nodes (3): Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping

### Community 116 - "getActor"
Cohesion: 0.83
Nodes (3): GET(), listNotifications(), getActor()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `useAction` to `work-item-detail.tsx`, `work-item-detail.tsx`, `bell.tsx`, `members.tsx`, `pending.ts`, `eod-form.tsx`, `Product`, `Button`, `Dinacharya`, `work-items-list.tsx`, `Decisions and sources`, `users-tab.tsx`, `change-password/form.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `AppError` be split into smaller, more focused modules?**
  _Cohesion score 0.0608250526949714 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `drizzle-orm` to `AppError`, `services/work-items.ts`, `vitest`, `services/workspaces.ts`, `plannable.ts`, `session.ts`, `services/tags.ts`, `package.json`, `dependencies`, `@playwright/test`, `run-due-checks.ts`, `makeOrg`, `write.ts`, `db/index.ts`, `dotenv`, `queries/work-items.ts`, `services/api-tokens.ts`, `member-row.tsx`, `mcp.ts`, `run-due-checks.test.ts`, `requireActor`, `scripts/migrate-on-build.ts`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0955837870538415 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `services/work-items.ts`, `work-items/page.tsx`, `requireActor`, `authz.test.ts`, `queries/work-items.ts`, `services/api-tokens.ts`, `services/workspaces.ts`, `can`, `member-row.tsx`, `plannable.ts`, `p/[key]/page.tsx`, `makeOrg`, `session.ts`, `services/tags.ts`, `admin/page.tsx`, `write.ts`, `action.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12343358395989974 - nodes in this community are weakly interconnected._