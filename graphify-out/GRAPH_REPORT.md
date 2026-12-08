# Graph Report - dinacharya  (2026-12-08)

## Corpus Check
- 381 files · ~232,618 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2341 nodes · 8160 edges · 116 communities (105 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 197 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cda9d800`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- react
- assertCan
- work-item-detail.tsx
- db/index.ts
- Work items: functionality
- makeOrg
- time.ts
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- AppError
- server/seed-demo.ts
- actions/workspaces.ts
- Configuration and deploy
- Project board: functionality
- queries/work-items.ts
- services/leave.ts
- today.ts
- day.ts
- useAction
- p/[key]/page.tsx
- Tasks
- services/tags.ts
- Decisions and sources
- schema/index.ts
- pending.ts
- services/day-plans.ts
- board/page.tsx
- run-due-checks.ts
- project-board/screens.md
- Design System: Dinacharya
- work-item-detail.tsx
- day-leaf.tsx
- tick.yml
- queries/projects.ts
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- @playwright/test
- scripts
- services/users.ts
- project-board/screens.md
- Tasks
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- AGENTS.md
- notifications.test.ts
- Work items: screens
- Sprint 8: Leave and holidays
- work-items/functionality.md
- action.ts
- CreateUserForm
- Sprint 7: Project board and 30-day summary
- users-tab.tsx
- Data model
- members.tsx
- actions/projects.ts
- Operations (pilot)
- tick-loop.ts
- Sprint 3: Workspace settings and memberships
- Architecture overview
- run-due-checks.test.ts
- overview.md
- Notifications: functionality
- Users and auth: functionality
- session.ts
- server/seed.ts
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- runDueChecks
- day.ts
- PageContainer
- Product
- services/holidays.ts
- select.tsx
- Sprint 5: Daily plan
- Error handling
- app/layout.tsx
- Tasks
- bell.tsx
- actions/eod.ts
- Sprint 9: Scheduler and bell
- summary-table.tsx
- actions/blockers.ts
- Getting started
- Sprint 4: Work items and tags
- Implementation sprints
- member-row.tsx
- eslint.config.mjs
- Test levels
- Blockers: functionality
- Today (`/today`)
- Dinacharya: docs
- Authentication and permissions
- Sprint 6: EOD, day lock and blockers
- vercel.json
- Tasks
- scripts/seed-demo.ts
- logError
- Tasks
- Dinacharya: open issues and bugs
- actions/notifications.ts
- work-item-notes.test.ts
- Blockers: screens
- Tasks
- work-item-visibility.test.ts
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- tick.ts
- Notifications: screens

## God Nodes (most connected - your core abstractions)
1. `AppError` - 117 edges
2. `drizzle-orm` - 85 edges
3. `assertCan()` - 79 edges
4. `Button()` - 77 edges
5. `db` - 74 edges
6. `useAction()` - 73 edges
7. `ok()` - 71 edges
8. `vitest` - 70 edges
9. `makeOrg()` - 67 edges
10. `makeUser()` - 63 edges

## Surprising Connections (you probably didn't know these)
- `Task 6.3: Yesterday section` --references--> `TodayView`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/queries/today.ts
- `Operations and housekeeping` --references--> `createAndPlanWorkItem()`  [INFERRED]
  ISSUES.md → src/server/services/day-plans.ts
- `Your open items (user's call, 2026-12-08)` --references--> `listMyOpenItems()`  [INFERRED]
  docs/features/daily-plan-and-eod/functionality.md → src/server/queries/plannable.ts
- `Private until submitted (user's call, 2026-12-07)` --references--> `visibleWorkItem()`  [INFERRED]
  docs/features/work-items/functionality.md → src/server/work-item-visibility.ts
- `Who sees which items (user's call, 2026-12-08)` --references--> `visibleWorkItem()`  [INFERRED]
  docs/features/work-items/functionality.md → src/server/work-item-visibility.ts

## Import Cycles
- None detected.

## Communities (116 total, 11 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "react"
Cohesion: 0.19
Nodes (14): cn, react, ChangePasswordForm(), handleSubmit(), PasswordInput(), InputGroup(), InputGroupAddon(), inputGroupAddonVariants (+6 more)

### Community 2 - "assertCan"
Cohesion: 0.09
Nodes (46): Task 4.5: Status, assignee, cancel and un-cancel, workItemLink(), CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema (+38 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.09
Nodes (61): ResetPasswordDialog(), RaiseBlockerDialog(), handleSubmit(), FormError(), TagInput(), addName(), isSelected(), TagLike (+53 more)

### Community 4 - "db/index.ts"
Cohesion: 0.13
Nodes (19): Testing, better-auth, vitest, GET, POST, auth, db, account (+11 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.06
Nodes (33): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+25 more)

### Community 6 - "makeOrg"
Cohesion: 0.15
Nodes (44): Task 4.2: Create with numbering, and notifications, actorFor(), makeDayPlan(), makeEntry(), makeMember(), makeOrg(), makeProject(), makeUser() (+36 more)

### Community 7 - "time.ts"
Cohesion: 0.24
Nodes (19): Shared names, Task 5.1: Today view, Task 8.2: Holidays service, Task 9.3: `runDueChecks`, getHolidaySet(), runWorkspace(), dueAt(), dueTimeFor() (+11 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (37): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+29 more)

### Community 11 - "AppError"
Cohesion: 0.16
Nodes (18): Db, AppError, loadEntryForActor(), removeEntry(), setEntryDone(), setTodayNote(), Db, fieldError() (+10 more)

### Community 12 - "server/seed-demo.ts"
Cohesion: 0.15
Nodes (25): Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+17 more)

### Community 13 - "actions/workspaces.ts"
Cohesion: 0.14
Nodes (15): Task 2.6: Workspaces, handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields (+7 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "queries/work-items.ts"
Cohesion: 0.09
Nodes (27): Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), instant, WorkItemDetailPage(), instant, parseFilters(), toArray(), WorkItemsTally() (+19 more)

### Community 17 - "services/leave.ts"
Cohesion: 0.20
Nodes (13): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+5 more)

### Community 18 - "today.ts"
Cohesion: 0.11
Nodes (30): Task 6.1: Submit and edit EOD, estimateDays, isOverEstimate(), Db, getSuggestions(), listMyOpenItems(), loadProjectForSearch(), loadTagsByItem() (+22 more)

### Community 19 - "day.ts"
Cohesion: 0.10
Nodes (32): Task 7.2: Board day query, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), isMemberOn() (+24 more)

### Community 20 - "useAction"
Cohesion: 0.08
Nodes (52): AddHolidayForm(), handleSubmit(), EodForm(), handleSubmit(), rowFor(), EodStatus, initialRow(), initialStatus() (+44 more)

### Community 21 - "p/[key]/page.tsx"
Cohesion: 0.20
Nodes (11): instant, ProjectPage(), BoardHeader(), BoardTabs(), TABS, PageHeader(), Card(), CardContent() (+3 more)

### Community 22 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.12
Nodes (29): Task 4.8: Tags, isValidTagName(), normalizeTagName(), TagColor, Db, distinctTagNames(), findOrCreateTag(), isUniqueViolation() (+21 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "schema/index.ts"
Cohesion: 0.09
Nodes (36): drizzle-orm, AppLayout(), instant, user, dayPlans, planEntries, planEntryStatusEnum, holidays (+28 more)

### Community 26 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 27 - "services/day-plans.ts"
Cohesion: 0.06
Nodes (54): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, addEntryActionSchema, AddEntryInput (+46 more)

### Community 28 - "board/page.tsx"
Cohesion: 0.14
Nodes (31): AppError(), BoardPage(), instant, toArray(), WorkItemsPage(), NotFound(), attentionFirst(), OpenBlockersPanel() (+23 more)

### Community 29 - "run-due-checks.ts"
Cohesion: 0.08
Nodes (40): DigestSections(), memberLink(), ItemRef(), Section(), boardLink(), DigestMember, DigestOpenBlocker, DigestOverEstimateItem (+32 more)

### Community 30 - "project-board/screens.md"
Cohesion: 0.09
Nodes (19): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins), `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login` (+11 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (42): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+34 more)

### Community 32 - "work-item-detail.tsx"
Cohesion: 0.10
Nodes (43): BlockerList(), BlockerRowView(), ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel() (+35 more)

### Community 33 - "day-leaf.tsx"
Cohesion: 0.08
Nodes (50): date-fns, @date-fns/tz, instant, TodayPage(), AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline() (+42 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "queries/projects.ts"
Cohesion: 0.21
Nodes (13): instant, ProjectLayout(), instant, ProjectMembersPage(), ProjectNav(), assertProjectManage(), Db, getProjectByKey() (+5 more)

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
Nodes (18): dependencies, @base-ui/react@^1.9.0, better-auth@1.6.35, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+10 more)

### Community 42 - "@playwright/test"
Cohesion: 0.07
Nodes (36): @playwright/test, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD (+28 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "services/users.ts"
Cohesion: 0.08
Nodes (41): Notes, Super Admins (user's call, 2026-12-08), Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, Likely bugs, main(), addExistingUserSchema, createUserSchema (+33 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "Tasks"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+4 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Button"
Cohesion: 0.08
Nodes (54): CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, WorkspaceAdminsForm(), handleSubmit(), AddLeaveForm(), handleSubmit() (+46 more)

### Community 50 - "Dinacharya"
Cohesion: 0.10
Nodes (20): A typical day, Alerts, Commands, Contents, Contributing, Deployment, Dinacharya, Documentation (+12 more)

### Community 52 - "notifications.test.ts"
Cohesion: 0.24
Nodes (9): Task 9.1: Bell, GET(), notifications, Db, listNotifications(), Db, markAllRead(), markRead() (+1 more)

### Community 53 - "Work items: screens"
Cohesion: 0.33
Nodes (6): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 54 - "Sprint 8: Leave and holidays"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Test plan

### Community 56 - "action.ts"
Cohesion: 0.23
Nodes (13): Task 2.2: Actor, session and actions, zod, ChangePasswordPage(), instant, defineAction(), changePasswordSchema, ActionResult, ErrorCode (+5 more)

### Community 57 - "CreateUserForm"
Cohesion: 0.50
Nodes (4): CreateUserForm(), handleSubmit(), OneTimePassword(), createUserAction

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Test plan

### Community 59 - "users-tab.tsx"
Cohesion: 0.08
Nodes (42): @base-ui/react, lucide-react, sonner, SuperAdminForm(), handleSubmit(), SuperAdminLine(), handleResetPassword(), SuperAdminRow (+34 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "members.tsx"
Cohesion: 0.14
Nodes (40): AdminPage(), instant, SuperAdminsRoster(), WorkspaceAdminsRoster(), HolidayRowView(), HolidaysTable(), MemberRow(), MembersTable() (+32 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.14
Nodes (23): Task 3.2: Projects, AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField, ProjectIdInput (+15 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 65 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.22
Nodes (9): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks (+1 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "run-due-checks.test.ts"
Cohesion: 0.17
Nodes (8): removeProjectMember(), makeBlocker(), JOINED, THU_0115, THU_0315, WED_1115, WED_1915, WED_2315

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+5 more)

### Community 71 - "session.ts"
Cohesion: 0.09
Nodes (32): nextConfig, next, MyLeaveList(), instant, LeavePage(), instant, WorkspaceLayout(), HolidaysPage() (+24 more)

### Community 72 - "server/seed.ts"
Cohesion: 0.28
Nodes (5): main(), Db, SeedInput, SeedResult, globalSetup()

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.16
Nodes (8): pg@8.23.1, dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, pg, root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "runDueChecks"
Cohesion: 0.18
Nodes (10): Task 1.2: Environment and logging, POST(), register(), isValidCronAuth(), sha256(), Env, env, envSchema (+2 more)

### Community 77 - "day.ts"
Cohesion: 0.12
Nodes (15): addDays(), buildDateRange(), Db, GetBoardSummaryInput, SummaryDateInfo, summaryDates(), SummaryEntryInput, SummaryInput (+7 more)

### Community 78 - "PageContainer"
Cohesion: 0.31
Nodes (11): Loading(), BoardLoading(), ProjectLoading(), WorkItemsLoading(), Loading(), SectionSkeleton(), SettingsLoading(), PageContainer() (+3 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "services/holidays.ts"
Cohesion: 0.28
Nodes (6): AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

### Community 83 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 84 - "app/layout.tsx"
Cohesion: 0.15
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "Tasks"
Cohesion: 0.29
Nodes (7): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 86 - "bell.tsx"
Cohesion: 0.06
Nodes (30): class-variance-authority@^0.7.1, class-variance-authority, fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead() (+22 more)

### Community 87 - "actions/eod.ts"
Cohesion: 0.33
Nodes (5): EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema

### Community 88 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 89 - "summary-table.tsx"
Cohesion: 0.26
Nodes (8): anyOf(), BoardSummary(), COLUMNS, compare(), SortKey, SummaryTable(), useSidewaysOverflow(), SummaryRow

### Community 90 - "actions/blockers.ts"
Cohesion: 0.28
Nodes (7): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema

### Community 91 - "Getting started"
Cohesion: 0.20
Nodes (10): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+2 more)

### Community 92 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "member-row.tsx"
Cohesion: 0.19
Nodes (18): BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), ENTRY_STATUSES, EOD_STATES, memberAnchor() (+10 more)

### Community 95 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 96 - "Test levels"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 97 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 99 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 100 - "Authentication and permissions"
Cohesion: 0.40
Nodes (5): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles

### Community 101 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Test plan

### Community 103 - "Tasks"
Cohesion: 0.33
Nodes (6): Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation, Task 7.5: Summary tab UI, Task 7.6: Demo seed and end-to-end flow, Tasks

### Community 104 - "scripts/seed-demo.ts"
Cohesion: 0.53
Nodes (3): main(), assertLocalDatabase(), LOCAL_HOSTNAMES

### Community 105 - "logError"
Cohesion: 0.53
Nodes (3): logError(), logInfo(), serializeError()

### Community 106 - "Tasks"
Cohesion: 0.40
Nodes (5): Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers, Task 6.5: Demo seed and end-to-end flow, Tasks

### Community 107 - "Dinacharya: open issues and bugs"
Cohesion: 0.40
Nodes (4): Decisions needed, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping

### Community 108 - "actions/notifications.ts"
Cohesion: 0.60
Nodes (3): markAllReadSchema, MarkReadInput, markReadSchema

### Community 110 - "Blockers: screens"
Cohesion: 0.50
Nodes (4): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries)

### Community 111 - "Tasks"
Cohesion: 0.50
Nodes (4): Task 8.1: Leave service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks

### Community 112 - "work-item-visibility.test.ts"
Cohesion: 0.50
Nodes (3): FIELDS, items(), NOW

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `useAction` to `work-item-detail.tsx`, `work-item-detail.tsx`, `Product`, `Button`, `Dinacharya`, `bell.tsx`, `Decisions and sources`, `CreateUserForm`, `pending.ts`, `users-tab.tsx`, `members.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `assertCan` be split into smaller, more focused modules?**
  _Cohesion score 0.09084556254367575 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `schema/index.ts` to `assertCan`, `db/index.ts`, `makeOrg`, `AppError`, `server/seed-demo.ts`, `actions/workspaces.ts`, `queries/work-items.ts`, `services/leave.ts`, `today.ts`, `day.ts`, `services/tags.ts`, `services/day-plans.ts`, `board/page.tsx`, `run-due-checks.ts`, `queries/projects.ts`, `package.json`, `dependencies`, `@playwright/test`, `services/users.ts`, `notifications.test.ts`, `action.ts`, `actions/projects.ts`, `run-due-checks.test.ts`, `session.ts`, `server/seed.ts`, `dotenv`, `day.ts`, `work-item-notes.test.ts`, `work-item-visibility.test.ts`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0918918918918919 - nodes in this community are weakly interconnected._
- **Why does `next` connect `session.ts` to `react`, `work-item-detail.tsx`, `db/index.ts`, `queries/work-items.ts`, `useAction`, `p/[key]/page.tsx`, `pending.ts`, `board/page.tsx`, `run-due-checks.ts`, `work-item-detail.tsx`, `day-leaf.tsx`, `queries/projects.ts`, `package.json`, `dependencies`, `Button`, `action.ts`, `users-tab.tsx`, `members.tsx`, `app/layout.tsx`, `bell.tsx`, `summary-table.tsx`, `member-row.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12825166364186327 - nodes in this community are weakly interconnected._