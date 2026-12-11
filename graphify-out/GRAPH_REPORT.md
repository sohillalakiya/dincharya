# Graph Report - dinacharya  (2026-12-11)

## Corpus Check
- 429 files · ~288,774 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2609 nodes · 9662 edges · 115 communities (106 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 267 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5a3109ea`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- services/users.ts
- services/work-items.ts
- work-item-detail.tsx
- mcp-limits-and-log.test.ts
- Work items: functionality
- useAction
- board/page.tsx
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- field.tsx
- schema/index.ts
- Empty
- Configuration and deploy
- can
- WsClock
- result.ts
- today.ts
- server/seed-demo.ts
- summary-table.tsx
- Getting started
- Tasks
- services/tags.ts
- Decisions and sources
- localDate
- users-tab.tsx
- actions/day-plans.ts
- mcp/route.ts
- services/eod.ts
- Workspaces and projects: screens
- Design System: Dinacharya
- work-item-detail.tsx
- Sprint 8: Leave and holidays
- tick.yml
- db/index.ts
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- @playwright/test
- scripts
- How it works
- project-board/screens.md
- eod-form.tsx
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Label
- Dinacharya
- createWorkspace
- makeOrg
- factories.ts
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- Work items: screens
- Tasks
- today-sections.tsx
- AppError
- Data model
- mcp/format.ts
- actions/projects.ts
- Operations (pilot)
- tick-loop.ts
- Sprint 5: Daily plan
- Architecture overview
- Daily plan and EOD: functionality
- overview.md
- Notifications: functionality
- Users and auth: functionality
- services/day-plans.ts
- day-leaf.tsx
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- pending.ts
- queries/work-items.ts
- services/api-tokens.ts
- Product
- requireActor
- member-row.tsx
- Sprint 4: Work items and tags
- lucide-react
- app/layout.tsx
- board-dateline.tsx
- select.tsx
- class-variance-authority
- runDueChecks
- projects-tab.tsx
- Blockers: functionality
- better-auth
- run-due-checks.ts
- Implementation sprints
- overview.md
- next
- Tasks
- services/blockers.ts
- Today (`/today`)
- actions/holidays.ts
- bell.tsx
- vercel.json
- services/leave.ts
- scripts/migrate-on-build.ts
- AI assistant access (MCP): functionality
- Users and auth: screens
- Sprint 6: EOD, day lock and blockers
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- F1. Assignee on create, and "assigned to you" on Today
- button.tsx
- queries/notifications.ts
- AGENTS.md
- Dinacharya: docs
- CLAUDE.md
- useNotifications

## God Nodes (most connected - your core abstractions)
1. `AppError` - 135 edges
2. `drizzle-orm` - 104 edges
3. `db` - 86 edges
4. `Button()` - 84 edges
5. `vitest` - 81 edges
6. `assertCan()` - 79 edges
7. `useAction()` - 79 edges
8. `ok()` - 76 edges
9. `makeOrg()` - 74 edges
10. `makeUser()` - 71 edges

## Surprising Connections (you probably didn't know these)
- `Design inconsistencies` --references--> `FormError()`  [INFERRED]
  ISSUES.md → src/components/register/form-error.tsx
- `System shape` --references--> `can()`  [INFERRED]
  docs/architecture/overview.md → src/server/authz.ts
- `Roles and permissions` --references--> `can()`  [INFERRED]
  README.md → src/server/authz.ts
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts
- `Your open items (user's call, 2026-12-08)` --references--> `listMyOpenItems()`  [INFERRED]
  docs/features/daily-plan-and-eod/functionality.md → src/server/queries/plannable.ts

## Import Cycles
- None detected.

## Communities (115 total, 9 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "services/users.ts"
Cohesion: 0.09
Nodes (38): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), instant, TagsPage(), UpdateMyNameInput, updateMyNameSchema, userNameSchema (+30 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.09
Nodes (36): Task 4.5: Status, assignee, cancel and un-cancel, CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, requiredTagsField (+28 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.10
Nodes (52): ApiTokens(), CopyBlock(), LIFETIMES, NewTokenDialog(), handleCreate(), RecentActivity(), TokenRow(), TokenSetup() (+44 more)

### Community 4 - "mcp-limits-and-log.test.ts"
Cohesion: 0.16
Nodes (22): DELETE, GET, handle(), POST, mcpRateLimits, Db, MCP_CALLS_PER_MINUTE, pruneMcpRateLimits() (+14 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+8 more)

### Community 6 - "useAction"
Cohesion: 0.12
Nodes (42): AddHolidayForm(), CreateProjectForm(), handleSubmit(), FormError(), AssignedByMeList(), AssignedToMeSection(), capitalize(), daysText() (+34 more)

### Community 7 - "board/page.tsx"
Cohesion: 0.17
Nodes (15): Task 8.1: Leave service, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), BoardPage(), instant, toArray(), BoardHeader(), BoardTabs() (+7 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Housekeeping (2026-12-11), Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick (+5 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (38): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+30 more)

### Community 11 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 12 - "schema/index.ts"
Cohesion: 0.10
Nodes (40): drizzle-orm, AppLayout(), instant, instant, createDb(), user, planEntryStatusEnum, leavePartEnum (+32 more)

### Community 13 - "Empty"
Cohesion: 0.37
Nodes (13): AppError(), MyLeaveList(), NotFound(), OpenBlockersPanel(), OverEstimatePanel(), Empty(), EmptyContent(), EmptyDescription() (+5 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "can"
Cohesion: 0.28
Nodes (10): Who sees which items (user's call, 2026-12-10), actsOnWorkItem(), can(), canDeleteWorkItem(), ProjectRef, resolvableBlockerIds(), WorkItemPermissions, workItemPermissions() (+2 more)

### Community 16 - "WsClock"
Cohesion: 0.18
Nodes (8): isMemberOn(), SummaryDateInfo, SummaryInput, WsClock, kolkata, HOLIDAYS, JOINED_NOV_9, ws

### Community 17 - "result.ts"
Cohesion: 0.13
Nodes (20): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors, Task 2.2: Actor, session and actions, zod, ChangePasswordPage() (+12 more)

### Community 18 - "today.ts"
Cohesion: 0.11
Nodes (40): Read tools (built), Task 6.1: Submit and edit EOD, Task 7.2: Board day query, Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), effectiveEntryStatus(), effectiveEodNote(), estimateDays (+32 more)

### Community 19 - "server/seed-demo.ts"
Cohesion: 0.14
Nodes (15): handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema (+7 more)

### Community 20 - "summary-table.tsx"
Cohesion: 0.26
Nodes (8): anyOf(), BoardSummary(), COLUMNS, compare(), SortKey, SummaryTable(), useSidewaysOverflow(), SummaryRow

### Community 21 - "Getting started"
Cohesion: 0.20
Nodes (10): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+2 more)

### Community 22 - "Tasks"
Cohesion: 0.08
Nodes (22): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+14 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.11
Nodes (31): Task 4.8: Tags, isValidTagName(), normalizeTagName(), pickTagColor(), TagColor, deleteTagAction, recolorTagAction, searchTagsAction (+23 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "localDate"
Cohesion: 0.23
Nodes (20): Shared names, Task 5.1: Today view, Task 9.3: `runDueChecks`, addDays(), buildDateRange(), summaryDates(), summaryRange(), dueAt() (+12 more)

### Community 26 - "users-tab.tsx"
Cohesion: 0.08
Nodes (46): sonner, SuperAdminForm(), handleSubmit(), SuperAdminLine(), handleResetPassword(), SuperAdminRow, AdminRow(), handleResetPassword() (+38 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.08
Nodes (31): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput (+23 more)

### Community 28 - "mcp/route.ts"
Cohesion: 0.13
Nodes (18): AI assistant access (MCP) follow-ups, @modelcontextprotocol/server@2.5.0, @modelcontextprotocol/server, handler, logError(), logInfo(), serializeError(), Db (+10 more)

### Community 29 - "services/eod.ts"
Cohesion: 0.19
Nodes (10): EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, checkEod(), Db, fieldError() (+2 more)

### Community 30 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.04
Nodes (45): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+37 more)

### Community 32 - "work-item-detail.tsx"
Cohesion: 0.07
Nodes (57): BlockerList(), BlockerRowView(), ConfirmAction(), confirm(), setOpen(), InkTag(), TONES, AlertDialog() (+49 more)

### Community 33 - "Sprint 8: Leave and holidays"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow (+2 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "db/index.ts"
Cohesion: 0.11
Nodes (18): vitest, main(), changePasswordSchema, auth, db, account, session, verification (+10 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.08
Nodes (32): eslintConfig, devDependencies, eslint@^10, eslint-config-next@16.5.0, @modelcontextprotocol/client@2.5.0, @playwright/test@1.65.2, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3 (+24 more)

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
Nodes (17): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0, react@19.3.1 (+9 more)

### Community 42 - "@playwright/test"
Cohesion: 0.08
Nodes (35): @playwright/test, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD (+27 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "How it works"
Cohesion: 0.40
Nodes (5): A typical day, Alerts, How it works, Tags, What leads see

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "eod-form.tsx"
Cohesion: 0.15
Nodes (19): @base-ui/react, cn, lucide-react, TagLike, EodForm(), handleSubmit(), rowFor(), showFieldErrors() (+11 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Label"
Cohesion: 0.08
Nodes (48): react, CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, AddLeaveForm(), handleSubmit(), LeaveRow() (+40 more)

### Community 50 - "Dinacharya"
Cohesion: 0.13
Nodes (15): Commands, Contents, Contributing, Deployment, Dinacharya, Documentation, Features, For every member (+7 more)

### Community 51 - "createWorkspace"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+5 more)

### Community 52 - "makeOrg"
Cohesion: 0.12
Nodes (49): Task 4.2: Create with numbering, and notifications, actorFor(), makeDayPlan(), makeEntry(), makeMember(), makeOrg(), makeProject(), makeUser() (+41 more)

### Community 53 - "factories.ts"
Cohesion: 0.12
Nodes (16): Testing, Db, holidays, Db, getHolidaySet(), Db, makeBlocker(), makeHoliday() (+8 more)

### Community 54 - "server/seed-demo.ts"
Cohesion: 0.15
Nodes (30): Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+22 more)

### Community 55 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 56 - "Work items: screens"
Cohesion: 0.33
Nodes (6): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 57 - "Tasks"
Cohesion: 0.29
Nodes (7): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 58 - "today-sections.tsx"
Cohesion: 0.13
Nodes (23): Task 6.3: Yesterday section, instant, TodayPage(), DayClosed(), STATUS_LABELS, pastPlanLine(), TONE_CLASS, LiveClock() (+15 more)

### Community 59 - "AppError"
Cohesion: 0.08
Nodes (57): Write tools (built), Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, How it works today (+49 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "mcp/format.ts"
Cohesion: 0.22
Nodes (20): formatDateTime(), BoardDay, boardEntry(), entry(), formatBoardDay(), blocker(), formatPlannable(), formatToday() (+12 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.08
Nodes (36): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow (+28 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.22
Nodes (9): AI assistant tokens, Checks after any change, If Vercel suspends the Hobby project, Migrations, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password (+1 more)

### Community 65 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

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
Cohesion: 0.13
Nodes (15): Acceptance criteria, Account creation, Changing your own name (user's call, 2026-12-08), Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules (+7 more)

### Community 71 - "services/day-plans.ts"
Cohesion: 0.18
Nodes (14): loadHolidaySet(), dayPlans, addEntry(), Db, findDayPlan(), findOrCreateDayPlan(), isUniqueViolation(), submitPlan() (+6 more)

### Community 72 - "day-leaf.tsx"
Cohesion: 0.12
Nodes (25): Decisions needed, dayHref(), DayLeaf(), eodLine(), LEAVE_TEXT, Line, pastEodLine(), planLine() (+17 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.19
Nodes (6): dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 77 - "queries/work-items.ts"
Cohesion: 0.07
Nodes (37): BoardTag, Db, GetBoardDayInput, WorkItemPriority, WorkItemType, DayPlanSnapshot, EodState, eodState() (+29 more)

### Community 78 - "services/api-tokens.ts"
Cohesion: 0.07
Nodes (41): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles, 30-day member summary, Acceptance criteria (+33 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "requireActor"
Cohesion: 0.05
Nodes (64): instant, LeavePage(), Loading(), instant, ProfilePage(), instant, WorkspaceLayout(), BoardLoading() (+56 more)

### Community 81 - "member-row.tsx"
Cohesion: 0.18
Nodes (21): BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), assistantLabel(), ENTRY_STATUSES, EOD_STATES (+13 more)

### Community 82 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 83 - "lucide-react"
Cohesion: 0.11
Nodes (27): MemberRow(), ProjectRowView(), TagRowView(), handleRename(), AppHeader(), HeaderUser, initials(), useVisitCounter() (+19 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "board-dateline.tsx"
Cohesion: 0.16
Nodes (19): date-fns@4.4.0, date-fns, AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline(), DueRow(), nextDue() (+11 more)

### Community 86 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 88 - "runDueChecks"
Cohesion: 0.10
Nodes (21): Acceptance criteria, Build verification, Test levels, Testing, Build notes (2026-12-05), Coverage, Done when, Manual test script (+13 more)

### Community 89 - "projects-tab.tsx"
Cohesion: 0.19
Nodes (26): AdminPage(), instant, SuperAdminsRoster(), WorkspaceAdminsRoster(), HolidayRowView(), HolidaysTable(), MembersTable(), ProjectsTable() (+18 more)

### Community 90 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 91 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 92 - "run-due-checks.ts"
Cohesion: 0.08
Nodes (41): main(), parseAt(), DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, EXCERPT_LENGTH (+33 more)

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "overview.md"
Cohesion: 0.14
Nodes (12): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins) (+4 more)

### Community 95 - "next"
Cohesion: 0.14
Nodes (9): nextConfig, next, HolidaysPage(), instant, instant, ProjectsPage(), instant, listHolidays() (+1 more)

### Community 96 - "Tasks"
Cohesion: 0.50
Nodes (4): Task 6.2: Day lock on read, Task 6.4: Blockers, Task 6.5: Demo seed and end-to-end flow, Tasks

### Community 97 - "services/blockers.ts"
Cohesion: 0.17
Nodes (20): handleSubmit(), excerpt(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput (+12 more)

### Community 99 - "actions/holidays.ts"
Cohesion: 0.19
Nodes (13): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+5 more)

### Community 100 - "bell.tsx"
Cohesion: 0.10
Nodes (26): Task 9.1: Bell, class-variance-authority@^0.7.1, class-variance-authority, formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead() (+18 more)

### Community 103 - "services/leave.ts"
Cohesion: 0.20
Nodes (13): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+5 more)

### Community 107 - "scripts/migrate-on-build.ts"
Cohesion: 0.46
Nodes (5): pg@8.23.1, pg, main(), directDatabaseUrl(), shouldMigrateOnBuild()

### Community 108 - "AI assistant access (MCP): functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, AI assistant access (MCP): functionality, Connecting an assistant, Edge cases, Inputs, Personal access tokens, Purpose (user's call, 2026-12-09), The MCP server (`/api/mcp`) (+2 more)

### Community 109 - "Users and auth: screens"
Cohesion: 0.29
Nodes (7): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, `/profile`: your own details (user's call, 2026-12-08), Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 111 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Test plan

### Community 114 - "F1. Assignee on create, and "assigned to you" on Today"
Cohesion: 0.18
Nodes (10): Dinacharya: future tasks, F1. Assignee on create, and "assigned to you" on Today, F2. Every member sees every work item, How it works today, Questions to settle first, Questions to settle first, What the owner asked for (2026-12-10), What the owner asked for (2026-12-10) (+2 more)

### Community 115 - "button.tsx"
Cohesion: 0.18
Nodes (15): AddMemberForm(), handleSubmit(), instant, ProjectMembersPage(), buttonVariants(), buttonVariantsBase, ClearFiltersLink(), DateField() (+7 more)

### Community 116 - "queries/notifications.ts"
Cohesion: 0.53
Nodes (4): GET(), notificationDetail(), Db, listNotifications()

### Community 118 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 121 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `useAction` to `work-item-detail.tsx`, `work-item-detail.tsx`, `bell.tsx`, `pending.ts`, `eod-form.tsx`, `Product`, `Label`, `Dinacharya`, `lucide-react`, `button.tsx`, `Decisions and sources`, `projects-tab.tsx`, `users-tab.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `services/users.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08668076109936575 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `services/users.ts`, `services/work-items.ts`, `board/page.tsx`, `authz.test.ts`, `schema/index.ts`, `result.ts`, `today.ts`, `server/seed-demo.ts`, `services/tags.ts`, `mcp/route.ts`, `services/eod.ts`, `db/index.ts`, `server/seed-demo.ts`, `mcp/format.ts`, `actions/projects.ts`, `services/day-plans.ts`, `queries/work-items.ts`, `services/api-tokens.ts`, `requireActor`, `projects-tab.tsx`, `next`, `services/blockers.ts`, `actions/holidays.ts`, `services/leave.ts`, `button.tsx`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09102564102564102 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `schema/index.ts` to `services/users.ts`, `services/work-items.ts`, `mcp-limits-and-log.test.ts`, `board/page.tsx`, `today.ts`, `server/seed-demo.ts`, `services/tags.ts`, `services/eod.ts`, `db/index.ts`, `package.json`, `dependencies`, `@playwright/test`, `makeOrg`, `factories.ts`, `server/seed-demo.ts`, `AppError`, `mcp/format.ts`, `actions/projects.ts`, `services/day-plans.ts`, `dotenv`, `queries/work-items.ts`, `services/api-tokens.ts`, `requireActor`, `run-due-checks.ts`, `services/blockers.ts`, `actions/holidays.ts`, `services/leave.ts`, `scripts/migrate-on-build.ts`, `queries/notifications.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1044776119402985 - nodes in this community are weakly interconnected._
- **Should `Work items: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._