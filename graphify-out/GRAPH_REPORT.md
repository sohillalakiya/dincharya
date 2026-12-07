# Graph Report - dinacharya  (2026-12-07)

## Corpus Check
- 371 files · ~220,137 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2268 nodes · 7805 edges · 99 communities (92 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 188 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7344bf3a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- react
- schema/index.ts
- work-items-list.tsx
- Daily plan and EOD: functionality
- Work items: functionality
- makeOrg
- work-item-detail.tsx
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- db.ts
- work-item-detail.tsx
- services/workspaces.ts
- Configuration and deploy
- Project board: functionality
- queries/work-items.ts
- services/leave.ts
- day.ts
- today.ts
- ok
- run-due-checks.ts
- Tasks
- services/tags.ts
- Decisions and sources
- db/index.ts
- users-tab.tsx
- actions/day-plans.ts
- Authentication and permissions
- blockers.test.ts
- work-items/functionality.md
- Design System: Dinacharya
- addEntry
- utils.ts
- tick.yml
- run-due-checks.test.ts
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- fixtures.ts
- scripts
- AppError
- project-board/screens.md
- Sprint 2: Login and Super Admin
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- AGENTS.md
- button.tsx
- Work items: screens
- Sprint 8: Leave and holidays
- day-lock.ts
- result.ts
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- eslint.config.mjs
- Data model
- members.tsx
- actions/projects.ts
- Operations (pilot)
- tick-loop.ts
- pending.ts
- Architecture overview
- plannable.ts
- overview.md
- Notifications: functionality
- Users and auth: functionality
- AppError
- CLAUDE.md
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- Tasks
- day.ts
- eod-form.tsx
- Product
- services/holidays.ts
- select.tsx
- Dinacharya: docs
- Error handling
- app/layout.tsx
- bell.tsx
- Leave and holidays: screens
- createAndPlanWorkItem
- better-auth
- session.ts
- member-row.tsx
- Blockers: functionality
- Today (`/today`)
- reorderEntries
- can
- Workspaces and projects: screens
- vercel.json
- Sprint 3: Workspace settings and memberships
- Surface brief: Login (`/login`) and Change password (`/change-password`)

## God Nodes (most connected - your core abstractions)
1. `AppError` - 115 edges
2. `drizzle-orm` - 84 edges
3. `assertCan()` - 76 edges
4. `Button()` - 74 edges
5. `db` - 72 edges
6. `useAction()` - 70 edges
7. `ok()` - 69 edges
8. `vitest` - 66 edges
9. `makeOrg()` - 62 edges
10. `makeUser()` - 58 edges

## Surprising Connections (you probably didn't know these)
- `Task 4.6: Edit and delete` --references--> `updateWorkItem()`  [INFERRED]
  docs/sprints/sprint-04-work-items-and-tags.md → src/server/services/work-items.ts
- `System shape` --references--> `can()`  [INFERRED]
  docs/architecture/overview.md → src/server/authz.ts
- `Roles and permissions` --references--> `can()`  [INFERRED]
  README.md → src/server/authz.ts
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 6.4: Blockers` --references--> `leadRecipients()`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/notify.ts

## Import Cycles
- None detected.

## Communities (99 total, 7 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "react"
Cohesion: 0.17
Nodes (16): react, ChangePasswordForm(), handleSubmit(), LoginPage(), PasswordInput(), InputGroup(), InputGroupAddon(), inputGroupAddonVariants (+8 more)

### Community 2 - "schema/index.ts"
Cohesion: 0.09
Nodes (35): drizzle-orm, instant, user, dayPlans, planEntries, planEntryStatusEnum, holidays, leavePartEnum (+27 more)

### Community 3 - "work-items-list.tsx"
Cohesion: 0.20
Nodes (27): OneTimePassword(), ResetPasswordDialog(), RaiseBlockerDialog(), TagInput(), NewItemDialog(), handleSubmit(), resetForm(), Button() (+19 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.13
Nodes (15): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+7 more)

### Community 6 - "makeOrg"
Cohesion: 0.19
Nodes (35): actorFor(), makeHoliday(), makeMember(), makeOrg(), makeProject(), makeUser(), makeWorkspace(), setup() (+27 more)

### Community 7 - "work-item-detail.tsx"
Cohesion: 0.08
Nodes (50): BlockerList(), BlockerRowView(), ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel() (+42 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (36): Action, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm (+28 more)

### Community 11 - "db.ts"
Cohesion: 0.15
Nodes (16): Testing, Task 4.2: Create with numbering, and notifications, workItemNotes, APP_AND_AUTH_TABLES, resetDb(), makeBlocker(), makeDayPlan(), makeEntry() (+8 more)

### Community 12 - "work-item-detail.tsx"
Cohesion: 0.10
Nodes (35): lucide-react, InkTag(), TagLike, NotSubmittedBadge(), OverEstimateBadge(), PRIORITY_LABELS, PRIORITY_OPTIONS, PRIORITY_TONE (+27 more)

### Community 13 - "services/workspaces.ts"
Cohesion: 0.21
Nodes (8): handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, nameField, scheduleFields, timeSchema, UpdateWorkspaceInput

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "queries/work-items.ts"
Cohesion: 0.14
Nodes (18): instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemsTally(), WorkItemsTitle(), assertProjectView(), Db (+10 more)

### Community 17 - "services/leave.ts"
Cohesion: 0.07
Nodes (42): instant, LeavePage(), Loading(), BoardLoading(), instant, ProjectLayout(), ProjectLoading(), instant (+34 more)

### Community 18 - "day.ts"
Cohesion: 0.10
Nodes (20): estimateDays, isOverEstimate(), EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, BoardDay (+12 more)

### Community 19 - "today.ts"
Cohesion: 0.16
Nodes (29): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 8.2: Holidays service, Task 9.3: `runDueChecks`, getHolidaySet(), Db, getTodayView() (+21 more)

### Community 20 - "ok"
Cohesion: 0.17
Nodes (26): capitalize(), daysText(), EntriesList(), move(), EntryRow(), saveNote(), ErrorAlert(), ItemCode() (+18 more)

### Community 21 - "run-due-checks.ts"
Cohesion: 0.08
Nodes (35): Test levels, Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder (+27 more)

### Community 22 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.12
Nodes (27): Task 4.8: Tags, isValidTagName(), normalizeTagName(), Db, distinctTagNames(), findOrCreateTag(), isUniqueViolation(), MAX_TAGS_PER_ITEM (+19 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "db/index.ts"
Cohesion: 0.09
Nodes (20): Task 1.2: Environment and logging, vitest, main(), main(), POST(), register(), assertLocalDatabase(), LOCAL_HOSTNAMES (+12 more)

### Community 26 - "users-tab.tsx"
Cohesion: 0.17
Nodes (18): sonner, AdminRow(), handleResetPassword(), WsAdminRow, MemberRow(), NO_SUGGESTIONS, ProjectList(), handleReset() (+10 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.09
Nodes (35): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput (+27 more)

### Community 28 - "Authentication and permissions"
Cohesion: 0.50
Nodes (4): Authentication and permissions, Authorization, Permission matrix, Roles

### Community 29 - "blockers.test.ts"
Cohesion: 0.23
Nodes (7): Task 9.1: Bell, blockers, notifications, Db, markAllRead(), markRead(), setup()

### Community 30 - "work-items/functionality.md"
Cohesion: 0.22
Nodes (4): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (42): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+34 more)

### Community 32 - "addEntry"
Cohesion: 0.27
Nodes (12): Task 5.3: Submit plan and "no work today", markNoWorkAction, submitPlanAction, addEntry(), findDayPlan(), findOrCreateDayPlan(), isUniqueViolation(), loadProjectForActor() (+4 more)

### Community 33 - "utils.ts"
Cohesion: 0.06
Nodes (58): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+50 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "run-due-checks.test.ts"
Cohesion: 0.20
Nodes (6): JOINED, THU_0115, THU_0315, WED_1115, WED_1915, WED_2315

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
Nodes (19): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0 (+11 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.07
Nodes (34): @playwright/test, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD (+26 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "AppError"
Cohesion: 0.10
Nodes (43): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, Likely bugs, handleSubmit(), handleSubmit(), handleSubmit(), addExistingUserAction, addExistingUserSchema (+35 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "Sprint 2: Login and Super Admin"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Test plan

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Button"
Cohesion: 0.12
Nodes (42): CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, WorkspaceAdminsForm(), AddLeaveForm(), handleSubmit(), LeaveRow() (+34 more)

### Community 50 - "Dinacharya"
Cohesion: 0.07
Nodes (30): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, A typical day, Alerts (+22 more)

### Community 52 - "button.tsx"
Cohesion: 0.09
Nodes (13): class-variance-authority@^0.7.1, @base-ui/react, class-variance-authority, cn, Badge(), badgeVariants, Field(), FieldLabel() (+5 more)

### Community 53 - "Work items: screens"
Cohesion: 0.33
Nodes (6): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 54 - "Sprint 8: Leave and holidays"
Cohesion: 0.22
Nodes (9): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks (+1 more)

### Community 55 - "day-lock.ts"
Cohesion: 0.26
Nodes (9): Task 7.2: Board day query, Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), getWorkItemDetail() (+1 more)

### Community 56 - "result.ts"
Cohesion: 0.10
Nodes (28): Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module, Task 2.4: Login and change password, Task 2.5: App shell, Task 2.8: Demo seed, first version, Tasks, zod (+20 more)

### Community 57 - "server/seed-demo.ts"
Cohesion: 0.12
Nodes (31): Task 2.6: Workspaces, Task 3.3: Project members and leads, createWorkspaceSchema, updateWorkspaceSchema, addDaysLocal(), Db, ensurePlainUser(), ensureProject() (+23 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "members.tsx"
Cohesion: 0.06
Nodes (78): AdminPage(), instant, WorkspaceAdminsRoster(), AppError(), MyLeaveList(), HolidayRowView(), HolidaysTable(), MemberRow() (+70 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.10
Nodes (30): Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, handleSubmit(), handleSubmit(), AddProjectMemberInput, addProjectMemberSchema (+22 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 65 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "plannable.ts"
Cohesion: 0.21
Nodes (10): Db, getSuggestions(), loadProjectForSearch(), searchPlannableItems(), todaysPlannedItemIds(), ProjectTag, Db, sharedWorkItem (+2 more)

### Community 68 - "overview.md"
Cohesion: 0.16
Nodes (11): Acceptance criteria, Build verification (future work), Testing, Header bell (every page), Notifications: screens, Features, `/admin`: Workspace admins section (Super Admin only), `/change-password` (+3 more)

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+5 more)

### Community 71 - "AppError"
Cohesion: 0.10
Nodes (44): Task 4.5: Status, assignee, cancel and un-cancel, workItemLink(), CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema (+36 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.12
Nodes (11): pg@8.23.1, dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, pg, main(), main() (+3 more)

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.22
Nodes (9): Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading, Today's entries (during the day), `/today`: the member's home page (+1 more)

### Community 76 - "Tasks"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+5 more)

### Community 77 - "day.ts"
Cohesion: 0.09
Nodes (39): Task 8.1: Leave service, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), BoardPage(), instant, toArray(), anyOf(), BoardSummary() (+31 more)

### Community 78 - "eod-form.tsx"
Cohesion: 0.31
Nodes (9): EodForm(), handleSubmit(), rowFor(), EodStatus, initialRow(), initialStatus(), RowState, STATUS_OPTIONS (+1 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "services/holidays.ts"
Cohesion: 0.19
Nodes (13): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+5 more)

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 83 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 84 - "app/layout.tsx"
Cohesion: 0.18
Nodes (8): archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider(), Toaster(), TooltipProvider()

### Community 85 - "bell.tsx"
Cohesion: 0.06
Nodes (49): GET(), fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem() (+41 more)

### Community 86 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 88 - "createAndPlanWorkItem"
Cohesion: 0.33
Nodes (5): Decisions needed, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping, createAndPlanWorkItem()

### Community 89 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 92 - "session.ts"
Cohesion: 0.07
Nodes (48): Authentication, nextConfig, next, AppLayout(), instant, WorkspaceLayout(), instant, WorkItemDetailPage() (+40 more)

### Community 94 - "member-row.tsx"
Cohesion: 0.18
Nodes (19): BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), ENTRY_STATUSES, EOD_STATES, memberAnchor() (+11 more)

### Community 97 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 99 - "reorderEntries"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.2: Plan entries, Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today` (+5 more)

### Community 100 - "can"
Cohesion: 0.13
Nodes (19): Notes, Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions (+11 more)

### Community 101 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 108 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `Button` to `react`, `pending.ts`, `work-items-list.tsx`, `work-item-detail.tsx`, `work-item-detail.tsx`, `eod-form.tsx`, `Product`, `Dinacharya`, `ok`, `bell.tsx`, `Decisions and sources`, `users-tab.tsx`, `members.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `schema/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09376890502117362 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `schema/index.ts` to `makeOrg`, `db.ts`, `queries/work-items.ts`, `services/leave.ts`, `day.ts`, `today.ts`, `run-due-checks.ts`, `services/tags.ts`, `db/index.ts`, `actions/day-plans.ts`, `blockers.test.ts`, `run-due-checks.test.ts`, `package.json`, `dependencies`, `fixtures.ts`, `AppError`, `day-lock.ts`, `result.ts`, `server/seed-demo.ts`, `actions/projects.ts`, `plannable.ts`, `AppError`, `dotenv`, `day.ts`, `services/holidays.ts`, `bell.tsx`, `session.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `Dinacharya` connect `Dinacharya` to `overview.md`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `Work items: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._