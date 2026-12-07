# Graph Report - dinacharya  (2026-12-07)

## Corpus Check
- 369 files · ~218,578 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2260 nodes · 7711 edges · 108 communities (98 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 188 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f08bc7c4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- react
- db/index.ts
- work-items-list.tsx
- Daily plan and EOD: functionality
- Work items: functionality
- fixtures.ts
- work-item-detail.tsx
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- run-due-checks.ts
- work-item-detail.tsx
- services/workspaces.ts
- Configuration and deploy
- Project board: functionality
- session.ts
- PageContainer
- day.ts
- today.ts
- ok
- services/eod.ts
- actions/leave.ts
- services/tags.ts
- Decisions and sources
- Tasks
- users-tab.tsx
- Users and auth: screens
- Authentication and permissions
- Sprint 9: Scheduler and bell
- features/README.md
- Design System: Dinacharya
- services/day-plans.ts
- utils.ts
- tick.yml
- next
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
- Tasks
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- AGENTS.md
- field.tsx
- AppError
- Error handling
- day-lock.ts
- action.ts
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- services/leave.ts
- Data model
- members.tsx
- actions/projects.ts
- Operations (pilot)
- tick-loop.ts
- app-header.tsx
- Architecture overview
- services/blockers.ts
- overview.md
- Notifications: functionality
- Users and auth: functionality
- services/work-items.ts
- CLAUDE.md
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- Sprint 4: Work items and tags
- day.ts
- pending.ts
- Product
- services/holidays.ts
- select.tsx
- Dinacharya: docs
- validation/work-items.ts
- app/layout.tsx
- bell.tsx
- class-variance-authority
- links.ts
- createAndPlanWorkItem
- better-auth
- useNotifications
- p/[key]/page.tsx
- next
- logError
- member-row.tsx
- board/page.tsx
- slug.ts
- Testing
- Today (`/today`)
- Tasks
- Implementation sprints
- Workspaces and projects: screens
- vercel.json
- Surface brief: Project board (`/w/[ws]/p/[key]/board`)
- Notifications: screens
- work-item-notes.ts
- Sprint 3: Workspace settings and memberships
- Surface brief: Login (`/login`) and Change password (`/change-password`)

## God Nodes (most connected - your core abstractions)
1. `AppError` - 115 edges
2. `drizzle-orm` - 84 edges
3. `assertCan()` - 76 edges
4. `db` - 72 edges
5. `Button()` - 71 edges
6. `ok()` - 69 edges
7. `useAction()` - 67 edges
8. `vitest` - 66 edges
9. `makeOrg()` - 62 edges
10. `makeUser()` - 58 edges

## Surprising Connections (you probably didn't know these)
- `Task 6.4: Blockers` --references--> `leadRecipients()`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/notify.ts
- `System shape` --references--> `can()`  [INFERRED]
  docs/architecture/overview.md → src/server/authz.ts
- `Roles and permissions` --references--> `can()`  [INFERRED]
  README.md → src/server/authz.ts
- `Review focus` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts
- `Task 1.7: Time helper` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts

## Import Cycles
- None detected.

## Communities (108 total, 10 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "react"
Cohesion: 0.14
Nodes (17): @base-ui/react, cn, react, ChangePasswordForm(), handleSubmit(), LoginPage(), PasswordInput(), InputGroup() (+9 more)

### Community 2 - "db/index.ts"
Cohesion: 0.05
Nodes (116): Testing, Task 4.2: Create with numbering, and notifications, Task 9.1: Bell, drizzle-orm, vitest, main(), POST(), GET() (+108 more)

### Community 3 - "work-items-list.tsx"
Cohesion: 0.22
Nodes (26): OneTimePassword(), ResetPasswordDialog(), RaiseBlockerDialog(), handleSubmit(), NewItemDialog(), handleSubmit(), resetForm(), Button() (+18 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.13
Nodes (15): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+7 more)

### Community 6 - "fixtures.ts"
Cohesion: 0.16
Nodes (18): addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, Db, DIGEST_PROJECT_KEY, DIGEST_TEAM_SCHEDULE, DIGEST_TEAM_SLUG, entryStatusFor() (+10 more)

### Community 7 - "work-item-detail.tsx"
Cohesion: 0.11
Nodes (37): ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription() (+29 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (37): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+29 more)

### Community 11 - "run-due-checks.ts"
Cohesion: 0.09
Nodes (35): DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, itemRef(), NotificationType, PlanMissingPayload (+27 more)

### Community 12 - "work-item-detail.tsx"
Cohesion: 0.09
Nodes (35): TagInput(), TagLike, Badge(), badgeVariants, NotSubmittedBadge(), OverEstimateBadge(), PRIORITY_LABELS, PRIORITY_OPTIONS (+27 more)

### Community 13 - "services/workspaces.ts"
Cohesion: 0.17
Nodes (13): Task 2.6: Workspaces, CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema, UpdateWorkspaceInput, updateWorkspaceSchema (+5 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "session.ts"
Cohesion: 0.09
Nodes (27): AppLayout(), instant, ChangePasswordPage(), instant, can(), Db, HolidayRow, Db (+19 more)

### Community 17 - "PageContainer"
Cohesion: 0.28
Nodes (10): Loading(), BoardLoading(), ProjectLoading(), WorkItemsLoading(), Loading(), SectionSkeleton(), SettingsLoading(), PageHeadingSkeleton() (+2 more)

### Community 18 - "day.ts"
Cohesion: 0.07
Nodes (32): Notes, BoardDay, BoardTag, Db, GetBoardDayInput, isValidDateString(), WorkItemPriority, WorkItemType (+24 more)

### Community 19 - "today.ts"
Cohesion: 0.22
Nodes (25): Shared names, Task 5.1: Today view, Task 8.2: Holidays service, Task 9.3: `runDueChecks`, getBoardDay(), buildDateRange(), getHolidaySet(), getTodayView() (+17 more)

### Community 20 - "ok"
Cohesion: 0.13
Nodes (35): EodForm(), handleSubmit(), rowFor(), capitalize(), daysText(), EntriesList(), move(), EntryRow() (+27 more)

### Community 21 - "services/eod.ts"
Cohesion: 0.19
Nodes (14): Task 6.1: Submit and edit EOD, estimateDays, isOverEstimate(), EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema (+6 more)

### Community 22 - "actions/leave.ts"
Cohesion: 0.28
Nodes (6): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema

### Community 23 - "services/tags.ts"
Cohesion: 0.11
Nodes (32): Task 4.8: Tags, handleRename(), isValidTagName(), normalizeTagName(), TAG_COLORS, TagColor, renameTagAction, searchTagsAction (+24 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "Tasks"
Cohesion: 0.08
Nodes (22): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+14 more)

### Community 26 - "users-tab.tsx"
Cohesion: 0.09
Nodes (56): AdminRow(), handleResetPassword(), WsAdminRow, AddHolidayForm(), HolidayRowView(), AddMemberForm(), handleSubmit(), MemberRow() (+48 more)

### Community 27 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 28 - "Authentication and permissions"
Cohesion: 0.40
Nodes (5): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles

### Community 29 - "Sprint 9: Scheduler and bell"
Cohesion: 0.08
Nodes (24): Test levels, Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.3: Screens (+16 more)

### Community 30 - "features/README.md"
Cohesion: 0.14
Nodes (10): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+2 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (42): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+34 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.06
Nodes (56): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker (+48 more)

### Community 33 - "utils.ts"
Cohesion: 0.06
Nodes (56): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+48 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "next"
Cohesion: 0.18
Nodes (8): nextConfig, next, instant, WorkspaceSettingsLayout(), SettingsTabs(), TABS, instant, BackButton()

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

### Community 42 - "fixtures.ts"
Cohesion: 0.12
Nodes (15): @playwright/test, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, ASHA_EMAIL, ASHA_PASSWORD, LEO_EMAIL, LEO_PASSWORD, PARTIAL_EOD_NOTE (+7 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "AppError"
Cohesion: 0.13
Nodes (30): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, Likely bugs, main(), addExistingUserSchema, createUserSchema, createWsAdminSchema, removeFromWorkspaceSchema (+22 more)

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
Cohesion: 0.10
Nodes (43): CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, WorkspaceAdminsForm(), handleSubmit(), AddLeaveForm(), handleSubmit() (+35 more)

### Community 50 - "Dinacharya"
Cohesion: 0.07
Nodes (30): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, A typical day, Alerts (+22 more)

### Community 52 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 53 - "AppError"
Cohesion: 0.14
Nodes (25): instant, ProjectLayout(), instant, WorkItemDetailPage(), instant, ProjectMembersPage(), ProjectNav(), assertCan() (+17 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "day-lock.ts"
Cohesion: 0.19
Nodes (13): Task 7.2: Board day query, Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), toEntryView() (+5 more)

### Community 56 - "action.ts"
Cohesion: 0.25
Nodes (10): Task 2.2: Actor, session and actions, zod@4.6.7, zod, markAllReadSchema, MarkReadInput, markReadSchema, defineAction(), ActionResult (+2 more)

### Community 57 - "server/seed-demo.ts"
Cohesion: 0.18
Nodes (23): Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+15 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "services/leave.ts"
Cohesion: 0.25
Nodes (12): MyLeaveList(), instant, LeavePage(), PageContainer(), addLeave(), assertLeaveAccess(), Db, earliestOwnDate() (+4 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "members.tsx"
Cohesion: 0.15
Nodes (34): AdminPage(), instant, WorkspaceAdminsRoster(), AppError(), HolidaysTable(), MembersTable(), ProjectsTable(), TagsTable() (+26 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.11
Nodes (27): Task 3.2: Projects, handleSubmit(), handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField (+19 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 65 - "app-header.tsx"
Cohesion: 0.13
Nodes (17): lucide-react, sonner, AppHeader(), HeaderUser, initials(), useVisitCounter(), DropdownMenu(), DropdownMenuContent() (+9 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "services/blockers.ts"
Cohesion: 0.24
Nodes (11): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema, notify() (+3 more)

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+5 more)

### Community 71 - "services/work-items.ts"
Cohesion: 0.15
Nodes (24): Task 4.5: Status, assignee, cancel and un-cancel, Task 4.6: Edit and delete, cancelWorkItemAction, deleteNoteAction, updateWorkItemAction, reopenEmptiedPlans(), deleteNote(), assertActiveProjectMember() (+16 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.15
Nodes (12): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave (+4 more)

### Community 74 - "dotenv"
Cohesion: 0.17
Nodes (8): pg@8.23.1, dotenv@18.0.10, dotenv, pg, main(), parseAt(), root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.22
Nodes (9): Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading, Today's entries (during the day), `/today`: the member's home page (+1 more)

### Community 76 - "Sprint 4: Work items and tags"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+3 more)

### Community 77 - "day.ts"
Cohesion: 0.10
Nodes (28): anyOf(), BoardSummary(), isMemberOn(), canSeeWholeBoard(), DayPlanSnapshot, EodState, eodState(), EodStateInput (+20 more)

### Community 78 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "services/holidays.ts"
Cohesion: 0.20
Nodes (12): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+4 more)

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 83 - "validation/work-items.ts"
Cohesion: 0.19
Nodes (11): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, titleField, typeField (+3 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.18
Nodes (8): archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider(), Toaster(), TooltipProvider()

### Community 85 - "bell.tsx"
Cohesion: 0.19
Nodes (13): formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), Popover(), PopoverContent() (+5 more)

### Community 86 - "class-variance-authority"
Cohesion: 0.29
Nodes (4): class-variance-authority@^0.7.1, class-variance-authority, TabsList(), tabsListVariants

### Community 87 - "links.ts"
Cohesion: 0.43
Nodes (6): DigestSections(), memberLink(), ItemRef(), Section(), boardLink(), EodDigestPayload

### Community 88 - "createAndPlanWorkItem"
Cohesion: 0.40
Nodes (4): Decisions needed, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping

### Community 89 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 90 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

### Community 91 - "p/[key]/page.tsx"
Cohesion: 0.36
Nodes (7): instant, ProjectPage(), Card(), CardContent(), CardDescription(), CardHeader(), CardTitle()

### Community 92 - "next"
Cohesion: 0.17
Nodes (20): instant, WorkspaceLayout(), HolidaysPage(), instant, instant, ProjectsPage(), instant, SchedulePage() (+12 more)

### Community 93 - "logError"
Cohesion: 0.53
Nodes (3): logError(), logInfo(), serializeError()

### Community 94 - "member-row.tsx"
Cohesion: 0.18
Nodes (21): BlockerList(), BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), ENTRY_STATUSES, EOD_STATES (+13 more)

### Community 95 - "board/page.tsx"
Cohesion: 0.17
Nodes (15): BoardPage(), instant, toArray(), instant, parseFilters(), toArray(), WorkItemsPage(), BoardHeader() (+7 more)

### Community 96 - "slug.ts"
Cohesion: 0.60
Nodes (3): handleNameChange(), isValidSlug(), slugify()

### Community 97 - "Testing"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification (future work), Testing

### Community 99 - "Tasks"
Cohesion: 0.67
Nodes (3): Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks

### Community 100 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 101 - "Workspaces and projects: screens"
Cohesion: 0.12
Nodes (15): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens, `/admin`: Workspaces section (Super Admin only), App header (every page) (+7 more)

### Community 106 - "work-item-notes.ts"
Cohesion: 0.22
Nodes (10): Task 4.7: Notes and re-estimate, reEstimateAction, addNote(), AddNoteInput, addNoteSchema, Db, DeleteNoteInput, deleteNoteSchema (+2 more)

### Community 108 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `users-tab.tsx` to `react`, `work-items-list.tsx`, `work-item-detail.tsx`, `work-item-detail.tsx`, `pending.ts`, `Product`, `Button`, `Dinacharya`, `ok`, `bell.tsx`, `Decisions and sources`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.14039408866995073 - nodes in this community are weakly interconnected._
- **Why does `Dinacharya` connect `Dinacharya` to `overview.md`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05150465785494806 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `db/index.ts` to `fixtures.ts`, `run-due-checks.ts`, `services/workspaces.ts`, `session.ts`, `day.ts`, `services/eod.ts`, `services/tags.ts`, `services/day-plans.ts`, `package.json`, `dependencies`, `fixtures.ts`, `AppError`, `AppError`, `day-lock.ts`, `server/seed-demo.ts`, `services/leave.ts`, `actions/projects.ts`, `services/blockers.ts`, `services/work-items.ts`, `dotenv`, `day.ts`, `services/holidays.ts`, `next`, `board/page.tsx`, `work-item-notes.ts`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._