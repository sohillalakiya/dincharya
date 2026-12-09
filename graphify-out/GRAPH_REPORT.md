# Graph Report - dinacharya  (2026-12-09)

## Corpus Check
- 387 files · ~236,643 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2377 nodes · 8322 edges · 108 communities (100 shown, 8 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 197 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `16dcba4c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- lucide-react
- services/work-items.ts
- work-item-detail.tsx
- db/index.ts
- Work items: functionality
- makeOrg
- time.ts
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- work-items-list.tsx
- server/seed-demo.ts
- actions/workspaces.ts
- Configuration and deploy
- Project board: functionality
- queries/work-items.ts
- services/leave.ts
- today.ts
- factories.ts
- useAction
- session.ts
- Tasks
- services/tags.ts
- Decisions and sources
- schema/index.ts
- pending.ts
- services/day-plans.ts
- board/page.tsx
- run-due-checks.ts
- project-board/screens.md
- Design System: Dinacharya
- work-item-detail.tsx
- Sprint 9: Scheduler and bell
- tick.yml
- lucide-react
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
- Tasks
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- AGENTS.md
- day-leaf.tsx
- Work items: screens
- Sprint 8: Leave and holidays
- blockers.test.ts
- result.ts
- Workspaces and projects: screens
- Sprint 7: Project board and 30-day summary
- users-tab.tsx
- Data model
- members.tsx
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
- use-action.ts
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- tick/route.ts
- day.ts
- PageContainer
- Product
- eod-form.tsx
- select.tsx
- Sprint 5: Daily plan
- Error handling
- app/layout.tsx
- Sprint 4: Work items and tags
- bell.tsx
- services/eod.ts
- projects/[key]/page.tsx
- Tasks
- actions/blockers.ts
- Getting started
- CLAUDE.md
- Implementation sprints
- member-row.tsx
- validation/work-items.ts
- Test levels
- Blockers: functionality
- Today (`/today`)
- Dinacharya: docs
- Authentication and permissions
- vercel.json
- better-auth
- logError
- Dinacharya: open issues and bugs
- Users and auth: screens
- Features
- Surface brief: Login (`/login`) and Change password (`/change-password`)

## God Nodes (most connected - your core abstractions)
1. `AppError` - 117 edges
2. `drizzle-orm` - 87 edges
3. `Button()` - 79 edges
4. `assertCan()` - 79 edges
5. `db` - 76 edges
6. `useAction()` - 75 edges
7. `ok()` - 72 edges
8. `vitest` - 71 edges
9. `makeOrg()` - 68 edges
10. `makeUser()` - 63 edges

## Surprising Connections (you probably didn't know these)
- `Your open items (user's call, 2026-12-08)` --references--> `listMyOpenItems()`  [INFERRED]
  docs/features/daily-plan-and-eod/functionality.md → src/server/queries/plannable.ts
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

## Communities (108 total, 8 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "lucide-react"
Cohesion: 0.07
Nodes (26): class-variance-authority@^0.7.1, @base-ui/react, class-variance-authority, cn, lucide-react, Pager(), changeSize(), hrefFor() (+18 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.09
Nodes (43): Task 4.5: Status, assignee, cancel and un-cancel, changeAssignee(), ASSIGNEE_NONE, workItemLink(), addNoteAction, cancelWorkItemAction, changeAssigneeAction, changeStatusAction (+35 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.19
Nodes (32): ResetPasswordDialog(), RaiseBlockerDialog(), handleSubmit(), NewItemDialog(), addToPlan(), create(), handleCreateOnly(), handleSubmit() (+24 more)

### Community 4 - "db/index.ts"
Cohesion: 0.13
Nodes (14): vitest, main(), auth, db, Env, env, Db, SeedInput (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (17): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+9 more)

### Community 6 - "makeOrg"
Cohesion: 0.17
Nodes (34): actorFor(), makeMember(), makeOrg(), makeProject(), makeUser(), makeWorkspace(), setup(), setup() (+26 more)

### Community 7 - "time.ts"
Cohesion: 0.18
Nodes (23): Test levels, Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 8.2: Holidays service, Task 9.3: `runDueChecks`, Action, Resource (+15 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.18
Nodes (11): Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call), Time helper (+3 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (35): adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm, leaveSubjectOutside (+27 more)

### Community 11 - "work-items-list.tsx"
Cohesion: 0.09
Nodes (36): TagInput(), addName(), isSelected(), TagLike, NotSubmittedBadge(), OverEstimateBadge(), PRIORITY_LABELS, PRIORITY_OPTIONS (+28 more)

### Community 12 - "server/seed-demo.ts"
Cohesion: 0.14
Nodes (28): Task 2.6: Workspaces, Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor() (+20 more)

### Community 13 - "actions/workspaces.ts"
Cohesion: 0.21
Nodes (8): handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, nameField, scheduleFields, timeSchema, UpdateWorkspaceInput

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "queries/work-items.ts"
Cohesion: 0.09
Nodes (32): Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), instant, WorkItemDetailPage(), instant, parseFilters(), toArray(), WorkItemsPage() (+24 more)

### Community 17 - "services/leave.ts"
Cohesion: 0.21
Nodes (12): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+4 more)

### Community 18 - "today.ts"
Cohesion: 0.11
Nodes (29): Notes, Task 7.2: Board day query, Likely bugs, Db, effectiveEntryStatus(), effectiveEodNote(), Db, getSuggestions() (+21 more)

### Community 19 - "factories.ts"
Cohesion: 0.11
Nodes (24): Testing, Task 4.2: Create with numbering, and notifications, planEntries, workItemNotes, Db, makeBlocker(), makeDayPlan(), makeEntry() (+16 more)

### Community 20 - "useAction"
Cohesion: 0.16
Nodes (30): capitalize(), daysText(), EntriesList(), move(), EntryRow(), saveNote(), ErrorAlert(), ItemCode() (+22 more)

### Community 21 - "session.ts"
Cohesion: 0.11
Nodes (18): createDb(), holidays, Db, Db, Db, SwitcherProject, Db, WorkspaceMemberProject (+10 more)

### Community 22 - "Tasks"
Cohesion: 0.08
Nodes (22): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+14 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.10
Nodes (33): Task 4.6: Edit and delete, Task 4.8: Tags, isValidTagName(), normalizeTagName(), pickTagColor(), TagColor, updateWorkItemAction, Db (+25 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "schema/index.ts"
Cohesion: 0.09
Nodes (35): drizzle-orm, AppLayout(), instant, NotificationType, account, session, user, verification (+27 more)

### Community 26 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 27 - "services/day-plans.ts"
Cohesion: 0.07
Nodes (50): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema (+42 more)

### Community 28 - "board/page.tsx"
Cohesion: 0.14
Nodes (33): AppError(), MyLeaveList(), BoardPage(), instant, toArray(), anyOf(), BoardSummary(), NotFound() (+25 more)

### Community 29 - "run-due-checks.ts"
Cohesion: 0.18
Nodes (19): leadRecipients(), buildDigest(), getEligibleMembers(), alreadyRan(), assertValidTimezone(), CheckKind, claimCheck(), Db (+11 more)

### Community 30 - "project-board/screens.md"
Cohesion: 0.15
Nodes (10): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins) (+2 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (42): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+34 more)

### Community 32 - "work-item-detail.tsx"
Cohesion: 0.11
Nodes (36): BlockerList(), BlockerRowView(), ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel() (+28 more)

### Community 33 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "lucide-react"
Cohesion: 0.17
Nodes (14): AppHeader(), HeaderUser, initials(), useVisitCounter(), RowMenu(), DropdownMenu(), DropdownMenuContent(), DropdownMenuGroup() (+6 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.09
Nodes (30): eslintConfig, devDependencies, eslint@^10, eslint-config-next@16.5.0, @playwright/test@1.65.2, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15 (+22 more)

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
Nodes (20): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0 (+12 more)

### Community 42 - "@playwright/test"
Cohesion: 0.08
Nodes (34): @playwright/test, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD, Db (+26 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "services/users.ts"
Cohesion: 0.10
Nodes (47): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), addExistingUserSchema, createUserSchema, createWsAdminSchema, grantSuperAdminSchema, removeFromWorkspaceSchema (+39 more)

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
Nodes (36): react, CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, AddLeaveForm(), handleSubmit(), LeaveRow() (+28 more)

### Community 50 - "Dinacharya"
Cohesion: 0.13
Nodes (15): A typical day, Alerts, Commands, Contents, Contributing, Deployment, Dinacharya, Documentation (+7 more)

### Community 52 - "day-leaf.tsx"
Cohesion: 0.06
Nodes (64): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+56 more)

### Community 53 - "Work items: screens"
Cohesion: 0.33
Nodes (6): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 54 - "Sprint 8: Leave and holidays"
Cohesion: 0.22
Nodes (9): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks (+1 more)

### Community 55 - "blockers.test.ts"
Cohesion: 0.25
Nodes (6): Task 9.1: Bell, blockers, notifications, Db, markAllRead(), markRead()

### Community 56 - "result.ts"
Cohesion: 0.11
Nodes (24): Task 2.2: Actor, session and actions, zod, ChangePasswordPage(), instant, AddHolidayInput, addHolidaySchema, dateField, nameField (+16 more)

### Community 57 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "users-tab.tsx"
Cohesion: 0.09
Nodes (50): sonner, SuperAdminForm(), handleSubmit(), SuperAdminLine(), handleResetPassword(), SuperAdminRow, AdminRow(), handleResetPassword() (+42 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "members.tsx"
Cohesion: 0.12
Nodes (40): HolidayRowView(), HolidaysTable(), MemberRow(), MembersTable(), ProjectRowView(), handleRename(), ProjectsTable(), COLOR_NAMES (+32 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.12
Nodes (26): Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema (+18 more)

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
Cohesion: 0.13
Nodes (15): Acceptance criteria, Account creation, Changing your own name (user's call, 2026-12-08), Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules (+7 more)

### Community 71 - "session.ts"
Cohesion: 0.07
Nodes (47): nextConfig, next, AdminPage(), instant, SuperAdminsRoster(), WorkspaceAdminsRoster(), instant, LeavePage() (+39 more)

### Community 72 - "use-action.ts"
Cohesion: 0.39
Nodes (6): ChangePasswordForm(), handleSubmit(), errorMessage(), RunOptions, run(), changePassword

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.16
Nodes (8): dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, main(), parseAt(), root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.17
Nodes (12): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+4 more)

### Community 76 - "tick/route.ts"
Cohesion: 0.60
Nodes (3): POST(), isValidCronAuth(), sha256()

### Community 77 - "day.ts"
Cohesion: 0.09
Nodes (38): Task 8.1: Leave service, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), loadHolidaySet(), isMemberOn(), BoardDay, BoardTag, Db (+30 more)

### Community 78 - "PageContainer"
Cohesion: 0.14
Nodes (22): Loading(), BoardLoading(), ProjectLoading(), instant, ProjectPage(), WorkItemsLoading(), Loading(), SectionSkeleton() (+14 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "eod-form.tsx"
Cohesion: 0.21
Nodes (15): EodForm(), handleSubmit(), rowFor(), showFieldErrors(), EodRow(), EodStatus, initialRow(), initialStatus() (+7 more)

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Sprint 5: Daily plan"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow (+2 more)

### Community 83 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 84 - "app/layout.tsx"
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 86 - "bell.tsx"
Cohesion: 0.06
Nodes (47): GET(), fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem() (+39 more)

### Community 87 - "services/eod.ts"
Cohesion: 0.20
Nodes (13): estimateDays, isOverEstimate(), EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, submitEodAction (+5 more)

### Community 88 - "projects/[key]/page.tsx"
Cohesion: 0.39
Nodes (7): AddMemberForm(), handleSubmit(), instant, ProjectMembersPage(), addProjectMemberAction, listProjectMemberCandidates(), listProjectMembers()

### Community 89 - "Tasks"
Cohesion: 0.33
Nodes (6): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 90 - "actions/blockers.ts"
Cohesion: 0.28
Nodes (7): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema

### Community 91 - "Getting started"
Cohesion: 0.22
Nodes (9): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+1 more)

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "member-row.tsx"
Cohesion: 0.18
Nodes (21): BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), ENTRY_STATUSES, EOD_STATES, memberAnchor() (+13 more)

### Community 95 - "validation/work-items.ts"
Cohesion: 0.18
Nodes (12): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, requiredTagsField, titleField (+4 more)

### Community 96 - "Test levels"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification (future work), Testing

### Community 97 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 99 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 100 - "Authentication and permissions"
Cohesion: 0.40
Nodes (5): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles

### Community 103 - "better-auth"
Cohesion: 0.20
Nodes (6): better-auth@1.6.35, better-auth, GET, POST, authClient, config

### Community 105 - "logError"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Running the scheduler locally, logError(), logInfo(), serializeError(), runDueChecks()

### Community 107 - "Dinacharya: open issues and bugs"
Cohesion: 0.40
Nodes (4): Decisions needed, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping

### Community 109 - "Users and auth: screens"
Cohesion: 0.29
Nodes (7): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, `/profile`: your own details (user's call, 2026-12-08), Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 112 - "Features"
Cohesion: 0.40
Nodes (5): Features, For every member, For project leads, For the Super Admin, For workspace admins

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `useAction` to `work-item-detail.tsx`, `work-item-detail.tsx`, `session.ts`, `projects/[key]/page.tsx`, `use-action.ts`, `work-items-list.tsx`, `Product`, `eod-form.tsx`, `Button`, `Dinacharya`, `bell.tsx`, `Decisions and sources`, `pending.ts`, `users-tab.tsx`, `members.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `lucide-react` be split into smaller, more focused modules?**
  _Cohesion score 0.06826241134751773 - nodes in this community are weakly interconnected._
- **Why does `Dinacharya` connect `Dinacharya` to `Features`, `Getting started`, `overview.md`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09485815602836879 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `schema/index.ts` to `services/work-items.ts`, `db/index.ts`, `makeOrg`, `server/seed-demo.ts`, `queries/work-items.ts`, `services/leave.ts`, `today.ts`, `factories.ts`, `session.ts`, `services/tags.ts`, `services/day-plans.ts`, `board/page.tsx`, `run-due-checks.ts`, `package.json`, `dependencies`, `@playwright/test`, `services/users.ts`, `blockers.test.ts`, `result.ts`, `actions/projects.ts`, `session.ts`, `dotenv`, `day.ts`, `bell.tsx`, `services/eod.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13107822410147993 - nodes in this community are weakly interconnected._