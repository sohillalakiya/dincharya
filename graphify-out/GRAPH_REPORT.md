# Graph Report - dinacharya  (2026-12-06)

## Corpus Check
- 362 files · ~198,504 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2220 nodes · 7476 edges · 114 communities (103 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 170 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a2f79132`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db/index.ts
- schema/index.ts
- Button
- Daily plan and EOD: functionality
- Work items: functionality
- server/seed-demo.ts
- run-due-checks.test.ts
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- run-due-checks.ts
- work-item-detail.tsx
- today.ts
- Configuration and deploy
- Project board: functionality
- env.ts
- p/[key]/page.tsx
- queries/work-items.ts
- time.ts
- Button
- board/page.tsx
- services/workspaces.ts
- services/tags.ts
- Decisions and sources
- Tasks
- summary.ts
- Users and auth: screens
- result.ts
- Sprint 9: Scheduler and bell
- item-picker.tsx
- Design System: Dinacharya
- services/day-plans.ts
- validation/work-items.ts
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
- react
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- AGENTS.md
- Tasks
- Getting started
- Error handling
- Implementation sprints
- next
- work-items-list.tsx
- Sprint 7: Project board and 30-day summary
- tick/route.ts
- Data model
- members.tsx
- actions/projects.ts
- Operations (pilot)
- Blockers: functionality
- button.tsx
- Architecture overview
- pending.ts
- overview.md
- Notifications: functionality
- Users and auth: functionality
- services/work-items.ts
- Tasks
- Leave and holidays: functionality
- dotenv
- tag-input.tsx
- tabs.tsx
- Actor
- removeEntry
- Product
- ok
- select.tsx
- Dinacharya: docs
- Sprint 3: Workspace settings and memberships
- app/layout.tsx
- addEntry
- `/today`: the member's home page
- services/eod.ts
- blockers/screens.md
- services/users.ts
- Sprint 8: Leave and holidays
- utils.ts
- db/index.ts
- Work items: screens
- member-row.tsx
- button.tsx
- Features
- Testing
- Today (`/today`)
- WorkItemFilters
- proxy.ts
- Workspaces and projects: screens
- vercel.json
- Sprint 5: Daily plan
- Leave and holidays: screens
- Authentication and permissions
- eslint.config.mjs
- useNotifications
- Notifications: screens
- logError
- resetPasswordAction
- createAndPlanWorkItem
- createWorkItemAction
- Surface brief: Login (`/login`) and Change password (`/change-password`)

## God Nodes (most connected - your core abstractions)
1. `AppError` - 115 edges
2. `drizzle-orm` - 81 edges
3. `assertCan()` - 75 edges
4. `Button()` - 72 edges
5. `db` - 71 edges
6. `ok()` - 69 edges
7. `vitest` - 65 edges
8. `useAction()` - 64 edges
9. `makeOrg()` - 60 edges
10. `makeUser()` - 56 edges

## Surprising Connections (you probably didn't know these)
- `Task 4.6: Edit and delete` --references--> `updateWorkItem()`  [INFERRED]
  docs/sprints/sprint-04-work-items-and-tags.md → src/server/services/work-items.ts
- `Roles and permissions` --references--> `can()`  [INFERRED]
  README.md → src/server/authz.ts
- `Contributing` --references--> `useAction()`  [INFERRED]
  README.md → src/lib/use-action.ts
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 6.4: Blockers` --references--> `leadRecipients()`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/notify.ts

## Import Cycles
- None detected.

## Communities (114 total, 11 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.17
Nodes (37): vitest, db, actorFor(), APP_AND_AUTH_TABLES, resetDb(), makeMember(), makeOrg(), makeProject() (+29 more)

### Community 2 - "schema/index.ts"
Cohesion: 0.10
Nodes (32): drizzle-orm, user, dayPlans, planEntryStatusEnum, holidays, leavePartEnum, leaves, notifications (+24 more)

### Community 3 - "Button"
Cohesion: 0.25
Nodes (21): ResetPasswordDialog(), RaiseBlockerDialog(), handleSubmit(), NewItemDialog(), TYPE_OPTIONS, Dialog(), DialogClose(), DialogContent() (+13 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "server/seed-demo.ts"
Cohesion: 0.18
Nodes (26): Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+18 more)

### Community 7 - "run-due-checks.test.ts"
Cohesion: 0.11
Nodes (27): Testing, Task 4.2: Create with numbering, and notifications, blockers, planEntries, workItemNotes, workItems, workItemTags, Db (+19 more)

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
Cohesion: 0.08
Nodes (43): main(), parseAt(), DigestSections(), memberLink(), ItemRef(), Section(), effectiveEodNote(), boardLink() (+35 more)

### Community 12 - "work-item-detail.tsx"
Cohesion: 0.14
Nodes (27): humanize(), daysLabel(), EOD_TONE, ErrorAlert(), Section(), WorkItemActions(), WorkItemAddNote(), WorkItemDailyLog() (+19 more)

### Community 13 - "today.ts"
Cohesion: 0.17
Nodes (19): Task 6.1: Submit and edit EOD, isOverEstimate(), Db, getSuggestions(), loadProjectForSearch(), searchPlannableItems(), todaysPlannedItemIds(), Db (+11 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.17
Nodes (12): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+4 more)

### Community 16 - "env.ts"
Cohesion: 0.17
Nodes (9): Task 1.2: Environment and logging, main(), register(), assertLocalDatabase(), LOCAL_HOSTNAMES, Env, env, envSchema (+1 more)

### Community 17 - "p/[key]/page.tsx"
Cohesion: 0.07
Nodes (41): instant, LeavePage(), Loading(), BoardLoading(), ProjectLoading(), instant, ProjectPage(), WorkItemsLoading() (+33 more)

### Community 18 - "queries/work-items.ts"
Cohesion: 0.10
Nodes (23): instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemsTitle(), assertProjectManage(), Db, listProjectMemberCandidates() (+15 more)

### Community 19 - "time.ts"
Cohesion: 0.16
Nodes (25): Shared names, Task 5.1: Today view, Task 8.2: Holidays service, Task 9.3: `runDueChecks`, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), getBoardDay(), getHolidaySet() (+17 more)

### Community 20 - "Button"
Cohesion: 0.28
Nodes (11): AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader(), AlertDialogOverlay() (+3 more)

### Community 21 - "board/page.tsx"
Cohesion: 0.16
Nodes (16): Task 8.1: Leave service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks, BoardPage(), instant, toArray(), anyOf() (+8 more)

### Community 22 - "services/workspaces.ts"
Cohesion: 0.13
Nodes (17): Task 2.6: Workspaces, handleSubmit(), handleSubmit(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema (+9 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.10
Nodes (32): Task 4.8: Tags, handleRename(), isValidTagName(), normalizeTagName(), TagColor, deleteTagAction, recolorTagAction, renameTagAction (+24 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 26 - "summary.ts"
Cohesion: 0.08
Nodes (32): Task 7.2: Board day query, Db, effectiveEntryStatus(), loadHolidaySet(), isMemberOn(), BoardDay, BoardTag, Db (+24 more)

### Community 27 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 28 - "result.ts"
Cohesion: 0.14
Nodes (20): Task 2.2: Actor, session and actions, zod, defineAction(), addExistingUserSchema, createUserSchema, createWsAdminSchema, removeFromWorkspaceSchema, resetPasswordSchema (+12 more)

### Community 29 - "Sprint 9: Scheduler and bell"
Cohesion: 0.12
Nodes (18): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.1: Bell, Task 9.2: Eligible members and digest builder (+10 more)

### Community 30 - "item-picker.tsx"
Cohesion: 0.20
Nodes (23): capitalize(), daysText(), EntriesList(), move(), EntryRow(), saveNote(), ErrorAlert(), ItemCode() (+15 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (41): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+33 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.10
Nodes (32): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput (+24 more)

### Community 33 - "validation/work-items.ts"
Cohesion: 0.20
Nodes (10): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, titleField, typeField, UpdateWorkItemInput (+2 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.09
Nodes (27): devDependencies, dotenv@18.0.10, drizzle-kit@0.31.11, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15, @types/node@^20, @types/pg@8.23.1 (+19 more)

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
Nodes (20): dependencies, @base-ui/react@^1.9.0, better-auth@1.6.35, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+12 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.08
Nodes (31): @playwright/test@1.65.2, @playwright/test, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD (+23 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "users-tab.tsx"
Cohesion: 0.14
Nodes (19): instant, ProjectsPage(), instant, UsersPage(), AddExistingUserForm(), handleSubmit(), CreateUserForm(), handleSubmit() (+11 more)

### Community 45 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 46 - "react"
Cohesion: 0.18
Nodes (15): ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, PasswordInput(), InputGroup(), InputGroupAddon(), inputGroupAddonVariants (+7 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Button"
Cohesion: 0.09
Nodes (56): react, CreateWorkspaceForm(), handleNameChange(), DEFAULTS, TIMEZONE_OPTIONS, WorkspaceAdminsForm(), handleSubmit(), AddLeaveForm() (+48 more)

### Community 50 - "Dinacharya"
Cohesion: 0.13
Nodes (15): A typical day, Alerts, Commands, Contents, Contributing, Deployment, Dinacharya, Documentation (+7 more)

### Community 52 - "Tasks"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+5 more)

### Community 53 - "Getting started"
Cohesion: 0.22
Nodes (9): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+1 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 56 - "next"
Cohesion: 0.12
Nodes (16): nextConfig, lucide-react, next, instant, ProjectMembersPage(), RoleTag(), StatusText(), instant (+8 more)

### Community 57 - "work-items-list.tsx"
Cohesion: 0.12
Nodes (27): OverEstimateBadge(), PRIORITY_LABELS, PRIORITY_OPTIONS, PRIORITY_TONE, PriorityBadge(), STATUS_LABELS, STATUS_OPTIONS, STATUS_TONE (+19 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "tick/route.ts"
Cohesion: 0.60
Nodes (3): POST(), isValidCronAuth(), sha256()

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "members.tsx"
Cohesion: 0.15
Nodes (39): AdminPage(), instant, MyLeaveList(), HolidayRowView(), HolidaysTable(), MembersTable(), ProjectsTable(), COLOR_NAMES (+31 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.09
Nodes (36): Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema (+28 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 64 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 65 - "button.tsx"
Cohesion: 0.09
Nodes (34): AdminRow(), WorkspaceAdminsRoster(), WsAdminRow, MemberRow(), ProjectRowView(), handleRename(), TagRowView(), MemberRow() (+26 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 69 - "Notifications: functionality"
Cohesion: 0.25
Nodes (8): Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call), Who is checked

### Community 70 - "Users and auth: functionality"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+5 more)

### Community 71 - "services/work-items.ts"
Cohesion: 0.10
Nodes (48): Task 4.5: Status, assignee, cancel and un-cancel, workItemLink(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput (+40 more)

### Community 72 - "Tasks"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+4 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.15
Nodes (7): dotenv, pg, main(), nextTickAt(), globalSetup(), root, root

### Community 75 - "tag-input.tsx"
Cohesion: 0.40
Nodes (3): TagInput(), TagLike, searchTagsAction

### Community 77 - "Actor"
Cohesion: 0.20
Nodes (13): Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), instant, WorkItemDetailPage(), can(), getProjectByKey(), getWorkItemDetail(), ProjectRef (+5 more)

### Community 78 - "removeEntry"
Cohesion: 0.40
Nodes (5): Task 5.2: Plan entries, removeEntryAction, loadDayPlanForActor(), removeEntry(), reorderEntries()

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "ok"
Cohesion: 0.19
Nodes (13): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+5 more)

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 83 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 84 - "app/layout.tsx"
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "addEntry"
Cohesion: 0.18
Nodes (16): Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, markNoWorkAction, submitPlanAction, undoNoWorkAction (+8 more)

### Community 86 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 87 - "services/eod.ts"
Cohesion: 0.22
Nodes (10): estimateDays, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, Db, fieldError() (+2 more)

### Community 88 - "blockers/screens.md"
Cohesion: 0.40
Nodes (4): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries)

### Community 89 - "services/users.ts"
Cohesion: 0.09
Nodes (27): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, better-auth, main(), GET, POST, changePasswordSchema, auth (+19 more)

### Community 90 - "Sprint 8: Leave and holidays"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Test plan

### Community 91 - "utils.ts"
Cohesion: 0.06
Nodes (50): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+42 more)

### Community 92 - "db/index.ts"
Cohesion: 0.09
Nodes (30): main(), GET(), AppLayout(), instant, instant, WorkspaceLayout(), instant, ProjectLayout() (+22 more)

### Community 93 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 94 - "member-row.tsx"
Cohesion: 0.17
Nodes (20): BlockerList(), BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), ENTRY_STATUSES, EOD_STATES (+12 more)

### Community 95 - "button.tsx"
Cohesion: 0.08
Nodes (28): @base-ui/react, class-variance-authority, cn, AppError(), NotFound(), formatTime(), ICONS, NotificationBell() (+20 more)

### Community 96 - "Features"
Cohesion: 0.40
Nodes (5): Features, For every member, For project leads, For the Super Admin, For workspace admins

### Community 97 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 99 - "WorkItemFilters"
Cohesion: 0.67
Nodes (4): FilterChip(), WorkItemFilters(), setParam(), toggleTag()

### Community 101 - "Workspaces and projects: screens"
Cohesion: 0.33
Nodes (6): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 103 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

### Community 104 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 105 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 106 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 107 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

### Community 109 - "logError"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Running the scheduler locally, logError(), logInfo(), serializeError(), runDueChecks()

### Community 110 - "resetPasswordAction"
Cohesion: 0.67
Nodes (3): handleResetPassword(), handleReset(), resetPasswordAction

### Community 111 - "createAndPlanWorkItem"
Cohesion: 0.67
Nodes (3): handleSubmit(), createAndPlanWorkItemAction, createAndPlanWorkItem()

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `Button` to `button.tsx`, `Button`, `pending.ts`, `users-tab.tsx`, `work-item-detail.tsx`, `react`, `Product`, `Dinacharya`, `Button`, `item-picker.tsx`, `Decisions and sources`, `work-items-list.tsx`, `next`, `members.tsx`, `button.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.097) - this node is a cross-community bridge._
- **Should `schema/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10014513788098693 - nodes in this community are weakly interconnected._
- **Why does `Dinacharya` connect `Dinacharya` to `Features`, `overview.md`, `Getting started`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `runDueChecks()` connect `logError` to `Testing`, `server/seed-demo.ts`, `run-due-checks.test.ts`, `Leave and holidays: functionality`, `Scheduler: `runDueChecks(now)` and the tick`, `run-due-checks.ts`, `Configuration and deploy`, `time.ts`, `Implementation sprints`, `Sprint 8: Leave and holidays`, `tick/route.ts`, `Sprint 9: Scheduler and bell`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `Work items: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `run-due-checks.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10512820512820513 - nodes in this community are weakly interconnected._