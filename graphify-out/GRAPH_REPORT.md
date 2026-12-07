# Graph Report - dinacharya  (2026-12-07)

## Corpus Check
- 364 files · ~202,831 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2232 nodes · 7577 edges · 116 communities (105 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 170 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9b94d39d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- use-action.ts
- db
- work-items-list.tsx
- Daily plan and EOD: functionality
- Work items: functionality
- schema/index.ts
- Button
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- lib/notifications.ts
- work-item-detail.tsx
- validation/workspaces.ts
- Configuration and deploy
- Project board: functionality
- can
- PageContainer
- db/index.ts
- today.ts
- ok
- run-due-checks.ts
- Tasks
- services/tags.ts
- Decisions and sources
- Tasks
- links.ts
- Users and auth: screens
- result.ts
- Sprint 9: Scheduler and bell
- today.ts
- Design System: Dinacharya
- services/day-plans.ts
- utils.ts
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
- users-tab.tsx
- Day tab
- Sprint 2: Login and Super Admin
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- AGENTS.md
- field.tsx
- services/users.ts
- Error handling
- eslint.config.mjs
- useNotifications
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- logError
- Data model
- members.tsx
- actions/projects.ts
- Operations (pilot)
- createUser
- button.tsx
- Architecture overview
- services/blockers.ts
- overview.md
- Notifications: functionality
- Users and auth: functionality
- AppError
- Sprint 6: EOD, day lock and blockers
- Leave and holidays: functionality
- dotenv
- daily-plan-and-eod/functionality.md
- Sprint 4: Work items and tags
- day.ts
- getProjectByKey
- Product
- date-fns
- select.tsx
- Dinacharya: docs
- validation/work-items.ts
- app/layout.tsx
- actions/notifications.ts
- Blockers: functionality
- tick-loop.ts
- Surface brief: Project board (`/w/[ws]/p/[key]/board`)
- better-auth
- Sprint 8: Leave and holidays
- board/page.tsx
- next
- class-variance-authority
- member-row.tsx
- bell.tsx
- eod-form.tsx
- Testing
- Today (`/today`)
- run-due-checks.test.ts
- Implementation sprints
- Workspaces and projects: screens
- vercel.json
- Getting started
- Leave and holidays: screens
- Authentication and permissions
- Tasks
- runDueChecks
- Sprint 3: Workspace settings and memberships
- Tasks
- Work items: screens
- Tasks
- How it works
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- digest.test.ts
- Notifications: screens

## God Nodes (most connected - your core abstractions)
1. `AppError` - 115 edges
2. `drizzle-orm` - 82 edges
3. `assertCan()` - 75 edges
4. `Button()` - 72 edges
5. `db` - 71 edges
6. `ok()` - 69 edges
7. `useAction()` - 66 edges
8. `vitest` - 65 edges
9. `makeOrg()` - 60 edges
10. `makeUser()` - 56 edges

## Surprising Connections (you probably didn't know these)
- `Roles and permissions` --references--> `can()`  [INFERRED]
  README.md → src/server/authz.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/architecture/scheduler.md → src/server/scheduler/run-due-checks.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/features/leave-and-holidays/functionality.md → src/server/scheduler/run-due-checks.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/features/notifications/functionality.md → src/server/scheduler/run-due-checks.ts
- `Coverage` --references--> `runDueChecks()`  [INFERRED]
  docs/sprints/sprint-08-leave-and-holidays.md → src/server/scheduler/run-due-checks.ts

## Import Cycles
- None detected.

## Communities (116 total, 11 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "use-action.ts"
Cohesion: 0.13
Nodes (18): sonner, ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, LoginPage(), PasswordInput(), InputGroup() (+10 more)

### Community 2 - "db"
Cohesion: 0.13
Nodes (52): Testing, Task 4.2: Create with numbering, and notifications, vitest, db, actorFor(), APP_AND_AUTH_TABLES, resetDb(), Db (+44 more)

### Community 3 - "work-items-list.tsx"
Cohesion: 0.22
Nodes (24): ResetPasswordDialog(), RaiseBlockerDialog(), handleSubmit(), NewItemDialog(), handleSubmit(), resetForm(), Dialog(), DialogClose() (+16 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "schema/index.ts"
Cohesion: 0.09
Nodes (37): drizzle-orm, main(), AppLayout(), instant, user, blockers, dayPlans, planEntries (+29 more)

### Community 7 - "Button"
Cohesion: 0.21
Nodes (17): @base-ui/react, OneTimePassword(), ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel() (+9 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (36): Action, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm (+28 more)

### Community 11 - "lib/notifications.ts"
Cohesion: 0.16
Nodes (15): DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, itemRef(), NotificationType, PlanMissingPayload (+7 more)

### Community 12 - "work-item-detail.tsx"
Cohesion: 0.08
Nodes (51): lucide-react, BlockerList(), BlockerRowView(), TagInput(), TagLike, humanize(), OverEstimateBadge(), PRIORITY_LABELS (+43 more)

### Community 13 - "validation/workspaces.ts"
Cohesion: 0.18
Nodes (10): handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema (+2 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "can"
Cohesion: 0.23
Nodes (12): System shape, instant, WorkItemDetailPage(), can(), listActiveProjectMembers(), canDeleteWorkItem(), ProjectRef, resolvableBlockerIds() (+4 more)

### Community 17 - "PageContainer"
Cohesion: 0.06
Nodes (49): instant, LeavePage(), Loading(), BoardLoading(), ProjectLoading(), instant, ProjectPage(), WorkItemsLoading() (+41 more)

### Community 18 - "db/index.ts"
Cohesion: 0.09
Nodes (29): instant, instant, createDb(), holidays, projectMembers, workspaceMembers, Db, Db (+21 more)

### Community 19 - "today.ts"
Cohesion: 0.28
Nodes (19): Shared names, Task 5.1: Today view, Task 9.3: `runDueChecks`, getBoardDay(), submitEod(), dueAt(), dueTimeFor(), isLocked() (+11 more)

### Community 20 - "ok"
Cohesion: 0.11
Nodes (39): AddHolidayForm(), handleSubmit(), capitalize(), daysText(), EntriesList(), move(), EntryRow(), ErrorAlert() (+31 more)

### Community 21 - "run-due-checks.ts"
Cohesion: 0.16
Nodes (22): main(), parseAt(), loadHolidaySet(), workItemNotes, leadRecipients(), Tx, buildDigest(), getEligibleMembers() (+14 more)

### Community 22 - "Tasks"
Cohesion: 0.22
Nodes (9): Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password, Task 2.5: App shell, Task 2.6: Workspaces, Task 2.8: Demo seed, first version, Tasks, resolveSchedule() (+1 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.11
Nodes (31): Task 4.8: Tags, isValidTagName(), normalizeTagName(), TAG_COLORS, TagColor, listWorkItems(), Db, distinctTagNames() (+23 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "Tasks"
Cohesion: 0.08
Nodes (22): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+14 more)

### Community 26 - "links.ts"
Cohesion: 0.48
Nodes (6): DigestSections(), memberLink(), ItemRef(), Section(), boardLink(), EodDigestPayload

### Community 27 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 28 - "result.ts"
Cohesion: 0.12
Nodes (22): Task 2.2: Actor, session and actions, zod, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, AddHolidayInput (+14 more)

### Community 29 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 30 - "today.ts"
Cohesion: 0.17
Nodes (20): Task 6.1: Submit and edit EOD, estimateDays, isOverEstimate(), Db, getSuggestions(), PlannableItemSummary, searchPlannableItems(), todaysPlannedItemIds() (+12 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (41): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+33 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.08
Nodes (48): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, saveNote(), addEntryActionSchema (+40 more)

### Community 33 - "utils.ts"
Cohesion: 0.08
Nodes (43): @date-fns/tz@1.5.0, @date-fns/tz, instant, TodayPage(), AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline() (+35 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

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
Nodes (18): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, date-fns@4.4.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0, pg@8.23.1 (+10 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.09
Nodes (27): @playwright/test, WEB_TEAM_SCHEDULE, ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD, Db, DIGEST_PROJECT_KEY (+19 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "users-tab.tsx"
Cohesion: 0.09
Nodes (33): AdminRow(), handleResetPassword(), AddExistingUserForm(), handleSubmit(), handleSubmit(), MemberRow(), NO_SUGGESTIONS, ProjectList() (+25 more)

### Community 45 - "Day tab"
Cohesion: 0.12
Nodes (14): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Actions, Day tab, Header, Member rows (+6 more)

### Community 46 - "Sprint 2: Login and Super Admin"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Test plan

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Button"
Cohesion: 0.10
Nodes (47): react, CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, WorkspaceAdminsForm(), handleSubmit(), WsAdminRow (+39 more)

### Community 50 - "Dinacharya"
Cohesion: 0.13
Nodes (15): Commands, Contents, Contributing, Deployment, Dinacharya, Documentation, Features, For every member (+7 more)

### Community 52 - "field.tsx"
Cohesion: 0.15
Nodes (6): cn, Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 53 - "services/users.ts"
Cohesion: 0.10
Nodes (26): Task 3.1: Users tab, main(), auth, Resource, account, session, verification, Env (+18 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 56 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

### Community 57 - "server/seed-demo.ts"
Cohesion: 0.16
Nodes (22): Task 2.7: Memberships and workspace admins, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+14 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "logError"
Cohesion: 0.53
Nodes (3): logError(), logInfo(), serializeError()

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "members.tsx"
Cohesion: 0.12
Nodes (42): AdminPage(), instant, WorkspaceAdminsRoster(), HolidayRowView(), HolidaysTable(), MemberRow(), ProjectRowView(), ProjectsTable() (+34 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.12
Nodes (26): Task 3.2: Projects, handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField (+18 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 64 - "createUser"
Cohesion: 0.21
Nodes (14): Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, addProjectMember(), addWorkspaceMember(), ensureWorkspaceMember(), createUser() (+6 more)

### Community 65 - "button.tsx"
Cohesion: 0.10
Nodes (25): AppHeader(), HeaderUser, initials(), useVisitCounter(), SaveProgress(), useNavigationProgress(), onClick(), DropdownMenu() (+17 more)

### Community 66 - "Architecture overview"
Cohesion: 0.25
Nodes (8): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map

### Community 67 - "services/blockers.ts"
Cohesion: 0.24
Nodes (11): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema, notify() (+3 more)

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+5 more)

### Community 71 - "AppError"
Cohesion: 0.10
Nodes (47): Task 4.5: Status, assignee, cancel and un-cancel, reEstimateSchema, deleteNoteAction, assertCan(), loadProjectForSearch(), assertProjectView(), AppError, loadEntryForActor() (+39 more)

### Community 72 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Test plan

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.17
Nodes (7): dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, globalSetup(), root, root

### Community 75 - "daily-plan-and-eod/functionality.md"
Cohesion: 0.13
Nodes (13): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD, Coverage (+5 more)

### Community 76 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 77 - "day.ts"
Cohesion: 0.09
Nodes (29): isMemberOn(), BoardDay, BoardTag, Db, GetBoardDayInput, isValidDateString(), WorkItemPriority, WorkItemType (+21 more)

### Community 78 - "getProjectByKey"
Cohesion: 0.24
Nodes (9): Task 7.2: Board day query, Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), Db, effectiveEntryStatus(), effectiveEodNote(), getProjectByKey(), getWorkItemDetail() (+1 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "date-fns"
Cohesion: 0.21
Nodes (10): date-fns, anyOf(), BoardSummary(), WEEK_HEADS, addDays(), buildDateRange(), summaryDates(), summaryRange() (+2 more)

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 83 - "validation/work-items.ts"
Cohesion: 0.20
Nodes (10): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, titleField, typeField, UpdateWorkItemInput (+2 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.15
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "actions/notifications.ts"
Cohesion: 0.25
Nodes (8): Task 9.1: Bell, GET(), markAllReadSchema, MarkReadInput, markReadSchema, listNotifications(), markAllRead(), markRead()

### Community 86 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 89 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 90 - "Sprint 8: Leave and holidays"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Test plan

### Community 91 - "board/page.tsx"
Cohesion: 0.25
Nodes (21): AppError(), MyLeaveList(), BoardPage(), instant, toArray(), MembersTable(), NotFound(), attentionFirst() (+13 more)

### Community 92 - "next"
Cohesion: 0.09
Nodes (31): nextConfig, next, instant, WorkspaceLayout(), instant, ProjectLayout(), HolidaysPage(), instant (+23 more)

### Community 93 - "class-variance-authority"
Cohesion: 0.22
Nodes (6): class-variance-authority@^0.7.1, class-variance-authority, Badge(), badgeVariants, TabsList(), tabsListVariants

### Community 94 - "member-row.tsx"
Cohesion: 0.18
Nodes (22): BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), ENTRY_STATUSES, EOD_STATES, memberAnchor() (+14 more)

### Community 95 - "bell.tsx"
Cohesion: 0.17
Nodes (14): formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), Popover(), PopoverContent() (+6 more)

### Community 96 - "eod-form.tsx"
Cohesion: 0.27
Nodes (10): EodForm(), handleSubmit(), rowFor(), EodStatus, initialRow(), initialStatus(), RowState, STATUS_OPTIONS (+2 more)

### Community 97 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 99 - "run-due-checks.test.ts"
Cohesion: 0.18
Nodes (7): removeProjectMember(), JOINED, THU_0115, THU_0315, WED_1115, WED_1915, WED_2315

### Community 100 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 101 - "Workspaces and projects: screens"
Cohesion: 0.33
Nodes (6): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 103 - "Getting started"
Cohesion: 0.20
Nodes (10): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+2 more)

### Community 104 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 105 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 106 - "Tasks"
Cohesion: 0.29
Nodes (7): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 107 - "runDueChecks"
Cohesion: 0.52
Nodes (4): POST(), isValidCronAuth(), sha256(), runDueChecks()

### Community 108 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 109 - "Tasks"
Cohesion: 0.33
Nodes (6): Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers, Task 6.5: Demo seed and end-to-end flow, Tasks, TodayView

### Community 110 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 111 - "Tasks"
Cohesion: 0.40
Nodes (5): Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks

### Community 112 - "How it works"
Cohesion: 0.40
Nodes (5): A typical day, Alerts, How it works, Tags, What leads see

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `ok` to `eod-form.tsx`, `use-action.ts`, `button.tsx`, `work-items-list.tsx`, `Button`, `users-tab.tsx`, `work-item-detail.tsx`, `Product`, `Button`, `Dinacharya`, `Decisions and sources`, `members.tsx`, `bell.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Should `use-action.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13105413105413105 - nodes in this community are weakly interconnected._
- **Why does `Dinacharya` connect `Dinacharya` to `How it works`, `overview.md`, `Getting started`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `db` be split into smaller, more focused modules?**
  _Cohesion score 0.12971859986273165 - nodes in this community are weakly interconnected._
- **Why does `Contributing` connect `Dinacharya` to `ok`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `Work items: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._