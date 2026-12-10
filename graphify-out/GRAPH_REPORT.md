# Graph Report - dinacharya  (2026-12-10)

## Corpus Check
- 404 files · ~252,631 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2429 nodes · 8618 edges · 120 communities (110 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 217 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `69b479d2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- board/page.tsx
- services/work-items.ts
- work-item-detail.tsx
- members.tsx
- Work items: functionality
- vitest
- time.ts
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- button.tsx
- server/seed-demo.ts
- services/workspaces.ts
- Configuration and deploy
- Project board: functionality
- queries/work-items.ts
- services/leave.ts
- today.ts
- work-items/page.tsx
- useAction
- db/index.ts
- Tasks
- services/tags.ts
- Decisions and sources
- react
- app-header.tsx
- services/day-plans.ts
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
- services/users.ts
- project-board/screens.md
- eod-form.tsx
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- users-tab.tsx
- Dinacharya
- AGENTS.md
- day-leaf.tsx
- Sprint 6: EOD, day lock and blockers
- Sprint 8: Leave and holidays
- db
- ok
- Workspaces and projects: screens
- Sprint 7: Project board and 30-day summary
- validation/work-items.ts
- Data model
- db.ts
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
- work-item-status.test.ts
- select.tsx
- run-due-checks.test.ts
- Error handling
- app/layout.tsx
- member-row.tsx
- field.tsx
- p/[key]/page.tsx
- next
- Getting started
- actions/blockers.ts
- better-auth
- CLAUDE.md
- Implementation sprints
- Blockers: functionality
- Work items: screens
- runDueChecks
- tick/route.ts
- Today (`/today`)
- Dinacharya: docs
- bell.tsx
- tabs.tsx
- vercel.json
- How it works
- blocker-list.tsx
- Authentication and permissions
- Dinacharya: open issues and bugs
- scripts/migrate-on-build.ts
- AI assistant access (MCP): functionality
- Users and auth: screens
- Tasks
- PageHeader
- Sprint 4: Work items and tags
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- Sprint 5: Daily plan
- Tasks
- Blockers: screens
- BoardFilters
- Surface brief: Project board (`/w/[ws]/p/[key]/board`)
- api-tokens.test.ts

## God Nodes (most connected - your core abstractions)
1. `AppError` - 122 edges
2. `drizzle-orm` - 92 edges
3. `Button()` - 83 edges
4. `assertCan()` - 79 edges
5. `useAction()` - 78 edges
6. `db` - 78 edges
7. `ok()` - 75 edges
8. `vitest` - 74 edges
9. `makeOrg()` - 70 edges
10. `makeUser()` - 65 edges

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

## Communities (120 total, 10 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "board/page.tsx"
Cohesion: 0.18
Nodes (25): AppError(), MyLeaveList(), ApiTokens(), BoardPage(), instant, toArray(), anyOf(), BoardSummary() (+17 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.09
Nodes (53): Task 4.5: Status, assignee, cancel and un-cancel, workItemLink(), reEstimateSchema, addNoteAction, cancelWorkItemAction, deleteNoteAction, reEstimateAction, uncancelWorkItemAction (+45 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.07
Nodes (80): CopyBlock(), LIFETIMES, NewTokenDialog(), TokenSetup(), ResetPasswordDialog(), RaiseBlockerDialog(), InkTag(), TagInput() (+72 more)

### Community 4 - "members.tsx"
Cohesion: 0.20
Nodes (29): AdminPage(), instant, SuperAdminsRoster(), WorkspaceAdminsRoster(), HolidayRowView(), HolidaysTable(), MemberRow(), MembersTable() (+21 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (17): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+9 more)

### Community 6 - "vitest"
Cohesion: 0.13
Nodes (57): Testing, Task 4.2: Create with numbering, and notifications, vitest, tags, workItemTags, actorFor(), resetDb(), Db (+49 more)

### Community 7 - "time.ts"
Cohesion: 0.21
Nodes (12): Task 3.3: Project members and leads, isMemberOn(), addProjectMember(), dueTimeFor(), localDate(), parseTimeString(), WsClock, setupDailyPlanFixture() (+4 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (37): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+29 more)

### Community 11 - "button.tsx"
Cohesion: 0.18
Nodes (15): AddMemberForm(), handleSubmit(), instant, ProjectMembersPage(), buttonVariants(), buttonVariantsBase, ClearFiltersLink(), FilterChip() (+7 more)

### Community 12 - "server/seed-demo.ts"
Cohesion: 0.22
Nodes (14): changeStatusAction, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+6 more)

### Community 13 - "services/workspaces.ts"
Cohesion: 0.07
Nodes (35): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+27 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "queries/work-items.ts"
Cohesion: 0.09
Nodes (31): Acceptance criteria, Build verification (future work), Test levels, Testing, What a token can do, Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), instant (+23 more)

### Community 17 - "services/leave.ts"
Cohesion: 0.17
Nodes (16): instant, LeavePage(), AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema (+8 more)

### Community 18 - "today.ts"
Cohesion: 0.12
Nodes (41): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 7.2: Board day query, Task 9.3: `runDueChecks`, Db, effectiveEntryStatus(), effectiveEodNote() (+33 more)

### Community 19 - "work-items/page.tsx"
Cohesion: 0.14
Nodes (24): instant, parseFilters(), toArray(), WorkItemsPage(), instant, UsersPage(), Pager(), changeSize() (+16 more)

### Community 20 - "useAction"
Cohesion: 0.13
Nodes (30): sonner, ChangePasswordForm(), handleSubmit(), capitalize(), daysText(), EntriesList(), EntryRow(), ErrorAlert() (+22 more)

### Community 21 - "db/index.ts"
Cohesion: 0.07
Nodes (54): drizzle-orm, main(), AppLayout(), instant, instant, instant, createDb(), user (+46 more)

### Community 22 - "Tasks"
Cohesion: 0.08
Nodes (22): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+14 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.10
Nodes (34): Task 4.8: Tags, handleRename(), isValidTagName(), normalizeTagName(), pickTagColor(), TagColor, deleteTagAction, recolorTagAction (+26 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "react"
Cohesion: 0.21
Nodes (13): react, AddLeaveForm(), handleSubmit(), LeaveRow(), PART_LABELS, BoardLeaveActions(), handleRecord(), TONES (+5 more)

### Community 26 - "app-header.tsx"
Cohesion: 0.11
Nodes (21): @base-ui/react, cn, lucide-react, AppHeader(), HeaderUser, initials(), useVisitCounter(), RowMenu() (+13 more)

### Community 27 - "services/day-plans.ts"
Cohesion: 0.06
Nodes (64): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, Likely bugs, move() (+56 more)

### Community 28 - "today-sections.tsx"
Cohesion: 0.15
Nodes (19): DigestSections(), memberLink(), ItemRef(), Section(), DayClosed(), STATUS_LABELS, ProjectStatus(), TodaySections() (+11 more)

### Community 29 - "run-due-checks.ts"
Cohesion: 0.09
Nodes (37): DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, itemRef(), NotificationType, PlanMissingPayload (+29 more)

### Community 30 - "daily-plan-and-eod/screens.md"
Cohesion: 0.19
Nodes (8): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins), AI assistant access (MCP): screens, `/profile`: AI assistant access section (2026-12-10), Header bell (every page), Notifications: screens

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.04
Nodes (45): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+37 more)

### Community 32 - "ConfirmAction"
Cohesion: 0.24
Nodes (15): TokenRow(), ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent() (+7 more)

### Community 33 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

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
Nodes (32): eslintConfig, devDependencies, drizzle-kit@0.31.11, eslint@^10, eslint-config-next@16.5.0, @playwright/test@1.65.2, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3 (+24 more)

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
Nodes (18): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0 (+10 more)

### Community 42 - "@playwright/test"
Cohesion: 0.08
Nodes (34): @playwright/test, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD, Db (+26 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "services/users.ts"
Cohesion: 0.10
Nodes (41): Notes, Super Admins (user's call, 2026-12-08), Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), handleSubmit(), addExistingUserSchema, createUserSchema (+33 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "eod-form.tsx"
Cohesion: 0.23
Nodes (14): EodForm(), handleSubmit(), rowFor(), showFieldErrors(), EodRow(), EodStatus, initialRow(), initialStatus() (+6 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "users-tab.tsx"
Cohesion: 0.08
Nodes (59): CreateWorkspaceForm(), DEFAULTS, TIMEZONE_OPTIONS, SuperAdminForm(), handleSubmit(), SuperAdminLine(), handleResetPassword(), SuperAdminRow (+51 more)

### Community 50 - "Dinacharya"
Cohesion: 0.13
Nodes (15): Commands, Contents, Contributing, Deployment, Dinacharya, Documentation, Features, For every member (+7 more)

### Community 52 - "day-leaf.tsx"
Cohesion: 0.11
Nodes (32): Decisions needed, instant, TodayPage(), ENTRY_STATUSES, dayHref(), DayLeaf(), eodLine(), LEAVE_TEXT (+24 more)

### Community 53 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+4 more)

### Community 54 - "Sprint 8: Leave and holidays"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Test plan

### Community 55 - "db"
Cohesion: 0.17
Nodes (7): auth, db, account, session, verification, Env, env

### Community 56 - "ok"
Cohesion: 0.07
Nodes (45): Task 2.2: Actor, session and actions, zod, handleSubmit(), handleSubmit(), ChangePasswordPage(), instant, handleMarkAllRead(), EodRowInput (+37 more)

### Community 57 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "validation/work-items.ts"
Cohesion: 0.18
Nodes (11): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, requiredTagsField, titleField, typeField (+3 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "db.ts"
Cohesion: 0.14
Nodes (10): dayPlans, planEntries, workItems, WEB_TEAM_SCHEDULE, APP_AND_AUTH_TABLES, testDb, NOW, setupOverEstimate() (+2 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.09
Nodes (35): Task 3.2: Projects, handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField (+27 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.22
Nodes (9): AI assistant tokens, Checks after any change, If Vercel suspends the Hobby project, Migrations, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password (+1 more)

### Community 65 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.22
Nodes (9): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks (+1 more)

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
Cohesion: 0.13
Nodes (21): instant, WorkspaceLayout(), instant, ProjectLayout(), HolidaysPage(), instant, instant, WorkspaceSettingsLayout() (+13 more)

### Community 72 - "board-dateline.tsx"
Cohesion: 0.17
Nodes (18): date-fns, @date-fns/tz, AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline(), DueRow(), nextDue() (+10 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.18
Nodes (7): dotenv@18.0.10, dotenv, main(), parseAt(), globalSetup(), root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 77 - "day.ts"
Cohesion: 0.09
Nodes (33): loadHolidaySet(), BoardDay, BoardTag, Db, GetBoardDayInput, isValidDateString(), WorkItemPriority, WorkItemType (+25 more)

### Community 78 - "services/api-tokens.ts"
Cohesion: 0.13
Nodes (25): handleCreate(), ProfilePage(), createApiTokenActionSchema, CreateApiTokenInput, createApiTokenSchema, revokeApiTokenActionSchema, revokeApiTokenSchema, createApiTokenAction (+17 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "work-item-status.test.ts"
Cohesion: 0.24
Nodes (9): Task 9.1: Bell, GET(), notifications, Db, listNotifications(), Db, markAllRead(), markRead() (+1 more)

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
Cohesion: 0.23
Nodes (16): capitalize(), EntryItem(), MemberRow(), attentionFirst(), EOD_STATES, memberAnchor(), needsAttention(), PLAN_STATES (+8 more)

### Community 86 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 87 - "p/[key]/page.tsx"
Cohesion: 0.36
Nodes (7): instant, ProjectPage(), Card(), CardContent(), CardDescription(), CardHeader(), CardTitle()

### Community 88 - "next"
Cohesion: 0.25
Nodes (3): nextConfig, next, instant

### Community 89 - "Getting started"
Cohesion: 0.20
Nodes (10): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+2 more)

### Community 90 - "actions/blockers.ts"
Cohesion: 0.22
Nodes (9): handleSubmit(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema (+1 more)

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
Cohesion: 0.48
Nodes (4): logError(), logInfo(), serializeError(), runDueChecks()

### Community 97 - "tick/route.ts"
Cohesion: 0.60
Nodes (3): POST(), isValidCronAuth(), sha256()

### Community 99 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 100 - "bell.tsx"
Cohesion: 0.15
Nodes (18): fetchNotifications(), formatTime(), ICONS, NotificationBell(), markOneRead(), openItem(), useNotifications(), onVisibilityChange() (+10 more)

### Community 101 - "tabs.tsx"
Cohesion: 0.29
Nodes (4): class-variance-authority@^0.7.1, class-variance-authority, TabsList(), tabsListVariants

### Community 103 - "How it works"
Cohesion: 0.40
Nodes (5): A typical day, Alerts, How it works, Tags, What leads see

### Community 104 - "blocker-list.tsx"
Cohesion: 0.31
Nodes (8): BlockerList(), BlockerRowView(), BoardBlockerList(), toBlockerRow(), resolveBlockerAction, BoardBlocker, BlockerRow, WorkItemDetail

### Community 105 - "Authentication and permissions"
Cohesion: 0.40
Nodes (5): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles

### Community 106 - "Dinacharya: open issues and bugs"
Cohesion: 0.50
Nodes (3): Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping

### Community 107 - "scripts/migrate-on-build.ts"
Cohesion: 0.46
Nodes (5): pg@8.23.1, pg, main(), directDatabaseUrl(), shouldMigrateOnBuild()

### Community 108 - "AI assistant access (MCP): functionality"
Cohesion: 0.29
Nodes (7): Acceptance criteria, AI assistant access (MCP): functionality, Edge cases, Inputs, Personal access tokens, Purpose (user's call, 2026-12-09), When a token stops working

### Community 109 - "Users and auth: screens"
Cohesion: 0.29
Nodes (7): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, `/profile`: your own details (user's call, 2026-12-08), Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 110 - "Tasks"
Cohesion: 0.29
Nodes (7): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 111 - "PageHeader"
Cohesion: 0.43
Nodes (4): BoardHeader(), BoardTabs(), TABS, PageHeader()

### Community 112 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 114 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

### Community 115 - "Tasks"
Cohesion: 0.33
Nodes (6): Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks, getHolidaySet()

### Community 116 - "Blockers: screens"
Cohesion: 0.50
Nodes (4): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries)

### Community 117 - "BoardFilters"
Cohesion: 0.83
Nodes (4): BoardFilters(), changeDate(), setParam(), toggleTag()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `drizzle-orm` connect `db/index.ts` to `board/page.tsx`, `services/work-items.ts`, `vitest`, `server/seed-demo.ts`, `services/workspaces.ts`, `queries/work-items.ts`, `services/leave.ts`, `today.ts`, `services/tags.ts`, `services/day-plans.ts`, `run-due-checks.ts`, `package.json`, `dependencies`, `@playwright/test`, `services/users.ts`, `db`, `ok`, `db.ts`, `actions/projects.ts`, `requireActor`, `dotenv`, `day.ts`, `services/api-tokens.ts`, `work-item-status.test.ts`, `run-due-checks.test.ts`, `scripts/migrate-on-build.ts`, `api-tokens.test.ts`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09316394434361766 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `time.ts`, `authz.test.ts`, `services/workspaces.ts`, `queries/work-items.ts`, `today.ts`, `work-items/page.tsx`, `db/index.ts`, `Tasks`, `services/tags.ts`, `services/day-plans.ts`, `run-due-checks.ts`, `package.json`, `users-tab.tsx`, `day-leaf.tsx`, `db`, `ok`, `validation/work-items.ts`, `db.ts`, `tick-loop.ts`, `dotenv`, `day.ts`, `services/api-tokens.ts`, `work-item-status.test.ts`, `run-due-checks.test.ts`, `runDueChecks`, `tick/route.ts`, `scripts/migrate-on-build.ts`, `api-tokens.test.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Are the 6 inferred relationships involving `useAction()` (e.g. with `Do:` and `Toasts`) actually correct?**
  _`useAction()` has 6 INFERRED edges - model-reasoned connections that need verification._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07333333333333333 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `services/work-items.ts` to `board/page.tsx`, `members.tsx`, `vitest`, `time.ts`, `authz.test.ts`, `button.tsx`, `server/seed-demo.ts`, `services/workspaces.ts`, `queries/work-items.ts`, `services/leave.ts`, `today.ts`, `work-items/page.tsx`, `db/index.ts`, `services/tags.ts`, `services/day-plans.ts`, `services/users.ts`, `ok`, `actions/projects.ts`, `requireActor`, `day.ts`, `services/api-tokens.ts`, `p/[key]/page.tsx`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._