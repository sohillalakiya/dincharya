# Graph Report - dinacharya  (2026-12-10)

## Corpus Check
- 415 files · ~260,756 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2504 nodes · 8983 edges · 100 communities (91 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 239 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `60440fa7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- AppError
- services/work-items.ts
- work-item-detail.tsx
- next
- Work items: functionality
- db/index.ts
- PasswordInput
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- WorkItemFilters
- fixtures.ts
- services/workspaces.ts
- Configuration and deploy
- Project board: functionality
- can
- services/leave.ts
- today.ts
- work-items/page.tsx
- item-picker.tsx
- session.ts
- Tasks
- services/tags.ts
- Decisions and sources
- summary.ts
- users-tab.tsx
- actions/day-plans.ts
- read.ts
- run-due-checks.ts
- daily-plan-and-eod/screens.md
- Design System: Dinacharya
- work-item-detail.tsx
- Sprint 9: Scheduler and bell
- tick.yml
- fixtures.ts
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- @playwright/test
- scripts
- lib/notifications.ts
- project-board/screens.md
- eod-form.tsx
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- users-tab.tsx
- Dinacharya
- AGENTS.md
- validation/work-items.ts
- Sprint 6: EOD, day lock and blockers
- Sprint 8: Leave and holidays
- Sprint 7: Project board and 30-day summary
- ok
- Workspaces and projects: screens
- day-lock.ts
- write.ts
- Data model
- boardLink
- actions/projects.ts
- Operations (pilot)
- tick-loop.ts
- Sprint 3: Workspace settings and memberships
- Architecture overview
- Daily plan and EOD: functionality
- overview.md
- Notifications: functionality
- Users and auth: functionality
- app/page.tsx
- next
- runDueChecks
- dotenv
- `/today`: the member's home page
- pending.ts
- day.ts
- services/api-tokens.ts
- Product
- change-password/form.tsx
- app/layout.tsx
- cn
- better-auth
- Implementation sprints
- Blockers: functionality
- Work items: screens
- refs.ts
- Sprint 2: Login and Super Admin
- Today (`/today`)
- Dinacharya: docs
- bell.tsx
- tabs.tsx
- vercel.json
- scripts/migrate-on-build.ts
- AI assistant access (MCP): functionality
- Users and auth: screens
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- Sprint 5: Daily plan
- Testing

## God Nodes (most connected - your core abstractions)
1. `AppError` - 128 edges
2. `drizzle-orm` - 95 edges
3. `Button()` - 83 edges
4. `db` - 82 edges
5. `assertCan()` - 79 edges
6. `useAction()` - 78 edges
7. `vitest` - 76 edges
8. `ok()` - 75 edges
9. `makeOrg()` - 72 edges
10. `makeUser()` - 67 edges

## Surprising Connections (you probably didn't know these)
- `Capabilities and Constraints` --references--> `useAction()`  [INFERRED]
  PRODUCT.md → src/lib/use-action.ts
- `Roles and permissions` --references--> `can()`  [INFERRED]
  README.md → src/server/authz.ts
- `Running the scheduler locally` --references--> `runDueChecks()`  [INFERRED]
  README.md → src/server/scheduler/run-due-checks.ts
- `Contributing` --references--> `useAction()`  [INFERRED]
  README.md → src/lib/use-action.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/features/notifications/functionality.md → src/server/scheduler/run-due-checks.ts

## Import Cycles
- None detected.

## Communities (100 total, 9 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "AppError"
Cohesion: 0.10
Nodes (37): Super Admins (user's call, 2026-12-08), Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), addExistingUserSchema, createUserSchema, createWsAdminSchema, grantSuperAdminSchema (+29 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.08
Nodes (54): Task 4.5: Status, assignee, cancel and un-cancel, handleSubmit(), workItemLink(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema (+46 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.11
Nodes (49): OneTimePassword(), ResetPasswordDialog(), RaiseBlockerDialog(), TagInput(), addName(), isSelected(), TagLike, NewItemDialog() (+41 more)

### Community 4 - "next"
Cohesion: 0.07
Nodes (78): AdminPage(), instant, SuperAdminsRoster(), WorkspaceAdminsRoster(), AppError(), MyLeaveList(), BoardPage(), instant (+70 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (17): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+9 more)

### Community 6 - "db/index.ts"
Cohesion: 0.05
Nodes (118): Testing, Task 4.2: Create with numbering, and notifications, drizzle-orm, vitest, main(), AppLayout(), instant, auth (+110 more)

### Community 7 - "PasswordInput"
Cohesion: 0.23
Nodes (11): react, LoginPage(), PasswordInput(), InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants (+3 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.18
Nodes (11): Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call), Time helper (+3 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (36): Action, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm (+28 more)

### Community 11 - "WorkItemFilters"
Cohesion: 0.67
Nodes (4): FilterChip(), WorkItemFilters(), setParam(), toggleTag()

### Community 12 - "fixtures.ts"
Cohesion: 0.12
Nodes (33): Task 3.2: Projects, Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, addDaysLocal(), Db, ensurePlainUser() (+25 more)

### Community 13 - "services/workspaces.ts"
Cohesion: 0.09
Nodes (27): Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password, Task 2.5: App shell, Task 2.6: Workspaces, Task 2.8: Demo seed, first version, Tasks, handleNameChange() (+19 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "can"
Cohesion: 0.11
Nodes (26): Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), instant, WorkItemDetailPage(), can(), workItemPriorityEnum, workItemStatusEnum, workItemTypeEnum (+18 more)

### Community 17 - "services/leave.ts"
Cohesion: 0.15
Nodes (16): instant, LeavePage(), AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema (+8 more)

### Community 18 - "today.ts"
Cohesion: 0.16
Nodes (25): Task 6.1: Submit and edit EOD, estimateDays, isOverEstimate(), Db, getSuggestions(), listMyOpenItems(), loadProjectForSearch(), loadTagsByItem() (+17 more)

### Community 19 - "work-items/page.tsx"
Cohesion: 0.08
Nodes (42): Loading(), BoardLoading(), ProjectLoading(), instant, ProjectPage(), WorkItemsLoading(), Loading(), SectionSkeleton() (+34 more)

### Community 20 - "item-picker.tsx"
Cohesion: 0.16
Nodes (29): capitalize(), daysText(), EntriesList(), move(), EntryRow(), saveNote(), ErrorAlert(), ItemCode() (+21 more)

### Community 21 - "session.ts"
Cohesion: 0.07
Nodes (51): instant, WorkspaceLayout(), instant, ProjectLayout(), HolidaysPage(), instant, instant, WorkspaceSettingsLayout() (+43 more)

### Community 22 - "Tasks"
Cohesion: 0.08
Nodes (22): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+14 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.07
Nodes (48): InkTags, Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked (+40 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "summary.ts"
Cohesion: 0.13
Nodes (31): Shared names, Task 5.1: Today view, isMemberOn(), addDays(), buildDateRange(), Db, GetBoardSummaryInput, SummaryDateInfo (+23 more)

### Community 26 - "users-tab.tsx"
Cohesion: 0.08
Nodes (40): sonner, SuperAdminLine(), handleResetPassword(), SuperAdminRow, AdminRow(), handleResetPassword(), WsAdminRow, MemberRow() (+32 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.09
Nodes (34): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput (+26 more)

### Community 28 - "read.ts"
Cohesion: 0.18
Nodes (26): formatClock(), formatDate(), formatDateTime(), formatTime(), inZone(), boardEntry(), entry(), formatBoardDay() (+18 more)

### Community 29 - "run-due-checks.ts"
Cohesion: 0.14
Nodes (25): Task 6.4: Blockers, Build notes (2026-12-05), Task 9.3: `runDueChecks`, main(), parseAt(), leadRecipients(), notify(), Tx (+17 more)

### Community 30 - "daily-plan-and-eod/screens.md"
Cohesion: 0.14
Nodes (12): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins) (+4 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (44): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+36 more)

### Community 32 - "work-item-detail.tsx"
Cohesion: 0.09
Nodes (48): BlockerList(), BlockerRowView(), ConfirmAction(), confirm(), setOpen(), InkTag(), AlertDialog(), AlertDialogAction() (+40 more)

### Community 33 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts, Task 9.5: End-to-end flow (+3 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "fixtures.ts"
Cohesion: 0.14
Nodes (20): addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, Db, DIGEST_PROJECT_KEY, DIGEST_TEAM_SCHEDULE, DIGEST_TEAM_SLUG, entryStatusFor() (+12 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.08
Nodes (34): eslintConfig, devDependencies, drizzle-kit@0.31.11, eslint@^10, eslint-config-next@16.5.0, @modelcontextprotocol/client@2.5.0, @playwright/test@1.65.2, tailwindcss@4.3.3 (+26 more)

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

### Community 42 - "@playwright/test"
Cohesion: 0.11
Nodes (15): @playwright/test, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, ASHA_EMAIL, ASHA_PASSWORD, LEO_EMAIL, LEO_PASSWORD, PARTIAL_EOD_NOTE (+7 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "lib/notifications.ts"
Cohesion: 0.12
Nodes (19): DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, EodDigestPayload, itemRef(), NotificationType (+11 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "eod-form.tsx"
Cohesion: 0.19
Nodes (17): EodForm(), handleSubmit(), rowFor(), showFieldErrors(), EodRow(), EodStatus, initialRow(), initialStatus() (+9 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "users-tab.tsx"
Cohesion: 0.09
Nodes (61): CreateWorkspaceForm(), DEFAULTS, TIMEZONE_OPTIONS, SuperAdminForm(), handleSubmit(), WorkspaceAdminsForm(), handleSubmit(), AddLeaveForm() (+53 more)

### Community 50 - "Dinacharya"
Cohesion: 0.07
Nodes (30): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, A typical day, Alerts (+22 more)

### Community 52 - "validation/work-items.ts"
Cohesion: 0.18
Nodes (10): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, requiredTagsField, titleField, typeField (+2 more)

### Community 53 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.5: Demo seed and end-to-end flow (+3 more)

### Community 54 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow (+3 more)

### Community 55 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Test plan

### Community 56 - "ok"
Cohesion: 0.07
Nodes (43): Task 2.2: Actor, session and actions, Task 9.1: Bell, zod, GET(), handleSubmit(), handleSubmit(), EodRowInput, eodRowSchema (+35 more)

### Community 57 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 58 - "day-lock.ts"
Cohesion: 0.19
Nodes (13): Task 7.1: Member states, Task 7.2: Board day query, Task 7.3: Day tab UI, Task 7.4: Summary calculation, Task 7.5: Summary tab UI, Task 7.6: Demo seed and end-to-end flow, Tasks, Db (+5 more)

### Community 59 - "write.ts"
Cohesion: 0.13
Nodes (33): Write tools (built), Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, Design inconsistencies (+25 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "boardLink"
Cohesion: 0.60
Nodes (5): DigestSections(), memberLink(), ItemRef(), Section(), boardLink()

### Community 62 - "actions/projects.ts"
Cohesion: 0.08
Nodes (33): handleSubmit(), handleSubmit(), handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField (+25 more)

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

### Community 72 - "next"
Cohesion: 0.06
Nodes (56): Decisions needed, nextConfig, date-fns, lucide-react, next, instant, TodayPage(), TABS (+48 more)

### Community 73 - "runDueChecks"
Cohesion: 0.17
Nodes (13): Acceptance criteria, Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction (+5 more)

### Community 74 - "dotenv"
Cohesion: 0.23
Nodes (5): dotenv@18.0.10, dotenv, globalSetup(), root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 77 - "day.ts"
Cohesion: 0.11
Nodes (24): Task 8.1: Leave service, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), loadHolidaySet(), BoardDay, BoardTag, Db, getBoardDay() (+16 more)

### Community 78 - "services/api-tokens.ts"
Cohesion: 0.10
Nodes (31): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles, handle(), instant (+23 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 83 - "change-password/form.tsx"
Cohesion: 0.20
Nodes (12): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors, ChangePasswordForm(), handleSubmit(), ChangePasswordPage() (+4 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 86 - "cn"
Cohesion: 0.08
Nodes (13): @base-ui/react, class-variance-authority, cn, Badge(), badgeVariants, Field(), FieldLabel(), FieldSeparator() (+5 more)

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

### Community 96 - "refs.ts"
Cohesion: 0.10
Nodes (20): @modelcontextprotocol/server@2.5.0, @modelcontextprotocol/server, DELETE, GET, handler, POST, logError(), logInfo() (+12 more)

### Community 97 - "Sprint 2: Login and Super Admin"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Test plan

### Community 99 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 100 - "bell.tsx"
Cohesion: 0.15
Nodes (19): fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), useNotifications() (+11 more)

### Community 107 - "scripts/migrate-on-build.ts"
Cohesion: 0.46
Nodes (5): pg@8.23.1, pg, main(), directDatabaseUrl(), shouldMigrateOnBuild()

### Community 108 - "AI assistant access (MCP): functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, AI assistant access (MCP): functionality, Connecting an assistant, Edge cases, Inputs, Personal access tokens, Purpose (user's call, 2026-12-09), Read tools (built) (+3 more)

### Community 109 - "Users and auth: screens"
Cohesion: 0.29
Nodes (7): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, `/profile`: your own details (user's call, 2026-12-08), Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 114 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

### Community 117 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `users-tab.tsx` to `work-item-detail.tsx`, `work-item-detail.tsx`, `next`, `bell.tsx`, `pending.ts`, `eod-form.tsx`, `Product`, `Dinacharya`, `change-password/form.tsx`, `item-picker.tsx`, `Decisions and sources`, `users-tab.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `AppError` be split into smaller, more focused modules?**
  _Cohesion score 0.0975609756097561 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `db/index.ts` to `AppError`, `services/work-items.ts`, `next`, `fixtures.ts`, `services/workspaces.ts`, `can`, `services/leave.ts`, `today.ts`, `session.ts`, `services/tags.ts`, `summary.ts`, `actions/day-plans.ts`, `read.ts`, `run-due-checks.ts`, `fixtures.ts`, `package.json`, `dependencies`, `@playwright/test`, `ok`, `day-lock.ts`, `dotenv`, `day.ts`, `services/api-tokens.ts`, `refs.ts`, `scripts/migrate-on-build.ts`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07627118644067797 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `services/work-items.ts`, `next`, `db/index.ts`, `authz.test.ts`, `fixtures.ts`, `services/workspaces.ts`, `can`, `services/leave.ts`, `today.ts`, `work-items/page.tsx`, `session.ts`, `services/tags.ts`, `summary.ts`, `actions/day-plans.ts`, `read.ts`, `ok`, `write.ts`, `actions/projects.ts`, `day.ts`, `services/api-tokens.ts`, `refs.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10615079365079365 - nodes in this community are weakly interconnected._