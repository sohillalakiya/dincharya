# Graph Report - dinacharya  (2026-12-11)

## Corpus Check
- 421 files · ~275,447 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2561 nodes · 9212 edges · 120 communities (112 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 258 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d1517ead`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- services/users.ts
- services/work-items.ts
- work-item-detail.tsx
- services/eod.ts
- Work items: functionality
- useAction
- work-items/page.tsx
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- field.tsx
- db/index.ts
- board/page.tsx
- Configuration and deploy
- Project board: functionality
- session.ts
- result.ts
- today.ts
- server/seed-demo.ts
- work-items-list.tsx
- write.ts
- Tasks
- services/tags.ts
- Decisions and sources
- localDate
- users-tab.tsx
- actions/day-plans.ts
- mcp/route.ts
- work-item-delete.test.ts
- Workspaces and projects: screens
- Design System: Dinacharya
- work-item-detail.tsx
- Sprint 8: Leave and holidays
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
- Label
- Dinacharya
- Sprint 2: Login and Super Admin
- makeOrg
- run-due-checks.test.ts
- tag-names.ts
- Sprint 7: Project board and 30-day summary
- validation/work-items.ts
- Tasks
- today-sections.tsx
- services/day-plans.ts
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
- work-item-visibility.test.ts
- day-leaf.tsx
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- pending.ts
- summary.ts
- services/api-tokens.ts
- Product
- ref_node_crypto
- member-row.tsx
- getWorkItemDetail
- lucide-react
- app/layout.tsx
- board-dateline.tsx
- select.tsx
- class-variance-authority
- change-password/form.tsx
- admin/page.tsx
- Blockers: functionality
- better-auth
- notify.ts
- Implementation sprints
- overview.md
- Work items: screens
- Sprint 4: Work items and tags
- actions/blockers.ts
- Today (`/today`)
- actions/holidays.ts
- bell.tsx
- queries/projects.ts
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
- zod
- AGENTS.md
- Dinacharya: docs
- CLAUDE.md

## God Nodes (most connected - your core abstractions)
1. `AppError` - 130 edges
2. `drizzle-orm` - 97 edges
3. `Button()` - 84 edges
4. `db` - 83 edges
5. `assertCan()` - 79 edges
6. `useAction()` - 79 edges
7. `vitest` - 78 edges
8. `ok()` - 76 edges
9. `makeOrg()` - 74 edges
10. `makeUser()` - 71 edges

## Surprising Connections (you probably didn't know these)
- `Task 6.3: Yesterday section` --references--> `TodayView`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/queries/today.ts
- `InkTags` --references--> `pickTagColor()`  [INFERRED]
  DESIGN.md → src/lib/tags.ts
- `Toasts` --references--> `useAction()`  [INFERRED]
  DESIGN.md → src/lib/use-action.ts
- `Do:` --references--> `useAction()`  [INFERRED]
  DESIGN.md → src/lib/use-action.ts
- `Design inconsistencies` --references--> `FormError()`  [INFERRED]
  ISSUES.md → src/components/register/form-error.tsx

## Import Cycles
- None detected.

## Communities (120 total, 8 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "services/users.ts"
Cohesion: 0.10
Nodes (39): Super Admins (user's call, 2026-12-08), Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), addExistingUserSchema, createUserSchema, createWsAdminSchema, grantSuperAdminSchema (+31 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.12
Nodes (41): changeAssignee(), workItemLink(), excerpt(), changeAssigneeAction, assertCan(), actorName(), notify(), Db (+33 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.12
Nodes (43): CopyBlock(), LIFETIMES, NewTokenDialog(), handleCreate(), TokenRow(), TokenSetup(), OneTimePassword(), ResetPasswordDialog() (+35 more)

### Community 4 - "services/eod.ts"
Cohesion: 0.17
Nodes (13): Task 5.1: Today view, estimateDays, isOverEstimate(), EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema (+5 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+8 more)

### Community 6 - "useAction"
Cohesion: 0.12
Nodes (38): AssignedByMeList(), AssignedToMeSection(), capitalize(), daysText(), EntriesList(), move(), EntryRow(), saveNote() (+30 more)

### Community 7 - "work-items/page.tsx"
Cohesion: 0.05
Nodes (58): Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), Loading(), BoardLoading(), ProjectLoading(), instant, ProjectPage(), WorkItemsLoading() (+50 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (38): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+30 more)

### Community 11 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 12 - "db/index.ts"
Cohesion: 0.25
Nodes (9): vitest, db, actorFor(), APP_AND_AUTH_TABLES, resetDb(), Db, makeHoliday(), MemberValues (+1 more)

### Community 13 - "board/page.tsx"
Cohesion: 0.19
Nodes (25): AppError(), MyLeaveList(), ApiTokens(), BoardPage(), instant, toArray(), anyOf(), BoardSummary() (+17 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.17
Nodes (12): 30-day member summary, Acceptance criteria, Access rule, Data, Filters, Metrics per member (this project only), Project board: functionality, Range (+4 more)

### Community 16 - "session.ts"
Cohesion: 0.11
Nodes (27): Notes, Who sees which items (user's call, 2026-12-10), AppLayout(), instant, instant, WorkItemDetailPage(), actsOnWorkItem(), can() (+19 more)

### Community 17 - "result.ts"
Cohesion: 0.16
Nodes (16): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles, Task 2.2: Actor, session and actions, ChangePasswordPage(), instant (+8 more)

### Community 18 - "today.ts"
Cohesion: 0.09
Nodes (34): Test levels, Dinacharya: future tasks, F2. Every member sees every work item, How it works today, Questions to settle first, What the owner asked for (2026-12-10), What to build, AssignedByMeItem (+26 more)

### Community 19 - "server/seed-demo.ts"
Cohesion: 0.10
Nodes (30): Task 2.6: Workspaces, handleSubmit(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema, UpdateWorkspaceInput (+22 more)

### Community 20 - "work-items-list.tsx"
Cohesion: 0.13
Nodes (26): NotSubmittedBadge(), OverEstimateBadge(), PRIORITY_LABELS, PRIORITY_OPTIONS, PRIORITY_TONE, PriorityBadge(), STATUS_LABELS, STATUS_OPTIONS (+18 more)

### Community 21 - "write.ts"
Cohesion: 0.16
Nodes (20): Db, McpContext, formatPlannable(), entryIdsForPlan(), listVisibleProjects(), parseItemRef(), ResolvedProject, resolveProject() (+12 more)

### Community 22 - "Tasks"
Cohesion: 0.08
Nodes (22): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+14 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.17
Nodes (20): Task 4.8: Tags, deleteTagAction, recolorTagAction, Db, deleteTag(), DeleteTagInput, deleteTagSchema, isUniqueViolation() (+12 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "localDate"
Cohesion: 0.24
Nodes (17): Shared names, Task 6.1: Submit and edit EOD, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), getBoardDay(), dueAt(), dueTimeFor(), isLocked() (+9 more)

### Community 26 - "users-tab.tsx"
Cohesion: 0.09
Nodes (48): sonner, SuperAdminForm(), handleSubmit(), SuperAdminLine(), handleResetPassword(), SuperAdminRow, AdminRow(), handleResetPassword() (+40 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.11
Nodes (23): addEntryActionSchema, AddEntryInput, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, markNoWorkActionSchema, MarkNoWorkInput, markNoWorkSchema, removeEntryActionSchema (+15 more)

### Community 28 - "mcp/route.ts"
Cohesion: 0.13
Nodes (20): AI assistant access (MCP) follow-ups, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping, @modelcontextprotocol/server, DELETE, GET, handle() (+12 more)

### Community 29 - "work-item-delete.test.ts"
Cohesion: 0.13
Nodes (9): dayPlans, planEntries, tags, workItemTags, Db, Tx, NOW, setup() (+1 more)

### Community 30 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.04
Nodes (45): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+37 more)

### Community 32 - "work-item-detail.tsx"
Cohesion: 0.11
Nodes (35): ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription() (+27 more)

### Community 33 - "Sprint 8: Leave and holidays"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+4 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "drizzle-orm"
Cohesion: 0.09
Nodes (33): drizzle-orm, main(), changePasswordSchema, auth, account, session, user, verification (+25 more)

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
Nodes (18): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, @modelcontextprotocol/server@2.5.0 (+10 more)

### Community 42 - "@playwright/test"
Cohesion: 0.06
Nodes (45): Task 3.3: Project members and leads, @playwright/test, addProjectMember(), createProject(), loadActor(), WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, addDaysLocal() (+37 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "run-due-checks.ts"
Cohesion: 0.08
Nodes (38): Data shown, Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder (+30 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "eod-form.tsx"
Cohesion: 0.23
Nodes (15): EodForm(), handleSubmit(), rowFor(), showFieldErrors(), EodRow(), EodStatus, initialRow(), initialStatus() (+7 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Label"
Cohesion: 0.09
Nodes (49): react, CreateWorkspaceForm(), handleNameChange(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, WorkspaceAdminsForm(), handleSubmit() (+41 more)

### Community 50 - "Dinacharya"
Cohesion: 0.07
Nodes (30): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, A typical day, Alerts (+22 more)

### Community 51 - "Sprint 2: Login and Super Admin"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Test plan

### Community 52 - "makeOrg"
Cohesion: 0.11
Nodes (51): Task 4.2: Create with numbering, and notifications, makeDayPlan(), makeEntry(), makeMember(), makeOrg(), makeProject(), makeUser(), makeWorkItem() (+43 more)

### Community 53 - "run-due-checks.test.ts"
Cohesion: 0.14
Nodes (11): Testing, workItemNotes, makeBlocker(), makeLeave(), setup(), JOINED, THU_0115, THU_0315 (+3 more)

### Community 54 - "tag-names.ts"
Cohesion: 0.23
Nodes (12): isValidTagName(), normalizeTagName(), pickTagColor(), TagColor, Db, distinctTagNames(), findOrCreateTag(), isUniqueViolation() (+4 more)

### Community 55 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 56 - "validation/work-items.ts"
Cohesion: 0.18
Nodes (12): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, requiredTagsField, titleField (+4 more)

### Community 57 - "Tasks"
Cohesion: 0.22
Nodes (9): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.5: Status, assignee, cancel and un-cancel, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks (+1 more)

### Community 58 - "today-sections.tsx"
Cohesion: 0.22
Nodes (12): TONES, DayClosed(), STATUS_LABELS, ProjectStatus(), TodaySections(), YesterdayEod(), formatDay(), ASSIGNEE_MINE (+4 more)

### Community 59 - "services/day-plans.ts"
Cohesion: 0.15
Nodes (31): Soft delete and soft remove, Write tools (built), Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Likely bugs, addEntrySchema, createAndPlanWorkItemSchema, removeEntrySchema (+23 more)

### Community 60 - "Data model"
Cohesion: 0.33
Nodes (6): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Tables

### Community 61 - "mcp/format.ts"
Cohesion: 0.37
Nodes (13): formatDateTime(), boardEntry(), entry(), formatBoardDay(), blocker(), formatToday(), formatWorkItem(), formatWorkItemList() (+5 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.10
Nodes (30): Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput (+22 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.22
Nodes (9): AI assistant tokens, Checks after any change, If Vercel suspends the Hobby project, Migrations, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password (+1 more)

### Community 65 - "Sprint 5: Daily plan"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow (+2 more)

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

### Community 71 - "work-item-visibility.test.ts"
Cohesion: 0.18
Nodes (8): FIELDS, handedToRavi(), NOW, setup(), FIELDS, items(), NOW, setup()

### Community 72 - "day-leaf.tsx"
Cohesion: 0.12
Nodes (28): Decisions needed, dayHref(), DayLeaf(), eodLine(), LEAVE_TEXT, Line, pastEodLine(), pastPlanLine() (+20 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.21
Nodes (6): dotenv@18.0.10, dotenv, main(), parseAt(), root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 77 - "summary.ts"
Cohesion: 0.08
Nodes (37): isMemberOn(), BoardCalendar, BoardCounts, BoardDay, BoardTag, Db, GetBoardDayInput, isValidDateString() (+29 more)

### Community 78 - "services/api-tokens.ts"
Cohesion: 0.13
Nodes (24): instant, ProfilePage(), createApiTokenActionSchema, CreateApiTokenInput, createApiTokenSchema, revokeApiTokenActionSchema, revokeApiTokenSchema, Db (+16 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "ref_node_crypto"
Cohesion: 0.27
Nodes (5): POST(), isValidCronAuth(), sha256(), Env, env

### Community 81 - "member-row.tsx"
Cohesion: 0.22
Nodes (17): capitalize(), EntryItem(), MemberRow(), attentionFirst(), ENTRY_STATUSES, EOD_STATES, memberAnchor(), needsAttention() (+9 more)

### Community 82 - "getWorkItemDetail"
Cohesion: 0.36
Nodes (8): Task 7.2: Board day query, Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), toEntryView(), getWorkItemDetail(), loadUnfinished()

### Community 83 - "lucide-react"
Cohesion: 0.10
Nodes (19): @base-ui/react, cn, lucide-react, AppHeader(), HeaderUser, initials(), useVisitCounter(), DropdownMenu() (+11 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.15
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "board-dateline.tsx"
Cohesion: 0.13
Nodes (24): date-fns, @date-fns/tz, instant, TodayPage(), AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline() (+16 more)

### Community 86 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 87 - "class-variance-authority"
Cohesion: 0.29
Nodes (4): class-variance-authority@^0.7.1, class-variance-authority, TabsList(), tabsListVariants

### Community 88 - "change-password/form.tsx"
Cohesion: 0.23
Nodes (11): ChangePasswordForm(), handleSubmit(), BlockerList(), BlockerRowView(), errorMessage(), RunOptions, useAction(), run() (+3 more)

### Community 89 - "admin/page.tsx"
Cohesion: 0.15
Nodes (32): AdminPage(), instant, SuperAdminsRoster(), WorkspaceAdminsRoster(), HolidayRowView(), HolidaysTable(), MembersTable(), ProjectRowView() (+24 more)

### Community 90 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 91 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 92 - "notify.ts"
Cohesion: 0.29
Nodes (3): NotificationType, Db, Tx

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "overview.md"
Cohesion: 0.14
Nodes (12): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins) (+4 more)

### Community 95 - "Work items: screens"
Cohesion: 0.33
Nodes (6): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 96 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 97 - "actions/blockers.ts"
Cohesion: 0.22
Nodes (9): handleSubmit(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema (+1 more)

### Community 99 - "actions/holidays.ts"
Cohesion: 0.19
Nodes (13): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+5 more)

### Community 100 - "bell.tsx"
Cohesion: 0.05
Nodes (55): Task 9.1: Bell, GET(), fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead() (+47 more)

### Community 101 - "queries/projects.ts"
Cohesion: 0.22
Nodes (13): instant, ProjectLayout(), instant, ProjectMembersPage(), ProjectNav(), workspaceMembers, assertProjectManage(), Db (+5 more)

### Community 103 - "services/leave.ts"
Cohesion: 0.17
Nodes (16): instant, LeavePage(), AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema (+8 more)

### Community 104 - "Tasks"
Cohesion: 0.33
Nodes (6): Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password, Task 2.5: App shell, Task 2.8: Demo seed, first version, Tasks

### Community 105 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 106 - "next"
Cohesion: 0.10
Nodes (28): nextConfig, next, instant, WorkspaceLayout(), HolidaysPage(), instant, instant, WorkspaceSettingsLayout() (+20 more)

### Community 107 - "scripts/migrate-on-build.ts"
Cohesion: 0.46
Nodes (5): pg@8.23.1, pg, main(), directDatabaseUrl(), shouldMigrateOnBuild()

### Community 108 - "AI assistant access (MCP): functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, AI assistant access (MCP): functionality, Connecting an assistant, Edge cases, Inputs, Personal access tokens, Purpose (user's call, 2026-12-09), Read tools (built) (+3 more)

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
Cohesion: 0.33
Nodes (6): F1. Assignee on create, and "assigned to you" on Today, How it works today, Questions to settle first, What the owner asked for (2026-12-10), What to build, answerAssignment()

### Community 115 - "Tasks"
Cohesion: 0.40
Nodes (5): Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers, Task 6.5: Demo seed and end-to-end flow, Tasks

### Community 116 - "zod"
Cohesion: 0.40
Nodes (4): zod, UpdateMyNameInput, updateMyNameSchema, userNameSchema

### Community 118 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `change-password/form.tsx` to `work-item-detail.tsx`, `work-item-detail.tsx`, `bell.tsx`, `useAction`, `pending.ts`, `eod-form.tsx`, `Product`, `Label`, `Dinacharya`, `work-items-list.tsx`, `Decisions and sources`, `admin/page.tsx`, `users-tab.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `services/users.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10359408033826638 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `useAction`, `work-items/page.tsx`, `board/page.tsx`, `session.ts`, `result.ts`, `work-items-list.tsx`, `work-item-detail.tsx`, `drizzle-orm`, `package.json`, `dependencies`, `Label`, `today-sections.tsx`, `day-leaf.tsx`, `pending.ts`, `member-row.tsx`, `lucide-react`, `app/layout.tsx`, `board-dateline.tsx`, `change-password/form.tsx`, `admin/page.tsx`, `better-auth`, `bell.tsx`, `queries/projects.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12367149758454106 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `db/index.ts` to `services/eod.ts`, `work-items/page.tsx`, `authz.test.ts`, `session.ts`, `result.ts`, `Tasks`, `localDate`, `users-tab.tsx`, `actions/day-plans.ts`, `mcp/route.ts`, `work-item-delete.test.ts`, `drizzle-orm`, `package.json`, `Label`, `makeOrg`, `run-due-checks.test.ts`, `tag-names.ts`, `validation/work-items.ts`, `tick-loop.ts`, `work-item-visibility.test.ts`, `day-leaf.tsx`, `dotenv`, `summary.ts`, `services/api-tokens.ts`, `ref_node_crypto`, `getWorkItemDetail`, `board-dateline.tsx`, `bell.tsx`, `scripts/migrate-on-build.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12429378531073447 - nodes in this community are weakly interconnected._