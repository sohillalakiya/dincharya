# Graph Report - dinacharya  (2026-12-08)

## Corpus Check
- 381 files · ~232,473 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2340 nodes · 8157 edges · 104 communities (94 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 197 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `54b8bee9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- react
- run-due-checks.ts
- work-item-detail.tsx
- Daily plan and EOD: functionality
- Work items: functionality
- db/index.ts
- ok
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- services/day-plans.ts
- server/seed-demo.ts
- actions/workspaces.ts
- Configuration and deploy
- Project board: functionality
- queries/work-items.ts
- services/leave.ts
- day.ts
- Surface brief: Project board (`/w/[ws]/p/[key]/board`)
- useAction
- next
- Tasks
- actions/tags.ts
- Decisions and sources
- app-header.tsx
- pending.ts
- actions/day-plans.ts
- board/page.tsx
- lib/notifications.ts
- project-board/screens.md
- Design System: Dinacharya
- Button
- day-leaf.tsx
- tick.yml
- field.tsx
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- @playwright/test
- scripts
- AppError
- project-board/screens.md
- Tasks
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- AGENTS.md
- fixtures.ts
- Work items: screens
- Sprint 8: Leave and holidays
- class-variance-authority
- action.ts
- actions/users.ts
- Sprint 7: Project board and 30-day summary
- users-tab.tsx
- Data model
- admin/page.tsx
- actions/projects.ts
- Operations (pilot)
- tick-loop.ts
- Sprint 3: Workspace settings and memberships
- Architecture overview
- Users and auth: screens
- overview.md
- Notifications: functionality
- Users and auth: functionality
- session.ts
- services/tags.ts
- runDueChecks
- dotenv
- `/today`: the member's home page
- env.ts
- day.ts
- Skeleton
- Product
- services/holidays.ts
- select.tsx
- Sprint 5: Daily plan
- Error handling
- app/layout.tsx
- validation/work-items.ts
- bell.tsx
- useNotifications
- Sprint 9: Scheduler and bell
- summary-table.tsx
- actions/blockers.ts
- Getting started
- tick/route.ts
- Implementation sprints
- member-row.tsx
- eslint.config.mjs
- Test levels
- Blockers: functionality
- Today (`/today`)
- Dinacharya: docs
- Authentication and permissions
- CLAUDE.md
- vercel.json
- Surface brief: Login (`/login`) and Change password (`/change-password`)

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
- `Your open items (user's call, 2026-12-08)` --references--> `listMyOpenItems()`  [INFERRED]
  docs/features/daily-plan-and-eod/functionality.md → src/server/queries/plannable.ts
- `Roles and permissions` --references--> `can()`  [INFERRED]
  README.md → src/server/authz.ts
- `Contributing` --references--> `useAction()`  [INFERRED]
  README.md → src/lib/use-action.ts
- `Agent's calls` --references--> `useAction()`  [INFERRED]
  docs/architecture/decisions.md → src/lib/use-action.ts
- `Who sees which items (user's call, 2026-12-08)` --references--> `visibleWorkItem()`  [INFERRED]
  docs/features/work-items/functionality.md → src/server/work-item-visibility.ts

## Import Cycles
- None detected.

## Communities (104 total, 10 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "react"
Cohesion: 0.18
Nodes (15): react, ChangePasswordForm(), handleSubmit(), LoginPage(), PasswordInput(), InputGroup(), InputGroupAddon(), inputGroupAddonVariants (+7 more)

### Community 2 - "run-due-checks.ts"
Cohesion: 0.07
Nodes (51): Task 8.2: Holidays service, Task 9.3: `runDueChecks`, loadHolidaySet(), Db, leadRecipients(), notify(), Tx, getHolidaySet() (+43 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.08
Nodes (75): OneTimePassword(), ResetPasswordDialog(), RaiseBlockerDialog(), handleSubmit(), TagInput(), TagLike, NewItemDialog(), create() (+67 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+8 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (17): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+9 more)

### Community 6 - "db/index.ts"
Cohesion: 0.05
Nodes (115): Testing, Task 4.2: Create with numbering, and notifications, Task 9.1: Bell, better-auth, drizzle-orm, vitest, main(), GET (+107 more)

### Community 7 - "ok"
Cohesion: 0.18
Nodes (16): changeAssignee(), addNoteAction, cancelWorkItemAction, changeAssigneeAction, changeStatusAction, deleteNoteAction, reEstimateAction, uncancelWorkItemAction (+8 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.18
Nodes (11): Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call), Time helper (+3 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (35): adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm, leaveSubjectOutside (+27 more)

### Community 11 - "services/day-plans.ts"
Cohesion: 0.13
Nodes (25): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, addEntry(), createAndPlanWorkItem() (+17 more)

### Community 12 - "server/seed-demo.ts"
Cohesion: 0.16
Nodes (28): addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant(), nextMonday() (+20 more)

### Community 13 - "actions/workspaces.ts"
Cohesion: 0.11
Nodes (20): Task 2.6: Workspaces, handleNameChange(), handleSubmit(), handleSubmit(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema (+12 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "queries/work-items.ts"
Cohesion: 0.12
Nodes (20): Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemsPager(), WorkItemsTally() (+12 more)

### Community 17 - "services/leave.ts"
Cohesion: 0.28
Nodes (6): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema

### Community 18 - "day.ts"
Cohesion: 0.09
Nodes (59): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 7.2: Board day query, Likely bugs, Db, effectiveEntryStatus(), effectiveEodNote() (+51 more)

### Community 20 - "useAction"
Cohesion: 0.10
Nodes (40): DayClosed(), STATUS_LABELS, EodForm(), handleSubmit(), rowFor(), EodStatus, initialRow(), initialStatus() (+32 more)

### Community 21 - "next"
Cohesion: 0.18
Nodes (4): nextConfig, next, instant, config

### Community 22 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 23 - "actions/tags.ts"
Cohesion: 0.08
Nodes (32): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+24 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "app-header.tsx"
Cohesion: 0.10
Nodes (21): @base-ui/react, cn, AppHeader(), HeaderUser, initials(), useVisitCounter(), DropdownMenu(), DropdownMenuContent() (+13 more)

### Community 26 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.07
Nodes (34): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput (+26 more)

### Community 28 - "board/page.tsx"
Cohesion: 0.26
Nodes (20): AppError(), MyLeaveList(), BoardPage(), instant, toArray(), NotFound(), attentionFirst(), OpenBlockersPanel() (+12 more)

### Community 29 - "lib/notifications.ts"
Cohesion: 0.13
Nodes (18): DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, itemRef(), NotificationType, PlanMissingPayload (+10 more)

### Community 30 - "project-board/screens.md"
Cohesion: 0.09
Nodes (19): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins) (+11 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (42): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+34 more)

### Community 32 - "Button"
Cohesion: 0.24
Nodes (15): ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription() (+7 more)

### Community 33 - "day-leaf.tsx"
Cohesion: 0.05
Nodes (61): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+53 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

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
Cohesion: 0.10
Nodes (21): dependencies, @base-ui/react@^1.9.0, better-auth@1.6.35, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+13 more)

### Community 42 - "@playwright/test"
Cohesion: 0.12
Nodes (14): @playwright/test, WEB_TEAM_SCHEDULE, ASHA_EMAIL, ASHA_PASSWORD, LEO_EMAIL, LEO_PASSWORD, PARTIAL_EOD_NOTE, RAVI_EMAIL (+6 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "AppError"
Cohesion: 0.09
Nodes (49): Notes, Super Admins (user's call, 2026-12-08), Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, Task 4.5: Status, assignee, cancel and un-cancel, main(), assertCan(), projectMembers (+41 more)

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
Cohesion: 0.11
Nodes (43): CreateWorkspaceForm(), DEFAULTS, TIMEZONE_OPTIONS, SuperAdminForm(), WorkspaceAdminsForm(), AddLeaveForm(), handleSubmit(), PART_LABELS (+35 more)

### Community 50 - "Dinacharya"
Cohesion: 0.10
Nodes (20): A typical day, Alerts, Commands, Contents, Contributing, Deployment, Dinacharya, Documentation (+12 more)

### Community 52 - "fixtures.ts"
Cohesion: 0.14
Nodes (20): addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, Db, DIGEST_PROJECT_KEY, DIGEST_TEAM_SCHEDULE, DIGEST_TEAM_SLUG, entryStatusFor() (+12 more)

### Community 53 - "Work items: screens"
Cohesion: 0.33
Nodes (6): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 54 - "Sprint 8: Leave and holidays"
Cohesion: 0.22
Nodes (9): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks (+1 more)

### Community 56 - "action.ts"
Cohesion: 0.13
Nodes (19): Task 2.2: Actor, session and actions, zod, ChangePasswordPage(), instant, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput (+11 more)

### Community 57 - "actions/users.ts"
Cohesion: 0.10
Nodes (21): handleSubmit(), handleSubmit(), handleSubmit(), handleSubmit(), addExistingUserAction, addExistingUserSchema, createUserAction, createUserSchema (+13 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "users-tab.tsx"
Cohesion: 0.09
Nodes (50): lucide-react, sonner, SuperAdminLine(), handleResetPassword(), SuperAdminRow, AdminRow(), handleResetPassword(), WsAdminRow (+42 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "admin/page.tsx"
Cohesion: 0.26
Nodes (17): AdminPage(), instant, SuperAdminsRoster(), WorkspaceAdminsRoster(), HolidaysTable(), MembersTable(), ProjectsTable(), TagsTable() (+9 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.10
Nodes (31): Task 3.2: Projects, handleSubmit(), handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField (+23 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 65 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow (+2 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "Users and auth: screens"
Cohesion: 0.33
Nodes (6): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+5 more)

### Community 71 - "session.ts"
Cohesion: 0.06
Nodes (58): instant, WorkspaceLayout(), instant, ProjectLayout(), instant, WorkItemDetailPage(), HolidaysPage(), instant (+50 more)

### Community 72 - "services/tags.ts"
Cohesion: 0.14
Nodes (12): ProjectTag, Db, findOrCreateTag(), isUniqueViolation(), MAX_TAGS_PER_ITEM, Tx, Db, DeleteTagInput (+4 more)

### Community 73 - "runDueChecks"
Cohesion: 0.15
Nodes (14): Acceptance criteria, Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction (+6 more)

### Community 74 - "dotenv"
Cohesion: 0.16
Nodes (8): dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, main(), parseAt(), root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "env.ts"
Cohesion: 0.21
Nodes (7): Task 1.2: Environment and logging, main(), register(), assertLocalDatabase(), LOCAL_HOSTNAMES, envSchema, parseEnv()

### Community 77 - "day.ts"
Cohesion: 0.10
Nodes (29): Task 8.1: Leave service, isMemberOn(), canSeeWholeBoard(), DayPlanSnapshot, EodState, eodState(), EodStateInput, LeavePart (+21 more)

### Community 78 - "Skeleton"
Cohesion: 0.09
Nodes (32): instant, LeavePage(), Loading(), BoardLoading(), ProjectLoading(), instant, ProjectPage(), WorkItemsLoading() (+24 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "services/holidays.ts"
Cohesion: 0.24
Nodes (8): AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, removeHolidayAction, removeHoliday()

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
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "validation/work-items.ts"
Cohesion: 0.18
Nodes (12): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, requiredTagsField, titleField (+4 more)

### Community 86 - "bell.tsx"
Cohesion: 0.13
Nodes (21): class-variance-authority@^0.7.1, class-variance-authority, formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem() (+13 more)

### Community 87 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

### Community 88 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 89 - "summary-table.tsx"
Cohesion: 0.26
Nodes (8): anyOf(), BoardSummary(), COLUMNS, compare(), SortKey, SummaryTable(), useSidewaysOverflow(), SummaryRow

### Community 90 - "actions/blockers.ts"
Cohesion: 0.24
Nodes (8): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema, resolveBlockerAction

### Community 91 - "Getting started"
Cohesion: 0.22
Nodes (9): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+1 more)

### Community 92 - "tick/route.ts"
Cohesion: 0.39
Nodes (5): POST(), isValidCronAuth(), sha256(), Env, env

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "member-row.tsx"
Cohesion: 0.17
Nodes (22): BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), ENTRY_STATUSES, EOD_STATES, memberAnchor() (+14 more)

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

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `useAction` to `Button`, `react`, `work-item-detail.tsx`, `Product`, `Button`, `Dinacharya`, `bell.tsx`, `Decisions and sources`, `pending.ts`, `users-tab.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `run-due-checks.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0673076923076923 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `run-due-checks.ts`, `db/index.ts`, `ok`, `authz.test.ts`, `services/day-plans.ts`, `server/seed-demo.ts`, `actions/workspaces.ts`, `queries/work-items.ts`, `day.ts`, `actions/tags.ts`, `board/page.tsx`, `action.ts`, `admin/page.tsx`, `actions/projects.ts`, `session.ts`, `services/tags.ts`, `day.ts`, `Skeleton`, `services/holidays.ts`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07726763717805152 - nodes in this community are weakly interconnected._
- **Why does `next` connect `next` to `react`, `work-item-detail.tsx`, `db/index.ts`, `queries/work-items.ts`, `useAction`, `app-header.tsx`, `pending.ts`, `board/page.tsx`, `day-leaf.tsx`, `package.json`, `dependencies`, `Button`, `action.ts`, `users-tab.tsx`, `admin/page.tsx`, `session.ts`, `Skeleton`, `app/layout.tsx`, `bell.tsx`, `summary-table.tsx`, `member-row.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.125 - nodes in this community are weakly interconnected._