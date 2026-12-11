# Graph Report - dinacharya  (2026-12-11)

## Corpus Check
- 427 files · ~283,918 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2585 nodes · 9564 edges · 126 communities (116 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 258 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `37b79036`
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
- requireActor
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- field.tsx
- db/index.ts
- board/page.tsx
- Configuration and deploy
- Project board: functionality
- can
- result.ts
- today.ts
- server/seed-demo.ts
- queries/work-items.ts
- write.ts
- Tasks
- services/tags.ts
- Decisions and sources
- localDate
- users-tab.tsx
- actions/day-plans.ts
- mcp/route.ts
- schema/index.ts
- Workspaces and projects: screens
- Design System: Dinacharya
- work-item-detail.tsx
- Sprint 8: Leave and holidays
- tick.yml
- db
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
- Label
- Dinacharya
- Sprint 2: Login and Super Admin
- makeOrg
- run-due-checks.test.ts
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- validation/work-items.ts
- Tasks
- today-sections.tsx
- addEntry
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
- assignment-offer.test.ts
- day-leaf.tsx
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- pending.ts
- summary.ts
- services/api-tokens.ts
- Product
- PageContainer
- member-row.tsx
- WsClock
- lucide-react
- app/layout.tsx
- board-dateline.tsx
- select.tsx
- class-variance-authority
- Sprint 9: Scheduler and bell
- admin/page.tsx
- Blockers: functionality
- better-auth
- lib/notifications.ts
- Implementation sprints
- overview.md
- getWorkspaceBySlug
- actions/notifications.ts
- actions/blockers.ts
- Today (`/today`)
- actions/holidays.ts
- bell.tsx
- p/[key]/page.tsx
- vercel.json
- services/leave.ts
- Tasks
- Sprint 3: Workspace settings and memberships
- next
- scripts/migrate-on-build.ts
- AI assistant access (MCP): functionality
- Users and auth: screens
- Testing
- Sprint 6: EOD, day lock and blockers
- Error handling
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- F1. Assignee on create, and "assigned to you" on Today
- Tasks
- queries/notifications.ts
- AGENTS.md
- Dinacharya: docs
- CLAUDE.md
- boardLink
- useNotifications
- Authentication and permissions
- leave/page.tsx
- Surface brief: Project board (`/w/[ws]/p/[key]/board`)
- Notifications: screens

## God Nodes (most connected - your core abstractions)
1. `AppError` - 130 edges
2. `drizzle-orm` - 101 edges
3. `db` - 84 edges
4. `Button()` - 84 edges
5. `assertCan()` - 79 edges
6. `useAction()` - 79 edges
7. `vitest` - 79 edges
8. `ok()` - 76 edges
9. `makeOrg()` - 74 edges
10. `makeUser()` - 71 edges

## Surprising Connections (you probably didn't know these)
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/architecture/scheduler.md → src/server/scheduler/run-due-checks.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/features/leave-and-holidays/functionality.md → src/server/scheduler/run-due-checks.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/features/notifications/functionality.md → src/server/scheduler/run-due-checks.ts
- `Coverage` --references--> `runDueChecks()`  [INFERRED]
  docs/sprints/sprint-08-leave-and-holidays.md → src/server/scheduler/run-due-checks.ts
- `Coverage` --references--> `runDueChecks()`  [INFERRED]
  docs/sprints/sprint-09-scheduler-and-bell.md → src/server/scheduler/run-due-checks.ts

## Import Cycles
- None detected.

## Communities (126 total, 10 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "services/users.ts"
Cohesion: 0.11
Nodes (39): Notes, Super Admins (user's call, 2026-12-08), Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), addExistingUserSchema, createUserSchema, createWsAdminSchema (+31 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.11
Nodes (42): Task 4.5: Status, assignee, cancel and un-cancel, Task 4.6: Edit and delete, changeAssignee(), workItemLink(), excerpt(), changeAssigneeAction, actorName(), notify() (+34 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.10
Nodes (56): react, CopyBlock(), LIFETIMES, NewTokenDialog(), handleCreate(), TokenSetup(), OneTimePassword(), ResetPasswordDialog() (+48 more)

### Community 4 - "mcp-limits-and-log.test.ts"
Cohesion: 0.11
Nodes (26): DELETE, GET, handle(), POST, Db, resolveTokenActor(), apiTokens, mcpRateLimits (+18 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+8 more)

### Community 6 - "useAction"
Cohesion: 0.09
Nodes (52): TokenRow(), CreateProjectForm(), handleSubmit(), AddExistingUserForm(), handleSubmit(), ChangePasswordForm(), handleSubmit(), FormError() (+44 more)

### Community 7 - "requireActor"
Cohesion: 0.18
Nodes (20): instant, parseFilters(), toArray(), WorkItemsPage(), instant, UsersPage(), Pager(), changeSize() (+12 more)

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

### Community 12 - "db/index.ts"
Cohesion: 0.11
Nodes (35): drizzle-orm, instant, instant, createDb(), holidays, leaves, projectMembers, projects (+27 more)

### Community 13 - "board/page.tsx"
Cohesion: 0.16
Nodes (17): BoardPage(), instant, toArray(), anyOf(), BoardSummary(), BoardFilters(), changeDate(), setParam() (+9 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "can"
Cohesion: 0.23
Nodes (12): Who sees which items (user's call, 2026-12-10), instant, WorkItemDetailPage(), actsOnWorkItem(), can(), canDeleteWorkItem(), ProjectRef, resolvableBlockerIds() (+4 more)

### Community 17 - "result.ts"
Cohesion: 0.13
Nodes (21): Task 2.2: Actor, session and actions, zod, ChangePasswordPage(), instant, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput (+13 more)

### Community 18 - "today.ts"
Cohesion: 0.15
Nodes (30): Read tools (built), estimateDays, isOverEstimate(), AssignedByMeItem, AssignedToMeItem, Db, getSuggestions(), listAssignedByMe() (+22 more)

### Community 19 - "server/seed-demo.ts"
Cohesion: 0.12
Nodes (21): Task 2.6: Workspaces, handleNameChange(), handleSubmit(), handleSubmit(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema (+13 more)

### Community 20 - "queries/work-items.ts"
Cohesion: 0.11
Nodes (20): Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), ASSIGNEE_MINE, ASSIGNEE_NONE, workItemPriorityEnum, workItemStatusEnum, workItemTypeEnum, dateField (+12 more)

### Community 21 - "write.ts"
Cohesion: 0.13
Nodes (25): @modelcontextprotocol/server@2.5.0, @modelcontextprotocol/server, handler, requiredTagsField, Db, McpContext, entryIdsForPlan(), listVisibleProjects() (+17 more)

### Community 22 - "Tasks"
Cohesion: 0.07
Nodes (25): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+17 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.16
Nodes (21): Task 4.8: Tags, isValidTagName(), normalizeTagName(), distinctTagNames(), Db, deleteTag(), DeleteTagInput, deleteTagSchema (+13 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "localDate"
Cohesion: 0.23
Nodes (21): Shared names, Task 5.1: Today view, Task 9.3: `runDueChecks`, addDays(), buildDateRange(), summaryDates(), summaryRange(), dueAt() (+13 more)

### Community 26 - "users-tab.tsx"
Cohesion: 0.09
Nodes (43): sonner, SuperAdminForm(), handleSubmit(), SuperAdminLine(), handleResetPassword(), SuperAdminRow, SuperAdminsRoster(), AdminRow() (+35 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.08
Nodes (42): Task 5.2: Plan entries, Likely bugs, addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema (+34 more)

### Community 28 - "mcp/route.ts"
Cohesion: 0.17
Nodes (14): AI assistant access (MCP) follow-ups, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping, logError(), logInfo(), serializeError(), auditTarget() (+6 more)

### Community 29 - "schema/index.ts"
Cohesion: 0.16
Nodes (14): user, dayPlans, planEntries, planEntryStatusEnum, leavePartEnum, organizations, checkRunKindEnum, checkRuns (+6 more)

### Community 30 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.04
Nodes (48): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+40 more)

### Community 32 - "work-item-detail.tsx"
Cohesion: 0.07
Nodes (56): BlockerList(), BlockerRowView(), ConfirmAction(), confirm(), setOpen(), InkTag(), AlertDialog(), AlertDialogAction() (+48 more)

### Community 33 - "Sprint 8: Leave and holidays"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow (+2 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "db"
Cohesion: 0.09
Nodes (13): main(), auth, db, account, session, verification, Env, env (+5 more)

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
Nodes (16): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, date-fns@4.4.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0, react@19.3.1 (+8 more)

### Community 42 - "@playwright/test"
Cohesion: 0.08
Nodes (35): @playwright/test, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD, Db (+27 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "run-due-checks.ts"
Cohesion: 0.14
Nodes (24): Test levels, main(), parseAt(), pruneMcpRateLimits(), leadRecipients(), Tx, getEligibleMembers(), alreadyRan() (+16 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.29
Nodes (7): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Team

### Community 46 - "eod-form.tsx"
Cohesion: 0.12
Nodes (24): @base-ui/react, cn, lucide-react, EodForm(), handleSubmit(), rowFor(), showFieldErrors(), EodRow() (+16 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Label"
Cohesion: 0.08
Nodes (45): CreateWorkspaceForm(), DEFAULTS, TIMEZONE_OPTIONS, WorkspaceAdminsForm(), handleSubmit(), AddLeaveForm(), handleSubmit(), LeaveRow() (+37 more)

### Community 50 - "Dinacharya"
Cohesion: 0.07
Nodes (30): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, A typical day, Alerts (+22 more)

### Community 51 - "Sprint 2: Login and Super Admin"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Test plan

### Community 52 - "makeOrg"
Cohesion: 0.12
Nodes (63): Testing, Task 4.2: Create with numbering, and notifications, vitest, workItemNotes, actorFor(), resetDb(), Db, makeBlocker() (+55 more)

### Community 53 - "run-due-checks.test.ts"
Cohesion: 0.20
Nodes (6): JOINED, THU_0115, THU_0315, WED_1115, WED_1915, WED_2315

### Community 54 - "server/seed-demo.ts"
Cohesion: 0.13
Nodes (28): Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, addDaysLocal(), Db, ensurePlainUser(), ensureProject() (+20 more)

### Community 55 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 56 - "validation/work-items.ts"
Cohesion: 0.19
Nodes (11): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, titleField, typeField (+3 more)

### Community 57 - "Tasks"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+4 more)

### Community 58 - "today-sections.tsx"
Cohesion: 0.17
Nodes (14): DayClosed(), STATUS_LABELS, ProjectStatus(), TodaySections(), YesterdayEod(), formatDay(), workItemsLink(), DayPlanSummary (+6 more)

### Community 59 - "addEntry"
Cohesion: 0.21
Nodes (17): Write tools (built), Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, How it works today, addEntry() (+9 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "mcp/format.ts"
Cohesion: 0.26
Nodes (18): RecentActivity(), formatDateTime(), BoardDay, BoardEntry, boardEntry(), entry(), formatBoardDay(), blocker() (+10 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.12
Nodes (26): Task 3.2: Projects, handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField (+18 more)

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
Cohesion: 0.14
Nodes (14): Acceptance criteria, Account creation, Changing your own name (user's call, 2026-12-08), Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules (+6 more)

### Community 71 - "assignment-offer.test.ts"
Cohesion: 0.13
Nodes (11): instant, notifications, tags, workItemTags, Db, MAX_TAGS_PER_ITEM, Tx, testDb (+3 more)

### Community 72 - "day-leaf.tsx"
Cohesion: 0.12
Nodes (32): Task 6.3: Yesterday section, Decisions needed, instant, TodayPage(), dayHref(), DayLeaf(), eodLine(), LEAVE_TEXT (+24 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.14
Nodes (12): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave (+4 more)

### Community 74 - "dotenv"
Cohesion: 0.18
Nodes (6): dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.20
Nodes (10): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Empty state, EOD form (per project), Morning plan (per project), Project heading, Today's entries (during the day) (+2 more)

### Community 76 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 77 - "summary.ts"
Cohesion: 0.11
Nodes (33): Task 7.2: Board day query, Task 8.1: Leave service, Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), isMemberOn(), BoardTag (+25 more)

### Community 78 - "services/api-tokens.ts"
Cohesion: 0.14
Nodes (22): instant, ProfilePage(), createApiTokenActionSchema, CreateApiTokenInput, createApiTokenSchema, revokeApiTokenActionSchema, revokeApiTokenSchema, revokeApiTokenAction (+14 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "PageContainer"
Cohesion: 0.31
Nodes (11): Loading(), BoardLoading(), ProjectLoading(), WorkItemsLoading(), Loading(), SectionSkeleton(), SettingsLoading(), PageContainer() (+3 more)

### Community 81 - "member-row.tsx"
Cohesion: 0.19
Nodes (19): BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), assistantLabel(), ENTRY_STATUSES, EOD_STATES (+11 more)

### Community 82 - "WsClock"
Cohesion: 0.15
Nodes (8): SummaryDateInfo, SummaryInput, SummaryRow, WsClock, kolkata, HOLIDAYS, JOINED_NOV_9, ws

### Community 83 - "lucide-react"
Cohesion: 0.14
Nodes (15): AppLayout(), AppHeader(), HeaderUser, initials(), useVisitCounter(), DropdownMenu(), DropdownMenuContent(), DropdownMenuGroup() (+7 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "board-dateline.tsx"
Cohesion: 0.14
Nodes (21): @date-fns/tz@1.5.0, date-fns, @date-fns/tz, AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline(), DueRow() (+13 more)

### Community 86 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 87 - "class-variance-authority"
Cohesion: 0.29
Nodes (4): class-variance-authority@^0.7.1, class-variance-authority, TabsList(), tabsListVariants

### Community 88 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 89 - "admin/page.tsx"
Cohesion: 0.10
Nodes (58): AdminPage(), instant, AppError(), MyLeaveList(), ApiTokens(), HolidayRowView(), HolidaysTable(), MemberRow() (+50 more)

### Community 90 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 91 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 92 - "lib/notifications.ts"
Cohesion: 0.13
Nodes (17): DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, EXCERPT_LENGTH, itemRef(), NOTED_VERB, NotificationType (+9 more)

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "overview.md"
Cohesion: 0.10
Nodes (16): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Daily plan and EOD: screens, AI assistant access (MCP): screens, `/profile`: AI assistant access section (2026-12-10), Project board: screens (+8 more)

### Community 95 - "getWorkspaceBySlug"
Cohesion: 0.23
Nodes (9): instant, WorkspaceLayout(), instant, ProjectsPage(), instant, SchedulePage(), TagsPage(), listProjects() (+1 more)

### Community 96 - "actions/notifications.ts"
Cohesion: 0.29
Nodes (8): Task 9.1: Bell, handleMarkAllRead(), markAllReadSchema, MarkReadInput, markReadSchema, markAllReadAction, markAllRead(), markRead()

### Community 97 - "actions/blockers.ts"
Cohesion: 0.28
Nodes (7): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema

### Community 99 - "actions/holidays.ts"
Cohesion: 0.18
Nodes (11): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+3 more)

### Community 100 - "bell.tsx"
Cohesion: 0.18
Nodes (13): formatTime(), ICONS, NotificationBell(), markOneRead(), openItem(), Badge(), badgeVariants, Popover() (+5 more)

### Community 101 - "p/[key]/page.tsx"
Cohesion: 0.29
Nodes (9): ProjectLayout(), instant, ProjectPage(), Card(), CardContent(), CardDescription(), CardHeader(), CardTitle() (+1 more)

### Community 103 - "services/leave.ts"
Cohesion: 0.19
Nodes (10): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+2 more)

### Community 104 - "Tasks"
Cohesion: 0.33
Nodes (6): Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password, Task 2.5: App shell, Task 2.8: Demo seed, first version, Tasks

### Community 105 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 106 - "next"
Cohesion: 0.17
Nodes (9): nextConfig, next, instant, WorkspaceSettingsLayout(), SettingsTabs(), TABS, instant, BackButton() (+1 more)

### Community 107 - "scripts/migrate-on-build.ts"
Cohesion: 0.46
Nodes (5): pg@8.23.1, pg, main(), directDatabaseUrl(), shouldMigrateOnBuild()

### Community 108 - "AI assistant access (MCP): functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, AI assistant access (MCP): functionality, Connecting an assistant, Edge cases, Inputs, Personal access tokens, Purpose (user's call, 2026-12-09), The MCP server (`/api/mcp`) (+2 more)

### Community 109 - "Users and auth: screens"
Cohesion: 0.29
Nodes (7): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, `/profile`: your own details (user's call, 2026-12-08), Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 110 - "Testing"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification, Testing

### Community 111 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Test plan

### Community 112 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 114 - "F1. Assignee on create, and "assigned to you" on Today"
Cohesion: 0.18
Nodes (10): Dinacharya: future tasks, F1. Assignee on create, and "assigned to you" on Today, F2. Every member sees every work item, How it works today, Questions to settle first, Questions to settle first, What the owner asked for (2026-12-10), What the owner asked for (2026-12-10) (+2 more)

### Community 115 - "Tasks"
Cohesion: 0.40
Nodes (5): Task 6.1: Submit and edit EOD, Task 6.2: Day lock on read, Task 6.4: Blockers, Task 6.5: Demo seed and end-to-end flow, Tasks

### Community 116 - "queries/notifications.ts"
Cohesion: 0.36
Nodes (6): GET(), notificationDetail(), summarizeNotification(), Db, listNotifications(), ctx

### Community 118 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 120 - "boardLink"
Cohesion: 0.39
Nodes (7): DigestSections(), memberLink(), ItemRef(), Section(), boardLink(), DigestMember, EodDigestPayload

### Community 121 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

### Community 122 - "Authentication and permissions"
Cohesion: 0.40
Nodes (5): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles

### Community 123 - "leave/page.tsx"
Cohesion: 0.60
Nodes (4): instant, LeavePage(), earliestOwnDate(), listMyLeave()

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `useAction` to `work-item-detail.tsx`, `work-item-detail.tsx`, `bell.tsx`, `pending.ts`, `eod-form.tsx`, `Product`, `Label`, `Dinacharya`, `Decisions and sources`, `admin/page.tsx`, `users-tab.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `services/users.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10852713178294573 - nodes in this community are weakly interconnected._
- **Why does `can()` connect `can` to `services/users.ts`, `Architecture overview`, `requireActor`, `authz.test.ts`, `AI assistant access (MCP): functionality`, `run-due-checks.ts`, `db/index.ts`, `Dinacharya`, `queries/work-items.ts`, `write.ts`, `localDate`, `Implementation sprints`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11014492753623188 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `db/index.ts` to `services/users.ts`, `services/work-items.ts`, `mcp-limits-and-log.test.ts`, `board/page.tsx`, `result.ts`, `today.ts`, `server/seed-demo.ts`, `queries/work-items.ts`, `write.ts`, `services/tags.ts`, `actions/day-plans.ts`, `schema/index.ts`, `db`, `package.json`, `dependencies`, `@playwright/test`, `run-due-checks.ts`, `makeOrg`, `run-due-checks.test.ts`, `server/seed-demo.ts`, `actions/projects.ts`, `assignment-offer.test.ts`, `dotenv`, `summary.ts`, `services/api-tokens.ts`, `scripts/migrate-on-build.ts`, `queries/notifications.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09911141490088858 - nodes in this community are weakly interconnected._