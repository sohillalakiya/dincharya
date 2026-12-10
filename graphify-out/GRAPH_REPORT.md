# Graph Report - dinacharya  (2026-12-10)

## Corpus Check
- 399 files · ~249,917 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2429 nodes · 8801 edges · 108 communities (99 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 208 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `19645d50`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- PasswordInput
- services/work-items.ts
- work-item-detail.tsx
- members.tsx
- Work items: functionality
- makeOrg
- time.ts
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- work-items-list.tsx
- server/seed-demo.ts
- services/workspaces.ts
- Configuration and deploy
- Project board: functionality
- queries/work-items.ts
- services/leave.ts
- today.ts
- work-items/page.tsx
- useAction
- schema/index.ts
- Tasks
- services/tags.ts
- Decisions and sources
- AppError
- app-header.tsx
- services/day-plans.ts
- today-sections.tsx
- run-due-checks.ts
- daily-plan-and-eod/screens.md
- Design System: Dinacharya
- lucide-react
- Sprint 9: Scheduler and bell
- tick.yml
- createDb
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
- Sprint 2: Login and Super Admin
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- AGENTS.md
- day-leaf.tsx
- Sprint 6: EOD, day lock and blockers
- Sprint 8: Leave and holidays
- db/index.ts
- services/holidays.ts
- Workspaces and projects: screens
- Sprint 7: Project board and 30-day summary
- users-tab.tsx
- Data model
- work-item-delete.test.ts
- actions/projects.ts
- Operations (pilot)
- tick-loop.ts
- Sprint 3: Workspace settings and memberships
- Architecture overview
- Daily plan and EOD: functionality
- overview.md
- Notifications: functionality
- Users and auth: functionality
- session.ts
- board-dateline.tsx
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- eslint.config.mjs
- day.ts
- services/api-tokens.ts
- Product
- work-item-status.test.ts
- select.tsx
- run-due-checks.test.ts
- Error handling
- app/layout.tsx
- member-row.tsx
- field.tsx
- services/eod.ts
- next
- Getting started
- format.ts
- better-auth
- CLAUDE.md
- Implementation sprints
- Blockers: functionality
- Work items: screens
- runDueChecks
- tick/route.ts
- Today (`/today`)
- Dinacharya: docs
- useNotifications
- tabs.tsx
- vercel.json
- How it works
- slug.ts
- Authentication and permissions
- Dinacharya: open issues and bugs
- Surface brief: Login (`/login`) and Change password (`/change-password`)

## God Nodes (most connected - your core abstractions)
1. `AppError` - 122 edges
2. `drizzle-orm` - 91 edges
3. `Button()` - 83 edges
4. `assertCan()` - 79 edges
5. `db` - 78 edges
6. `useAction()` - 78 edges
7. `ok()` - 75 edges
8. `vitest` - 73 edges
9. `makeOrg()` - 70 edges
10. `makeUser()` - 65 edges

## Surprising Connections (you probably didn't know these)
- `Task 6.3: Yesterday section` --references--> `TodayView`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/queries/today.ts
- `Soft delete and soft remove` --references--> `createAndPlanWorkItem()`  [INFERRED]
  docs/architecture/data-model.md → src/server/services/day-plans.ts
- `Operations and housekeeping` --references--> `createAndPlanWorkItem()`  [INFERRED]
  ISSUES.md → src/server/services/day-plans.ts
- `Task 4.6: Edit and delete` --references--> `updateWorkItem()`  [INFERRED]
  docs/sprints/sprint-04-work-items-and-tags.md → src/server/services/work-items.ts
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts

## Import Cycles
- None detected.

## Communities (108 total, 9 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "PasswordInput"
Cohesion: 0.18
Nodes (14): ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, LoginPage(), PasswordInput(), InputGroup(), InputGroupAddon() (+6 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.08
Nodes (56): Task 4.5: Status, assignee, cancel and un-cancel, WorkItemActions(), workItemLink(), CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput (+48 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.10
Nodes (55): sonner, CopyBlock(), LIFETIMES, NewTokenDialog(), handleCreate(), TokenSetup(), OneTimePassword(), ResetPasswordDialog() (+47 more)

### Community 4 - "members.tsx"
Cohesion: 0.12
Nodes (49): AdminPage(), instant, AppError(), MyLeaveList(), ApiTokens(), HolidayRowView(), HolidaysTable(), MembersTable() (+41 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (17): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+9 more)

### Community 6 - "makeOrg"
Cohesion: 0.17
Nodes (43): addEntry(), createAndPlanWorkItem(), actorFor(), makeMember(), makeOrg(), makeProject(), makeUser(), makeWorkspace() (+35 more)

### Community 7 - "time.ts"
Cohesion: 0.20
Nodes (22): Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), getBoardDay(), buildDateRange(), submitPlan() (+14 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (35): adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm, leaveSubjectOutside (+27 more)

### Community 11 - "work-items-list.tsx"
Cohesion: 0.09
Nodes (39): InkTag(), humanize(), NotSubmittedBadge(), OverEstimateBadge(), PRIORITY_OPTIONS, PRIORITY_TONE, PriorityBadge(), STATUS_LABELS (+31 more)

### Community 12 - "server/seed-demo.ts"
Cohesion: 0.18
Nodes (22): Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+14 more)

### Community 13 - "services/workspaces.ts"
Cohesion: 0.10
Nodes (21): Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password, Task 2.5: App shell, Task 2.6: Workspaces, Task 2.8: Demo seed, first version, Tasks, handleSubmit() (+13 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "queries/work-items.ts"
Cohesion: 0.12
Nodes (24): Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), instant, WorkItemDetailPage(), can(), workItemPriorityEnum, workItemTypeEnum, getProjectByKey() (+16 more)

### Community 17 - "services/leave.ts"
Cohesion: 0.19
Nodes (10): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+2 more)

### Community 18 - "today.ts"
Cohesion: 0.14
Nodes (27): Task 7.2: Board day query, Db, effectiveEntryStatus(), effectiveEodNote(), holidays, Db, getSuggestions(), listMyOpenItems() (+19 more)

### Community 19 - "work-items/page.tsx"
Cohesion: 0.06
Nodes (48): instant, LeavePage(), Loading(), instant, ProfilePage(), BoardLoading(), ProjectLoading(), instant (+40 more)

### Community 20 - "useAction"
Cohesion: 0.09
Nodes (49): TokenRow(), AddHolidayForm(), handleSubmit(), BlockerRowView(), EodForm(), handleSubmit(), rowFor(), showFieldErrors() (+41 more)

### Community 21 - "schema/index.ts"
Cohesion: 0.09
Nodes (27): drizzle-orm, main(), AppLayout(), instant, changePasswordSchema, auth, account, session (+19 more)

### Community 22 - "Tasks"
Cohesion: 0.08
Nodes (22): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+14 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.07
Nodes (44): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+36 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "AppError"
Cohesion: 0.20
Nodes (19): Task 5.2: Plan entries, Likely bugs, loadProjectForSearch(), assertProjectManage(), AppError, assertDayOpen(), loadDayPlanForActor(), loadEntryForActor() (+11 more)

### Community 26 - "app-header.tsx"
Cohesion: 0.10
Nodes (24): AppHeader(), HeaderUser, initials(), useVisitCounter(), SaveProgress(), useNavigationProgress(), onClick(), DropdownMenu() (+16 more)

### Community 27 - "services/day-plans.ts"
Cohesion: 0.06
Nodes (48): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today` (+40 more)

### Community 28 - "today-sections.tsx"
Cohesion: 0.16
Nodes (18): DigestSections(), memberLink(), ItemRef(), Section(), DayClosed(), STATUS_LABELS, ProjectStatus(), TodaySections() (+10 more)

### Community 29 - "run-due-checks.ts"
Cohesion: 0.10
Nodes (36): loadHolidaySet(), DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, itemRef(), PlanMissingPayload (+28 more)

### Community 30 - "daily-plan-and-eod/screens.md"
Cohesion: 0.10
Nodes (17): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins) (+9 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.04
Nodes (45): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+37 more)

### Community 32 - "lucide-react"
Cohesion: 0.08
Nodes (34): @base-ui/react, class-variance-authority, cn, lucide-react, formatTime(), ICONS, NotificationBell(), handleMarkAllRead() (+26 more)

### Community 33 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "createDb"
Cohesion: 0.09
Nodes (26): instant, ProjectLayout(), ProjectNav(), NotificationType, createDb(), dayPlans, leaves, projectMembers (+18 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.09
Nodes (27): devDependencies, drizzle-kit@0.31.11, @playwright/test@1.65.2, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15, @types/node@^20, @types/pg@8.23.1 (+19 more)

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
Nodes (18): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+10 more)

### Community 42 - "@playwright/test"
Cohesion: 0.07
Nodes (36): @playwright/test, planEntries, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL (+28 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "services/users.ts"
Cohesion: 0.10
Nodes (38): Notes, Super Admins (user's call, 2026-12-08), Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, UpdateMyNameInput, updateMyNameSchema, userNameSchema, addExistingUserSchema (+30 more)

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
Cohesion: 0.07
Nodes (64): react, CreateWorkspaceForm(), DEFAULTS, TIMEZONE_OPTIONS, WorkspaceAdminsForm(), handleSubmit(), AddLeaveForm(), handleSubmit() (+56 more)

### Community 50 - "Dinacharya"
Cohesion: 0.13
Nodes (15): Commands, Contents, Contributing, Deployment, Dinacharya, Documentation, Features, For every member (+7 more)

### Community 52 - "day-leaf.tsx"
Cohesion: 0.12
Nodes (27): Decisions needed, instant, TodayPage(), ENTRY_STATUSES, dayHref(), DayLeaf(), eodLine(), LEAVE_TEXT (+19 more)

### Community 53 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 54 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow (+3 more)

### Community 55 - "db/index.ts"
Cohesion: 0.22
Nodes (9): vitest, db, apiTokens, APP_AND_AUTH_TABLES, resetDb(), Db, makeHoliday(), MemberValues (+1 more)

### Community 56 - "services/holidays.ts"
Cohesion: 0.23
Nodes (10): AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHoliday(), Db (+2 more)

### Community 57 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "users-tab.tsx"
Cohesion: 0.09
Nodes (41): SuperAdminForm(), handleSubmit(), SuperAdminLine(), handleResetPassword(), SuperAdminRow, SuperAdminsRoster(), AdminRow(), handleResetPassword() (+33 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "work-item-delete.test.ts"
Cohesion: 0.16
Nodes (16): Testing, Task 4.2: Create with numbering, and notifications, tags, workItems, workItemTags, makeBlocker(), makeDayPlan(), makeEntry() (+8 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.11
Nodes (28): Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput (+20 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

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

### Community 71 - "session.ts"
Cohesion: 0.07
Nodes (50): Authentication, Shared names, Task 2.2: Actor, session and actions, zod, instant, WorkspaceLayout(), HolidaysPage(), instant (+42 more)

### Community 72 - "board-dateline.tsx"
Cohesion: 0.16
Nodes (18): date-fns, @date-fns/tz, AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline(), DueRow(), nextDue() (+10 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.15
Nodes (9): pg@8.23.1, dotenv@18.0.10, dotenv, pg, main(), main(), parseAt(), root (+1 more)

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 77 - "day.ts"
Cohesion: 0.07
Nodes (44): Task 8.1: Leave service, BoardPage(), instant, toArray(), anyOf(), BoardSummary(), attentionFirst(), isMemberOn() (+36 more)

### Community 78 - "services/api-tokens.ts"
Cohesion: 0.16
Nodes (19): createApiTokenActionSchema, CreateApiTokenInput, createApiTokenSchema, revokeApiTokenActionSchema, revokeApiTokenSchema, Db, resolveTokenActor(), displayPrefix() (+11 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "work-item-status.test.ts"
Cohesion: 0.15
Nodes (13): Task 9.1: Bell, GET(), markAllReadSchema, MarkReadInput, markReadSchema, notifications, Db, listNotifications() (+5 more)

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "run-due-checks.test.ts"
Cohesion: 0.11
Nodes (9): checkRuns, testDb, makeLeave(), JOINED, THU_0115, THU_0315, WED_1115, WED_1915 (+1 more)

### Community 83 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 84 - "app/layout.tsx"
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "member-row.tsx"
Cohesion: 0.26
Nodes (14): capitalize(), EntryItem(), MemberRow(), EOD_STATES, memberAnchor(), needsAttention(), PLAN_STATES, State (+6 more)

### Community 86 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 87 - "services/eod.ts"
Cohesion: 0.19
Nodes (12): estimateDays, isOverEstimate(), EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, workItemNotes (+4 more)

### Community 88 - "next"
Cohesion: 0.14
Nodes (10): nextConfig, next, TABS, instant, BlockerList(), BoardBlockerList(), toBlockerRow(), WEEK_HEADS (+2 more)

### Community 89 - "Getting started"
Cohesion: 0.20
Nodes (10): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+2 more)

### Community 90 - "format.ts"
Cohesion: 0.44
Nodes (7): LeafNow(), formatClock(), formatDate(), formatDateTime(), formatTime(), inZone(), INSTANT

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

### Community 96 - "runDueChecks"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Build verification (future work), Test levels, Testing, logError(), logInfo(), serializeError(), runDueChecks()

### Community 97 - "tick/route.ts"
Cohesion: 0.60
Nodes (3): POST(), isValidCronAuth(), sha256()

### Community 99 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 100 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

### Community 103 - "How it works"
Cohesion: 0.40
Nodes (5): A typical day, Alerts, How it works, Tags, What leads see

### Community 104 - "slug.ts"
Cohesion: 0.60
Nodes (3): handleNameChange(), isValidSlug(), slugify()

### Community 105 - "Authentication and permissions"
Cohesion: 0.50
Nodes (4): Authentication and permissions, Authorization, Permission matrix, Roles

### Community 106 - "Dinacharya: open issues and bugs"
Cohesion: 0.50
Nodes (3): Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `useAction` to `lucide-react`, `services/work-items.ts`, `work-item-detail.tsx`, `members.tsx`, `work-items-list.tsx`, `Product`, `Button`, `Dinacharya`, `Decisions and sources`, `app-header.tsx`, `users-tab.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07562136435748282 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `schema/index.ts` to `services/work-items.ts`, `makeOrg`, `server/seed-demo.ts`, `services/workspaces.ts`, `queries/work-items.ts`, `today.ts`, `work-items/page.tsx`, `services/tags.ts`, `AppError`, `services/day-plans.ts`, `run-due-checks.ts`, `createDb`, `package.json`, `dependencies`, `@playwright/test`, `services/users.ts`, `db/index.ts`, `services/holidays.ts`, `work-item-delete.test.ts`, `actions/projects.ts`, `session.ts`, `dotenv`, `day.ts`, `services/api-tokens.ts`, `work-item-status.test.ts`, `run-due-checks.test.ts`, `services/eod.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09663536776212832 - nodes in this community are weakly interconnected._
- **Why does `runDueChecks()` connect `runDueChecks` to `Sprint 9: Scheduler and bell`, `tick/route.ts`, `Notifications: functionality`, `session.ts`, `time.ts`, `Leave and holidays: functionality`, `Scheduler: `runDueChecks(now)` and the tick`, `server/seed-demo.ts`, `Configuration and deploy`, `run-due-checks.ts`, `run-due-checks.test.ts`, `Sprint 8: Leave and holidays`, `Getting started`, `Implementation sprints`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Should `members.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12203687445127305 - nodes in this community are weakly interconnected._