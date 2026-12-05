# Graph Report - dinacharya  (2026-12-05)

## Corpus Check
- 341 files · ~171,319 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2069 nodes · 7139 edges · 96 communities (92 shown, 4 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 161 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8fd66bd6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db/index.ts
- members.tsx
- lucide-react
- Daily plan and EOD: functionality
- Work items: functionality
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- services/leave.ts
- ConfirmAction
- runDueChecks
- Configuration and deploy
- Project board: functionality
- run-due-checks.ts
- bell.tsx
- Day tab
- result.ts
- ok
- app-header.tsx
- services/workspaces.ts
- services/tags.ts
- Decisions and sources
- Tasks
- summary.ts
- server/auth.ts
- Authentication and permissions
- useAction
- session.ts
- Design System: Dinacharya
- services/day-plans.ts
- day-leaf.tsx
- tick.yml
- CLAUDE.md
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- fixtures.ts
- scripts
- plannable.ts
- today.ts
- use-action.ts
- schedule/form.tsx
- allowBuilds
- member-row.tsx
- Dinacharya
- AGENTS.md
- notifications/screens.md
- queries/work-items.ts
- Error handling
- Tasks
- Label
- work-item-detail.tsx
- board/page.tsx
- work-items/page.tsx
- Data model
- Actor
- actions/projects.ts
- Operations (pilot)
- work-items/functionality.md
- AppError
- Sprint 9: Scheduler and bell
- settings/layout.tsx
- overview.md
- Notifications: functionality
- Users and auth: functionality
- services/work-items.ts
- Tasks
- Leave and holidays: functionality
- server/seed.ts
- tick-loop.ts
- new-item-dialog.tsx
- Testing
- queries/projects.ts
- Product
- PageContainer
- select.tsx
- Users and auth: screens
- validation/work-items.ts
- app/layout.tsx
- admin/page.tsx
- `/today`: the member's home page
- Sprint 3: Workspace settings and memberships
- scripts/seed-demo.ts
- logError
- Work items: screens
- Leave and holidays: screens
- session.ts
- Tasks
- Sprint 4: Work items and tags
- Today (`/today`)

## God Nodes (most connected - your core abstractions)
1. `AppError` - 113 edges
2. `drizzle-orm` - 80 edges
3. `assertCan()` - 74 edges
4. `Button()` - 72 edges
5. `db` - 71 edges
6. `ok()` - 66 edges
7. `vitest` - 65 edges
8. `useAction()` - 61 edges
9. `makeOrg()` - 59 edges
10. `makeUser()` - 55 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts
- `Do:` --references--> `useAction()`  [INFERRED]
  DESIGN.md → src/lib/use-action.ts
- `Capabilities and Constraints` --references--> `useAction()`  [INFERRED]
  PRODUCT.md → src/lib/use-action.ts
- `Task 7.1: Member states` --references--> `eodState()`  [INFERRED]
  docs/sprints/sprint-07-project-board.md → src/server/board/states.ts

## Import Cycles
- None detected.

## Communities (96 total, 4 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.05
Nodes (115): Testing, Task 1.2: Environment and logging, Task 4.2: Create with numbering, and notifications, Task 9.1: Bell, drizzle-orm, vitest, main(), POST() (+107 more)

### Community 2 - "members.tsx"
Cohesion: 0.21
Nodes (25): FormError(), HolidayRowView(), HolidaysTable(), MemberRow(), MembersTable(), ProjectRowView(), handleRename(), ProjectsTable() (+17 more)

### Community 3 - "lucide-react"
Cohesion: 0.26
Nodes (21): lucide-react, AppError(), LeaveRow(), MyLeaveList(), PART_LABELS, COLOR_NAMES, TagRow, TagsTable() (+13 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "server/seed-demo.ts"
Cohesion: 0.14
Nodes (24): Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, addDaysLocal(), Db, ensurePlainUser(), ensureProject() (+16 more)

### Community 7 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (37): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+29 more)

### Community 11 - "services/leave.ts"
Cohesion: 0.20
Nodes (13): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+5 more)

### Community 12 - "ConfirmAction"
Cohesion: 0.18
Nodes (23): @base-ui/react, ConfirmAction(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter() (+15 more)

### Community 13 - "runDueChecks"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow (+2 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "run-due-checks.ts"
Cohesion: 0.09
Nodes (35): DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, itemRef(), NotificationType, PlanMissingPayload (+27 more)

### Community 17 - "bell.tsx"
Cohesion: 0.13
Nodes (23): fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), useNotifications() (+15 more)

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "result.ts"
Cohesion: 0.11
Nodes (25): Task 2.2: Actor, session and actions, zod, descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput (+17 more)

### Community 20 - "ok"
Cohesion: 0.12
Nodes (37): EodForm(), handleSubmit(), rowFor(), capitalize(), daysText(), EntriesList(), move(), EntryRow() (+29 more)

### Community 21 - "app-header.tsx"
Cohesion: 0.05
Nodes (48): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+40 more)

### Community 22 - "services/workspaces.ts"
Cohesion: 0.14
Nodes (17): Task 2.6: Workspaces, handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields (+9 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.12
Nodes (29): Task 4.8: Tags, TagRowView(), handleRename(), isValidTagName(), normalizeTagName(), TAG_COLORS, TagColor, deleteTagAction (+21 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 26 - "summary.ts"
Cohesion: 0.09
Nodes (36): Task 8.1: Leave service, loadHolidaySet(), isMemberOn(), BoardCounts, BoardDay, BoardTag, Db, getBoardDay() (+28 more)

### Community 27 - "server/auth.ts"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 28 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 29 - "useAction"
Cohesion: 0.16
Nodes (15): sonner, AddHolidayForm(), handleSubmit(), CreateProjectForm(), handleSubmit(), BlockerList(), BlockerRowView(), errorMessage() (+7 more)

### Community 30 - "session.ts"
Cohesion: 0.25
Nodes (20): instant, LeavePage(), instant, ProjectPage(), instant, ProjectsPage(), instant, TagsPage() (+12 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.07
Nodes (27): Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Do:, Do's and Don'ts, Don't: (+19 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.06
Nodes (53): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker (+45 more)

### Community 33 - "day-leaf.tsx"
Cohesion: 0.10
Nodes (32): date-fns@4.4.0, date-fns, instant, TodayPage(), AuthLayout(), Logo(), SunriseMark(), DayLeaf() (+24 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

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
Nodes (18): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0 (+10 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.08
Nodes (33): @playwright/test, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD (+25 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "plannable.ts"
Cohesion: 0.16
Nodes (16): estimateDays, isOverEstimate(), dayPlans, workItemNotes, workItemTags, Db, getSuggestions(), loadProjectForSearch() (+8 more)

### Community 45 - "today.ts"
Cohesion: 0.19
Nodes (28): Test levels, Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, addDays(), buildDateRange(), summaryRange() (+20 more)

### Community 46 - "use-action.ts"
Cohesion: 0.17
Nodes (14): cn, react, ChangePasswordForm(), handleSubmit(), confirm(), PasswordInput(), InputGroup(), InputGroupAddon() (+6 more)

### Community 47 - "schedule/form.tsx"
Cohesion: 0.12
Nodes (12): DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES, CardFooter(), Field(), FieldLabel(), FieldSeparator() (+4 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "member-row.tsx"
Cohesion: 0.15
Nodes (18): class-variance-authority, BoardBlockerList(), toBlockerRow(), capitalize(), ENTRY_STATUSES, EntryItem(), EOD_STATES, MemberRow() (+10 more)

### Community 50 - "Dinacharya"
Cohesion: 0.50
Nodes (3): Commands, Dinacharya, Local setup

### Community 52 - "notifications/screens.md"
Cohesion: 0.40
Nodes (5): `/admin`: Workspaces section (Super Admin only), App header (every page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 53 - "queries/work-items.ts"
Cohesion: 0.09
Nodes (18): Task 7.2: Board day query, Db, effectiveEntryStatus(), effectiveEodNote(), DayPlanSummary, Db, PlanEntryRow, toEntryView() (+10 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "Tasks"
Cohesion: 0.29
Nodes (7): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 56 - "Label"
Cohesion: 0.11
Nodes (35): CreateWorkspaceForm(), handleSubmit(), DAYS, DEFAULTS, TIMEZONE_OPTIONS, AddLeaveForm(), handleSubmit(), AddMemberForm() (+27 more)

### Community 57 - "work-item-detail.tsx"
Cohesion: 0.10
Nodes (29): TagInput(), TagLike, Spinner(), OverEstimateBadge(), PRIORITY_CLASS, PRIORITY_LABELS, PRIORITY_OPTIONS, PriorityBadge() (+21 more)

### Community 58 - "board/page.tsx"
Cohesion: 0.15
Nodes (14): BoardPage(), instant, toArray(), BoardSummary(), BoardHeader(), BoardSummaryCounts(), COUNT_LABELS, BoardTabs() (+6 more)

### Community 59 - "work-items/page.tsx"
Cohesion: 0.24
Nodes (12): instant, parseFilters(), toArray(), WorkItemsPage(), workItemPriorityEnum, workItemStatusEnum, workItemTypeEnum, assertProjectView() (+4 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "Actor"
Cohesion: 0.20
Nodes (11): AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHoliday(), Db (+3 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.10
Nodes (31): Task 3.2: Projects, AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField, ProjectIdInput (+23 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 64 - "work-items/functionality.md"
Cohesion: 0.10
Nodes (16): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+8 more)

### Community 65 - "AppError"
Cohesion: 0.09
Nodes (46): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), AdminRow(), handleResetPassword(), ErrorAlert(), WorkspaceAdminsForm(), handleSubmit() (+38 more)

### Community 66 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 67 - "settings/layout.tsx"
Cohesion: 0.23
Nodes (7): instant, WorkspaceSettingsLayout(), SettingsTabs(), TABS, PageHeader(), TabsList(), tabsListVariants

### Community 68 - "overview.md"
Cohesion: 0.20
Nodes (3): Header bell (every page), Notifications: screens, Features

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 71 - "services/work-items.ts"
Cohesion: 0.11
Nodes (45): Task 4.5: Status, assignee, cancel and un-cancel, changeAssignee(), workItemLink(), reEstimateSchema, updateWorkItemSchema, changeAssigneeAction, deleteNoteAction, assertCan() (+37 more)

### Community 72 - "Tasks"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+4 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "server/seed.ts"
Cohesion: 0.17
Nodes (8): pg@8.23.1, dotenv@18.0.10, dotenv, pg, main(), parseAt(), root, root

### Community 76 - "new-item-dialog.tsx"
Cohesion: 0.23
Nodes (25): CreateUserForm(), OneTimePassword(), ResetPasswordDialog(), RaiseBlockerDialog(), handleSubmit(), NewItemDialog(), TYPE_OPTIONS, Button() (+17 more)

### Community 77 - "Testing"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification (future work), Testing

### Community 78 - "queries/projects.ts"
Cohesion: 0.21
Nodes (9): instant, ProjectMembersPage(), Db, listProjectMemberCandidates(), listProjectMembers(), listProjects(), ProjectMemberCandidate, ProjectMemberRow (+1 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "PageContainer"
Cohesion: 0.41
Nodes (6): Loading(), BoardLoading(), Loading(), SettingsLoading(), PageContainer(), Skeleton()

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 83 - "validation/work-items.ts"
Cohesion: 0.20
Nodes (9): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, titleField, typeField, UpdateWorkItemInput (+1 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "admin/page.tsx"
Cohesion: 0.29
Nodes (5): AdminPage(), instant, Db, listWorkspaceAdmins(), listWorkspaces()

### Community 86 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 87 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 88 - "scripts/seed-demo.ts"
Cohesion: 0.53
Nodes (3): main(), assertLocalDatabase(), LOCAL_HOSTNAMES

### Community 89 - "logError"
Cohesion: 0.53
Nodes (3): logError(), logInfo(), serializeError()

### Community 90 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 91 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 92 - "session.ts"
Cohesion: 0.14
Nodes (16): nextConfig, next, instant, WorkspaceLayout(), instant, ProjectLayout(), HolidaysPage(), instant (+8 more)

### Community 93 - "Tasks"
Cohesion: 0.33
Nodes (6): Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers, Task 6.5: Demo seed and end-to-end flow, Tasks, TodayView

### Community 95 - "Sprint 4: Work items and tags"
Cohesion: 0.19
Nodes (9): Build plan (future work), Dinacharya: docs, Docs map, Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags (+1 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `db/index.ts` to `authz.test.ts`, `run-due-checks.ts`, `result.ts`, `app-header.tsx`, `services/workspaces.ts`, `services/tags.ts`, `summary.ts`, `day-leaf.tsx`, `package.json`, `plannable.ts`, `today.ts`, `schedule/form.tsx`, `queries/work-items.ts`, `AppError`, `server/seed.ts`, `tick-loop.ts`, `validation/work-items.ts`, `scripts/seed-demo.ts`, `logError`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05005919962112242 - nodes in this community are weakly interconnected._
- **Why does `runDueChecks()` connect `today.ts` to `db/index.ts`, `Sprint 9: Scheduler and bell`, `Notifications: functionality`, `server/seed-demo.ts`, `Leave and holidays: functionality`, `Scheduler: `runDueChecks(now)` and the tick`, `runDueChecks`, `Configuration and deploy`, `run-due-checks.ts`, `app-header.tsx`, `logError`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `services/work-items.ts` to `db/index.ts`, `server/seed-demo.ts`, `authz.test.ts`, `services/leave.ts`, `result.ts`, `app-header.tsx`, `services/workspaces.ts`, `services/tags.ts`, `summary.ts`, `session.ts`, `services/day-plans.ts`, `plannable.ts`, `queries/work-items.ts`, `board/page.tsx`, `work-items/page.tsx`, `Actor`, `actions/projects.ts`, `AppError`, `settings/layout.tsx`, `queries/projects.ts`, `admin/page.tsx`, `session.ts`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `Work items: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `server/seed-demo.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14333333333333334 - nodes in this community are weakly interconnected._