# Graph Report - dinacharya  (2026-12-10)

## Corpus Check
- 417 files · ~264,189 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2534 nodes · 9040 edges · 112 communities (104 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 247 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d34f8965`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- AppError
- services/work-items.ts
- work-item-detail.tsx
- today-view.test.ts
- Work items: functionality
- factories.ts
- past-day-sections.tsx
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- field.tsx
- fixtures.ts
- services/workspaces.ts
- Configuration and deploy
- Project board: functionality
- can
- result.ts
- today.ts
- work-items/page.tsx
- projects/page.tsx
- session.ts
- Tasks
- services/tags.ts
- Decisions and sources
- localDate
- users-tab.tsx
- actions/day-plans.ts
- mcp/format.ts
- Tasks
- overview.md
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
- useNotifications
- makeOrg
- Sprint 6: EOD, day lock and blockers
- Sprint 8: Leave and holidays
- Sprint 7: Project board and 30-day summary
- services/eod.ts
- Workspaces and projects: screens
- queries/work-items.ts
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
- app/page.tsx
- day-leaf.tsx
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- pending.ts
- day.ts
- services/api-tokens.ts
- Product
- lucide-react
- member-row.tsx
- F1. Assignee on create, and "assigned to you" on Today
- utils.ts
- app/layout.tsx
- board-dateline.tsx
- select.tsx
- mcp.ts
- lib/format.ts
- next
- tabs.tsx
- proxy.ts
- How it works
- Implementation sprints
- Blockers: functionality
- Work items: screens
- actions/notifications.ts
- Tasks
- Today (`/today`)
- bell.tsx
- run-due-checks.test.ts
- vercel.json
- queries/notifications.ts
- Getting started
- services/leave.ts
- scripts/migrate-on-build.ts
- AI assistant access (MCP): functionality
- Users and auth: screens
- Tasks
- Error handling
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- Sprint 5: Daily plan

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
- `Task 6.4: Blockers` --references--> `leadRecipients()`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/notify.ts
- `Task 4.7: Notes and re-estimate` --references--> `reEstimate()`  [INFERRED]
  docs/sprints/sprint-04-work-items-and-tags.md → src/server/services/work-item-notes.ts
- `Task 4.6: Edit and delete` --references--> `updateWorkItem()`  [INFERRED]
  docs/sprints/sprint-04-work-items-and-tags.md → src/server/services/work-items.ts
- `Design inconsistencies` --references--> `FormError()`  [INFERRED]
  ISSUES.md → src/components/register/form-error.tsx
- `Operations and housekeeping` --references--> `createAndPlanWorkItem()`  [INFERRED]
  ISSUES.md → src/server/services/day-plans.ts

## Import Cycles
- None detected.

## Communities (112 total, 8 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "AppError"
Cohesion: 0.08
Nodes (46): Notes, Super Admins (user's call, 2026-12-08), Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks (+38 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.07
Nodes (53): Task 4.5: Status, assignee, cancel and un-cancel, workItemLink(), excerpt(), NotificationType, CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField (+45 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.08
Nodes (65): @base-ui/react, CopyBlock(), LIFETIMES, NewTokenDialog(), TokenRow(), TokenSetup(), ResetPasswordDialog(), RaiseBlockerDialog() (+57 more)

### Community 4 - "today-view.test.ts"
Cohesion: 0.19
Nodes (12): Task 4.2: Create with numbering, and notifications, makeDayPlan(), makeEntry(), makeWorkItem(), setupOverEstimate(), submittedEntry(), lockedEntry(), NOW (+4 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (17): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+9 more)

### Community 6 - "factories.ts"
Cohesion: 0.16
Nodes (18): Testing, dayPlans, tags, workItems, workItemTags, listWorkItems(), resetDb(), Db (+10 more)

### Community 7 - "past-day-sections.tsx"
Cohesion: 0.19
Nodes (14): instant, TodayPage(), ENTRY_STATUSES, TONE_CLASS, LiveClock(), capitalize(), PastDaySections(), PastEntry() (+6 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (36): Action, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm (+28 more)

### Community 11 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 12 - "fixtures.ts"
Cohesion: 0.23
Nodes (14): addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant(), nextMonday() (+6 more)

### Community 13 - "services/workspaces.ts"
Cohesion: 0.15
Nodes (16): Task 2.6: Workspaces, isValidSlug(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema, UpdateWorkspaceInput (+8 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "can"
Cohesion: 0.26
Nodes (11): instant, WorkItemDetailPage(), can(), listActiveProjectMembers(), canDeleteWorkItem(), ProjectRef, resolvableBlockerIds(), WorkItemPermissions (+3 more)

### Community 17 - "result.ts"
Cohesion: 0.07
Nodes (36): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles, Task 2.2: Actor, session and actions, zod, handleSubmit() (+28 more)

### Community 18 - "today.ts"
Cohesion: 0.14
Nodes (25): Read tools (built), Db, getSuggestions(), listMyOpenItems(), loadProjectForSearch(), loadTagsByItem(), MY_OPEN_ITEMS_LIMIT, MyOpenItems (+17 more)

### Community 19 - "work-items/page.tsx"
Cohesion: 0.07
Nodes (44): Loading(), BoardLoading(), ProjectLoading(), instant, ProjectPage(), WorkItemsLoading(), Loading(), SectionSkeleton() (+36 more)

### Community 20 - "projects/page.tsx"
Cohesion: 0.43
Nodes (6): instant, ProjectsPage(), CreateProjectForm(), handleSubmit(), createProjectAction, listProjects()

### Community 21 - "session.ts"
Cohesion: 0.09
Nodes (38): instant, WorkspaceLayout(), instant, WorkspaceSettingsLayout(), SettingsTabs(), instant, TagsPage(), assertCan() (+30 more)

### Community 22 - "Tasks"
Cohesion: 0.07
Nodes (27): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+19 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.12
Nodes (27): Task 4.8: Tags, isValidTagName(), normalizeTagName(), searchTagsAction, Db, distinctTagNames(), findOrCreateTag(), isUniqueViolation() (+19 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "localDate"
Cohesion: 0.16
Nodes (27): Test levels, Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 8.2: Holidays service, Coverage, Task 9.3: `runDueChecks`, Direction contract (+19 more)

### Community 26 - "users-tab.tsx"
Cohesion: 0.09
Nodes (65): AdminPage(), instant, SuperAdminLine(), handleResetPassword(), SuperAdminsRoster(), AdminRow(), handleResetPassword(), WorkspaceAdminsRoster() (+57 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.06
Nodes (60): capitalize(), daysText(), EntriesList(), move(), EntryRow(), saveNote(), ErrorAlert(), ItemCode() (+52 more)

### Community 28 - "mcp/format.ts"
Cohesion: 0.23
Nodes (20): formatDateTime(), workItemPriorityEnum, workItemTypeEnum, boardEntry(), entry(), formatBoardDay(), blocker(), formatPlannable() (+12 more)

### Community 29 - "Tasks"
Cohesion: 0.33
Nodes (6): Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers, Task 6.5: Demo seed and end-to-end flow, Tasks, TodayView

### Community 30 - "overview.md"
Cohesion: 0.14
Nodes (12): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins) (+4 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.04
Nodes (46): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+38 more)

### Community 32 - "work-item-detail.tsx"
Cohesion: 0.08
Nodes (50): ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription() (+42 more)

### Community 33 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Build notes (2026-12-05), Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts, Task 9.5: End-to-end flow (+3 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "drizzle-orm"
Cohesion: 0.11
Nodes (27): drizzle-orm, AppLayout(), instant, instant, user, planEntries, planEntryStatusEnum, holidays (+19 more)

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
Cohesion: 0.11
Nodes (19): dependencies, @base-ui/react@^1.9.0, better-auth@1.6.35, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+11 more)

### Community 42 - "@playwright/test"
Cohesion: 0.08
Nodes (33): @playwright/test, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD, Db, DIGEST_PROJECT_KEY (+25 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "run-due-checks.ts"
Cohesion: 0.09
Nodes (38): DigestSections(), memberLink(), ItemRef(), Section(), boardLink(), DigestMember, DigestOpenBlocker, DigestOverEstimateItem (+30 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "eod-form.tsx"
Cohesion: 0.11
Nodes (23): lucide-react, sonner, BlockerRowView(), EodForm(), handleSubmit(), rowFor(), showFieldErrors(), EodRow() (+15 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Button"
Cohesion: 0.07
Nodes (69): class-variance-authority, cn, react, CreateWorkspaceForm(), handleNameChange(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS (+61 more)

### Community 50 - "Dinacharya"
Cohesion: 0.13
Nodes (15): Commands, Contents, Contributing, Deployment, Dinacharya, Documentation, Features, For every member (+7 more)

### Community 51 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

### Community 52 - "makeOrg"
Cohesion: 0.19
Nodes (35): actorFor(), makeMember(), makeOrg(), makeProject(), makeUser(), makeWorkspace(), setup(), setup() (+27 more)

### Community 53 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Test plan

### Community 54 - "Sprint 8: Leave and holidays"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow (+2 more)

### Community 55 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 56 - "services/eod.ts"
Cohesion: 0.15
Nodes (11): estimateDays, isOverEstimate(), EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, Db (+3 more)

### Community 57 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 58 - "queries/work-items.ts"
Cohesion: 0.13
Nodes (19): Task 7.2: Board day query, Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), ASSIGNEE_MINE (+11 more)

### Community 59 - "write.ts"
Cohesion: 0.11
Nodes (48): Write tools (built), Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, How it works today (+40 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "db/index.ts"
Cohesion: 0.10
Nodes (17): better-auth, vitest, main(), GET, POST, changePasswordSchema, auth, db (+9 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.13
Nodes (25): Task 3.2: Projects, AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField, ProjectIdInput (+17 more)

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
Cohesion: 0.17
Nodes (7): Next.js upgrade reminders, This is NOT the Next.js you know, graphify, Acceptance criteria, Build verification (future work), Testing, Features

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Account creation, Changing your own name (user's call, 2026-12-08), Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules (+6 more)

### Community 72 - "day-leaf.tsx"
Cohesion: 0.13
Nodes (20): Decisions needed, dayHref(), DayLeaf(), eodLine(), LEAVE_TEXT, Line, pastEodLine(), pastPlanLine() (+12 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.14
Nodes (9): dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, main(), main(), parseAt(), root (+1 more)

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 77 - "day.ts"
Cohesion: 0.08
Nodes (40): isMemberOn(), BoardDay, BoardTag, Db, GetBoardDayInput, isValidDateString(), OverEstimateItem, WorkItemPriority (+32 more)

### Community 78 - "services/api-tokens.ts"
Cohesion: 0.07
Nodes (42): AI assistant access (MCP) follow-ups, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping, DELETE, GET, handle(), handler (+34 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "lucide-react"
Cohesion: 0.14
Nodes (15): AppHeader(), HeaderUser, initials(), useVisitCounter(), DropdownMenu(), DropdownMenuContent(), DropdownMenuGroup(), DropdownMenuLabel() (+7 more)

### Community 81 - "member-row.tsx"
Cohesion: 0.25
Nodes (15): capitalize(), EntryItem(), MemberRow(), attentionFirst(), EOD_STATES, memberAnchor(), needsAttention(), PLAN_STATES (+7 more)

### Community 82 - "F1. Assignee on create, and "assigned to you" on Today"
Cohesion: 0.18
Nodes (10): Dinacharya: future tasks, F1. Assignee on create, and "assigned to you" on Today, F2. Every member sees every work item, How it works today, Questions to settle first, Questions to settle first, What the owner asked for (2026-12-10), What the owner asked for (2026-12-10) (+2 more)

### Community 83 - "utils.ts"
Cohesion: 0.21
Nodes (9): TABS, BlockerList(), BoardBlockerList(), toBlockerRow(), Logo(), SunriseMark(), DAYS, BoardBlocker (+1 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.15
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "board-dateline.tsx"
Cohesion: 0.16
Nodes (16): date-fns, AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline(), DueRow(), nextDue(), TALLY (+8 more)

### Community 86 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 87 - "mcp.ts"
Cohesion: 0.44
Nodes (7): call(), clients, connect(), MCP_URL, setupWebTeam(), tokenFor(), newItem

### Community 88 - "lib/format.ts"
Cohesion: 0.35
Nodes (8): @date-fns/tz@1.5.0, @date-fns/tz, LeafNow(), formatClock(), formatDate(), formatTime(), inZone(), INSTANT

### Community 89 - "next"
Cohesion: 0.10
Nodes (45): nextConfig, next, AppError(), LeaveRow(), MyLeaveList(), PART_LABELS, ApiTokens(), ProfilePage() (+37 more)

### Community 92 - "How it works"
Cohesion: 0.40
Nodes (5): A typical day, Alerts, How it works, Tags, What leads see

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 95 - "Work items: screens"
Cohesion: 0.33
Nodes (6): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 96 - "actions/notifications.ts"
Cohesion: 0.60
Nodes (3): markAllReadSchema, MarkReadInput, markReadSchema

### Community 97 - "Tasks"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+4 more)

### Community 100 - "bell.tsx"
Cohesion: 0.23
Nodes (11): formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), Popover(), PopoverContent() (+3 more)

### Community 101 - "run-due-checks.test.ts"
Cohesion: 0.13
Nodes (9): Task 9.1: Bell, markAllRead(), markRead(), JOINED, THU_0115, THU_0315, WED_1115, WED_1915 (+1 more)

### Community 104 - "queries/notifications.ts"
Cohesion: 0.22
Nodes (10): GET(), itemRef(), notificationDetail(), plural(), summarizeNotification(), Db, listNotifications(), NotificationList (+2 more)

### Community 105 - "Getting started"
Cohesion: 0.20
Nodes (10): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+2 more)

### Community 106 - "services/leave.ts"
Cohesion: 0.13
Nodes (20): instant, LeavePage(), instant, ProjectLayout(), BackButton(), ProjectNav(), AddLeaveInput, addLeaveSchema (+12 more)

### Community 107 - "scripts/migrate-on-build.ts"
Cohesion: 0.46
Nodes (5): pg@8.23.1, pg, main(), directDatabaseUrl(), shouldMigrateOnBuild()

### Community 108 - "AI assistant access (MCP): functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, AI assistant access (MCP): functionality, Connecting an assistant, Edge cases, Inputs, Personal access tokens, Purpose (user's call, 2026-12-09), The MCP server (`/api/mcp`) (+2 more)

### Community 109 - "Users and auth: screens"
Cohesion: 0.29
Nodes (7): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, `/profile`: your own details (user's call, 2026-12-08), Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 111 - "Tasks"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+5 more)

### Community 112 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 114 - "Sprint 5: Daily plan"
Cohesion: 0.19
Nodes (9): Build plan, Dinacharya: docs, Docs map, Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan (+1 more)

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `eod-form.tsx` to `work-item-detail.tsx`, `work-item-detail.tsx`, `bell.tsx`, `pending.ts`, `Product`, `Button`, `Dinacharya`, `projects/page.tsx`, `Decisions and sources`, `next`, `users-tab.tsx`, `actions/day-plans.ts`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `AppError` be split into smaller, more focused modules?**
  _Cohesion score 0.08078231292517007 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `write.ts` to `AppError`, `services/work-items.ts`, `authz.test.ts`, `fixtures.ts`, `services/workspaces.ts`, `can`, `result.ts`, `today.ts`, `work-items/page.tsx`, `projects/page.tsx`, `session.ts`, `services/tags.ts`, `localDate`, `users-tab.tsx`, `Button`, `makeOrg`, `services/eod.ts`, `queries/work-items.ts`, `actions/projects.ts`, `day.ts`, `services/api-tokens.ts`, `next`, `services/leave.ts`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06971153846153846 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `work-item-detail.tsx`, `past-day-sections.tsx`, `can`, `result.ts`, `work-items/page.tsx`, `projects/page.tsx`, `session.ts`, `users-tab.tsx`, `actions/day-plans.ts`, `work-item-detail.tsx`, `package.json`, `dependencies`, `run-due-checks.ts`, `eod-form.tsx`, `Button`, `db/index.ts`, `app/page.tsx`, `day-leaf.tsx`, `pending.ts`, `lucide-react`, `member-row.tsx`, `utils.ts`, `app/layout.tsx`, `board-dateline.tsx`, `proxy.ts`, `bell.tsx`, `services/leave.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07538091419406576 - nodes in this community are weakly interconnected._