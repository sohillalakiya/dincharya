# Graph Report - dinacharya  (2026-12-10)

## Corpus Check
- 412 files · ~257,463 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2485 nodes · 8856 edges · 119 communities (110 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 226 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `22741cfa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- services/users.ts
- services/work-items.ts
- work-item-detail.tsx
- next
- Work items: functionality
- vitest
- PasswordInput
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- work-items-list.tsx
- fixtures.ts
- services/workspaces.ts
- Configuration and deploy
- Project board: functionality
- can
- services/leave.ts
- today.ts
- work-items/page.tsx
- item-picker.tsx
- db/index.ts
- Tasks
- services/tags.ts
- Decisions and sources
- AppError
- app-header.tsx
- actions/day-plans.ts
- today-sections.tsx
- run-due-checks.ts
- daily-plan-and-eod/screens.md
- Design System: Dinacharya
- ConfirmAction
- Sprint 9: Scheduler and bell
- tick.yml
- PageContainer
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- @playwright/test
- scripts
- actions/users.ts
- project-board/screens.md
- EodForm
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- users-tab.tsx
- Dinacharya
- AGENTS.md
- day-leaf.tsx
- Sprint 6: EOD, day lock and blockers
- Sprint 8: Leave and holidays
- db/index.ts
- ok
- Workspaces and projects: screens
- Sprint 7: Project board and 30-day summary
- services/day-plans.ts
- Data model
- factories.ts
- actions/projects.ts
- Operations (pilot)
- tick-loop.ts
- Sprint 3: Workspace settings and memberships
- Architecture overview
- Daily plan and EOD: functionality
- overview.md
- Notifications: functionality
- Users and auth: functionality
- requireActor
- board-dateline.tsx
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- pending.ts
- day.ts
- services/api-tokens.ts
- Product
- settings/layout.tsx
- select.tsx
- run-due-checks.test.ts
- Error handling
- app/layout.tsx
- member-row.tsx
- field.tsx
- p/[key]/page.tsx
- actions/holidays.ts
- Getting started
- actions/blockers.ts
- better-auth
- CLAUDE.md
- Implementation sprints
- Blockers: functionality
- Work items: screens
- read.ts
- Tasks
- Today (`/today`)
- Dinacharya: docs
- bell.tsx
- tabs.tsx
- vercel.json
- How it works
- past-day-sections.tsx
- eslint.config.mjs
- Dinacharya: open issues and bugs
- scripts/migrate-on-build.ts
- AI assistant access (MCP): functionality
- Users and auth: screens
- unarchiveProject
- PageHeader
- Sprint 4: Work items and tags
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- Sprint 5: Daily plan
- Tasks
- SearchBox
- Testing
- Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`)

## God Nodes (most connected - your core abstractions)
1. `AppError` - 126 edges
2. `drizzle-orm` - 94 edges
3. `Button()` - 83 edges
4. `db` - 80 edges
5. `assertCan()` - 79 edges
6. `useAction()` - 78 edges
7. `vitest` - 75 edges
8. `ok()` - 75 edges
9. `makeOrg()` - 72 edges
10. `makeUser()` - 67 edges

## Surprising Connections (you probably didn't know these)
- `Design inconsistencies` --references--> `FormError()`  [INFERRED]
  ISSUES.md → src/components/register/form-error.tsx
- `InkTags` --references--> `pickTagColor()`  [INFERRED]
  DESIGN.md → src/lib/tags.ts
- `Do:` --references--> `useAction()`  [INFERRED]
  DESIGN.md → src/lib/use-action.ts
- `Toasts` --references--> `useAction()`  [INFERRED]
  DESIGN.md → src/lib/use-action.ts
- `Agent's calls` --references--> `useAction()`  [INFERRED]
  docs/architecture/decisions.md → src/lib/use-action.ts

## Import Cycles
- None detected.

## Communities (119 total, 9 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "services/users.ts"
Cohesion: 0.15
Nodes (18): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), Resource, Db, listSuperAdmins(), listWorkspaceAdmins(), listWorkspaces() (+10 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.06
Nodes (58): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.5: Status, assignee, cancel and un-cancel, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks (+50 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.10
Nodes (56): CopyBlock(), NewTokenDialog(), TokenSetup(), ResetPasswordDialog(), RaiseBlockerDialog(), TagInput(), addName(), isSelected() (+48 more)

### Community 4 - "next"
Cohesion: 0.10
Nodes (56): nextConfig, next, AdminPage(), instant, SuperAdminLine(), SuperAdminsRoster(), WorkspaceAdminsRoster(), AppError() (+48 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (17): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+9 more)

### Community 6 - "vitest"
Cohesion: 0.16
Nodes (45): addEntry(), createAndPlanWorkItem(), actorFor(), makeMember(), makeOrg(), makeProject(), makeUser(), makeWorkspace() (+37 more)

### Community 7 - "PasswordInput"
Cohesion: 0.15
Nodes (16): ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, LoginPage(), PasswordInput(), InputGroup(), InputGroupAddon() (+8 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (36): Action, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm (+28 more)

### Community 11 - "work-items-list.tsx"
Cohesion: 0.10
Nodes (33): InkTag(), TONES, Logo(), SunriseMark(), DAYS, NotSubmittedBadge(), OverEstimateBadge(), PRIORITY_OPTIONS (+25 more)

### Community 12 - "fixtures.ts"
Cohesion: 0.08
Nodes (52): Test levels, Task 3.3: Project members and leads, runDueChecks(), addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace() (+44 more)

### Community 13 - "services/workspaces.ts"
Cohesion: 0.12
Nodes (19): handleNameChange(), handleSubmit(), handleSubmit(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField (+11 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "can"
Cohesion: 0.22
Nodes (13): instant, WorkItemDetailPage(), can(), listActiveProjectMembers(), listWorkItems(), canDeleteWorkItem(), ProjectRef, resolvableBlockerIds() (+5 more)

### Community 17 - "services/leave.ts"
Cohesion: 0.21
Nodes (12): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+4 more)

### Community 18 - "today.ts"
Cohesion: 0.11
Nodes (45): Read tools (built), Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 7.2: Board day query, Db, effectiveEntryStatus(), effectiveEodNote() (+37 more)

### Community 19 - "work-items/page.tsx"
Cohesion: 0.16
Nodes (21): instant, parseFilters(), toArray(), WorkItemsPage(), instant, UsersPage(), Pager(), changeSize() (+13 more)

### Community 20 - "item-picker.tsx"
Cohesion: 0.18
Nodes (25): capitalize(), daysText(), EntriesList(), move(), EntryRow(), saveNote(), ErrorAlert(), ItemCode() (+17 more)

### Community 21 - "db/index.ts"
Cohesion: 0.07
Nodes (58): drizzle-orm, AppLayout(), instant, instant, instant, instant, createDb(), user (+50 more)

### Community 22 - "Tasks"
Cohesion: 0.07
Nodes (25): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+17 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.10
Nodes (35): Task 4.8: Tags, handleRename(), isValidTagName(), normalizeTagName(), pickTagColor(), TagColor, deleteTagAction, recolorTagAction (+27 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "AppError"
Cohesion: 0.21
Nodes (22): Task 5.2: Plan entries, Likely bugs, assertCan(), loadProjectForSearch(), assertProjectView(), AppError, assertDayOpen(), loadDayPlanForActor() (+14 more)

### Community 26 - "app-header.tsx"
Cohesion: 0.10
Nodes (25): @base-ui/react, cn, lucide-react, instant, ProjectMembersPage(), AppHeader(), HeaderUser, initials() (+17 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.12
Nodes (22): addEntryActionSchema, AddEntryInput, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, markNoWorkActionSchema, MarkNoWorkInput, removeEntryActionSchema, RemoveEntryInput (+14 more)

### Community 28 - "today-sections.tsx"
Cohesion: 0.18
Nodes (16): BlockerList(), BlockerRowView(), DayClosed(), STATUS_LABELS, ProjectStatus(), TodaySections(), YesterdayEod(), formatClock() (+8 more)

### Community 29 - "run-due-checks.ts"
Cohesion: 0.14
Nodes (28): Task 9.3: `runDueChecks`, main(), parseAt(), boardLink(), leadRecipients(), notify(), Tx, buildDigest() (+20 more)

### Community 30 - "daily-plan-and-eod/screens.md"
Cohesion: 0.14
Nodes (12): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins) (+4 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.04
Nodes (45): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+37 more)

### Community 32 - "ConfirmAction"
Cohesion: 0.20
Nodes (17): ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription() (+9 more)

### Community 33 - "Sprint 9: Scheduler and bell"
Cohesion: 0.29
Nodes (7): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Test plan

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "PageContainer"
Cohesion: 0.31
Nodes (11): Loading(), BoardLoading(), ProjectLoading(), WorkItemsLoading(), Loading(), SectionSkeleton(), SettingsLoading(), PageContainer() (+3 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.08
Nodes (30): devDependencies, dotenv@18.0.10, drizzle-kit@0.31.11, @modelcontextprotocol/client@2.5.0, @playwright/test@1.65.2, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15 (+22 more)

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
Nodes (19): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, @modelcontextprotocol/server@2.5.0, next@16.5.0 (+11 more)

### Community 42 - "@playwright/test"
Cohesion: 0.12
Nodes (14): @playwright/test, WEB_TEAM_SCHEDULE, ASHA_EMAIL, ASHA_PASSWORD, LEO_EMAIL, LEO_PASSWORD, PARTIAL_EOD_NOTE, RAVI_EMAIL (+6 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "actions/users.ts"
Cohesion: 0.09
Nodes (24): Super Admins (user's call, 2026-12-08), handleSubmit(), handleSubmit(), UpdateMyNameInput, updateMyNameSchema, userNameSchema, addExistingUserSchema, createUserAction (+16 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "EodForm"
Cohesion: 0.43
Nodes (7): EodForm(), handleSubmit(), rowFor(), showFieldErrors(), initialRow(), initialStatus(), submitEodAction

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "users-tab.tsx"
Cohesion: 0.08
Nodes (74): react, sonner, CreateWorkspaceForm(), DEFAULTS, TIMEZONE_OPTIONS, SuperAdminForm(), handleResetPassword(), SuperAdminRow (+66 more)

### Community 50 - "Dinacharya"
Cohesion: 0.13
Nodes (15): Commands, Contents, Contributing, Deployment, Dinacharya, Documentation, Features, For every member (+7 more)

### Community 52 - "day-leaf.tsx"
Cohesion: 0.17
Nodes (19): Decisions needed, dayHref(), DayLeaf(), eodLine(), LEAVE_TEXT, Line, pastEodLine(), pastPlanLine() (+11 more)

### Community 53 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+4 more)

### Community 54 - "Sprint 8: Leave and holidays"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow (+2 more)

### Community 55 - "db/index.ts"
Cohesion: 0.14
Nodes (13): vitest, auth, db, account, session, verification, Env, env (+5 more)

### Community 56 - "ok"
Cohesion: 0.11
Nodes (30): Task 2.2: Actor, session and actions, Task 9.1: Bell, zod, handleCreate(), handleSubmit(), EodRowInput, eodRowSchema, submitEodActionSchema (+22 more)

### Community 57 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "services/day-plans.ts"
Cohesion: 0.16
Nodes (18): Task 5.3: Submit plan and "no work today", addEntrySchema, createAndPlanWorkItemSchema, markNoWorkSchema, removeEntrySchema, reorderEntriesSchema, setEntryDoneSchema, setTodayNoteSchema (+10 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "factories.ts"
Cohesion: 0.11
Nodes (23): Testing, Task 4.2: Create with numbering, and notifications, dayPlans, planEntries, tags, workItems, workItemTags, testDb (+15 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.10
Nodes (26): handleSubmit(), handleSubmit(), handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField (+18 more)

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

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Account creation, Changing your own name (user's call, 2026-12-08), Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules (+6 more)

### Community 71 - "requireActor"
Cohesion: 0.22
Nodes (13): instant, WorkspaceLayout(), HolidaysPage(), instant, instant, ProjectsPage(), instant, SchedulePage() (+5 more)

### Community 72 - "board-dateline.tsx"
Cohesion: 0.14
Nodes (19): date-fns@4.4.0, date-fns, AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline(), DueRow(), nextDue() (+11 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.21
Nodes (5): dotenv, main(), globalSetup(), root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 77 - "day.ts"
Cohesion: 0.07
Nodes (49): What a token can do, Task 8.1: Leave service, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), BoardPage(), instant, toArray(), anyOf() (+41 more)

### Community 78 - "services/api-tokens.ts"
Cohesion: 0.11
Nodes (27): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles, createApiTokenActionSchema, CreateApiTokenInput (+19 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "settings/layout.tsx"
Cohesion: 0.19
Nodes (12): instant, LeavePage(), ProfilePage(), ProjectLayout(), instant, WorkspaceSettingsLayout(), SettingsTabs(), TABS (+4 more)

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "run-due-checks.test.ts"
Cohesion: 0.20
Nodes (6): JOINED, THU_0115, THU_0315, WED_1115, WED_1915, WED_2315

### Community 83 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 84 - "app/layout.tsx"
Cohesion: 0.17
Nodes (9): next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider(), Toaster() (+1 more)

### Community 85 - "member-row.tsx"
Cohesion: 0.20
Nodes (19): BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), attentionFirst(), EOD_STATES, memberAnchor() (+11 more)

### Community 86 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 87 - "p/[key]/page.tsx"
Cohesion: 0.36
Nodes (7): instant, ProjectPage(), Card(), CardContent(), CardDescription(), CardHeader(), CardTitle()

### Community 88 - "actions/holidays.ts"
Cohesion: 0.17
Nodes (12): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+4 more)

### Community 89 - "Getting started"
Cohesion: 0.20
Nodes (10): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+2 more)

### Community 90 - "actions/blockers.ts"
Cohesion: 0.19
Nodes (11): handleSubmit(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema (+3 more)

### Community 91 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 95 - "Work items: screens"
Cohesion: 0.33
Nodes (6): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 96 - "read.ts"
Cohesion: 0.07
Nodes (50): @modelcontextprotocol/server, DELETE, GET, handle(), handler, POST, ASSIGNEE_MINE, ASSIGNEE_NONE (+42 more)

### Community 97 - "Tasks"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+5 more)

### Community 99 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 100 - "bell.tsx"
Cohesion: 0.06
Nodes (45): GET(), fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem() (+37 more)

### Community 101 - "tabs.tsx"
Cohesion: 0.29
Nodes (4): class-variance-authority@^0.7.1, class-variance-authority, TabsList(), tabsListVariants

### Community 103 - "How it works"
Cohesion: 0.40
Nodes (5): A typical day, Alerts, How it works, Tags, What leads see

### Community 104 - "past-day-sections.tsx"
Cohesion: 0.27
Nodes (10): instant, TodayPage(), ENTRY_STATUSES, LiveClock(), capitalize(), PastDaySections(), PastEntry(), StateLine() (+2 more)

### Community 105 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 106 - "Dinacharya: open issues and bugs"
Cohesion: 0.50
Nodes (3): Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping

### Community 107 - "scripts/migrate-on-build.ts"
Cohesion: 0.46
Nodes (5): pg@8.23.1, pg, main(), directDatabaseUrl(), shouldMigrateOnBuild()

### Community 108 - "AI assistant access (MCP): functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, AI assistant access (MCP): functionality, Connecting an assistant, Edge cases, Inputs, Personal access tokens, Purpose (user's call, 2026-12-09), The MCP server (`/api/mcp`) (+2 more)

### Community 109 - "Users and auth: screens"
Cohesion: 0.29
Nodes (7): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, `/profile`: your own details (user's call, 2026-12-08), Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 110 - "unarchiveProject"
Cohesion: 0.40
Nodes (5): Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, unarchiveProject()

### Community 111 - "PageHeader"
Cohesion: 0.43
Nodes (4): BoardHeader(), BoardTabs(), TABS, PageHeader()

### Community 112 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 114 - "Sprint 5: Daily plan"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow (+2 more)

### Community 115 - "Tasks"
Cohesion: 0.40
Nodes (5): Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts, Task 9.5: End-to-end flow, Tasks, TickSummary

### Community 116 - "SearchBox"
Cohesion: 0.83
Nodes (4): SearchBox(), schedule(), search(), searchPlannableItemsAction

### Community 117 - "Testing"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification (future work), Testing

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `work-item-detail.tsx`, `PasswordInput`, `work-items-list.tsx`, `can`, `work-items/page.tsx`, `item-picker.tsx`, `db/index.ts`, `app-header.tsx`, `today-sections.tsx`, `package.json`, `dependencies`, `users-tab.tsx`, `day-leaf.tsx`, `db/index.ts`, `ok`, `requireActor`, `board-dateline.tsx`, `pending.ts`, `day.ts`, `settings/layout.tsx`, `app/layout.tsx`, `member-row.tsx`, `p/[key]/page.tsx`, `better-auth`, `bell.tsx`, `past-day-sections.tsx`, `PageHeader`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `services/users.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1476923076923077 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `db/index.ts` to `services/users.ts`, `services/work-items.ts`, `vitest`, `authz.test.ts`, `services/workspaces.ts`, `can`, `today.ts`, `work-items/page.tsx`, `db/index.ts`, `Tasks`, `services/tags.ts`, `actions/day-plans.ts`, `today-sections.tsx`, `package.json`, `users-tab.tsx`, `ok`, `factories.ts`, `tick-loop.ts`, `board-dateline.tsx`, `dotenv`, `day.ts`, `services/api-tokens.ts`, `run-due-checks.test.ts`, `read.ts`, `bell.tsx`, `scripts/migrate-on-build.ts`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.059395801331285206 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `db/index.ts` to `services/users.ts`, `services/work-items.ts`, `vitest`, `fixtures.ts`, `services/workspaces.ts`, `services/leave.ts`, `today.ts`, `services/tags.ts`, `run-due-checks.ts`, `package.json`, `dependencies`, `db/index.ts`, `ok`, `services/day-plans.ts`, `factories.ts`, `dotenv`, `day.ts`, `services/api-tokens.ts`, `run-due-checks.test.ts`, `read.ts`, `bell.tsx`, `scripts/migrate-on-build.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09627092846270928 - nodes in this community are weakly interconnected._