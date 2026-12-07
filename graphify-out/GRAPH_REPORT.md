# Graph Report - dinacharya  (2026-12-07)

## Corpus Check
- 363 files · ~201,301 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2226 nodes · 7544 edges · 103 communities (95 shown, 8 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 170 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f8fca2a6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- makeOrg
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
- services/leave.ts
- Configuration and deploy
- Project board: functionality
- session.ts
- PageContainer
- queries/work-items.ts
- today.ts
- use-action.ts
- factories.ts
- services/workspaces.ts
- services/tags.ts
- Decisions and sources
- Tasks
- summary.test.ts
- Users and auth: screens
- result.ts
- Sprint 9: Scheduler and bell
- item-picker.tsx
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
- notifications.test.ts
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- AGENTS.md
- react
- services/users.ts
- Error handling
- Implementation sprints
- db
- work-items-list.tsx
- Sprint 7: Project board and 30-day summary
- actions/day-plans.ts
- Data model
- members.tsx
- actions/projects.ts
- Operations (pilot)
- summary-table.tsx
- button.tsx
- Architecture overview
- pending.ts
- overview.md
- Notifications: functionality
- Users and auth: functionality
- AppError
- Sprint 6: EOD, day lock and blockers
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- Sprint 4: Work items and tags
- day.ts
- Sprint 5: Daily plan
- Product
- ok
- select.tsx
- Dinacharya: docs
- scripts/seed-demo.ts
- app/layout.tsx
- addEntry
- work-items/functionality.md
- tick-loop.ts
- Surface brief: Project board (`/w/[ws]/p/[key]/board`)
- db/index.ts
- runDueChecks
- day-leaf.tsx
- next
- Work items: screens
- member-row.tsx
- bell.tsx
- Testing
- Today (`/today`)
- Workspaces and projects: screens
- vercel.json
- Leave and holidays: screens
- Authentication and permissions
- Surface brief: Login (`/login`) and Change password (`/change-password`)

## God Nodes (most connected - your core abstractions)
1. `AppError` - 115 edges
2. `drizzle-orm` - 81 edges
3. `assertCan()` - 75 edges
4. `Button()` - 72 edges
5. `db` - 71 edges
6. `ok()` - 69 edges
7. `useAction()` - 66 edges
8. `vitest` - 65 edges
9. `makeOrg()` - 60 edges
10. `makeUser()` - 56 edges

## Surprising Connections (you probably didn't know these)
- `Agent's calls` --references--> `useAction()`  [INFERRED]
  docs/architecture/decisions.md → src/lib/use-action.ts
- `System shape` --references--> `can()`  [INFERRED]
  docs/architecture/overview.md → src/server/authz.ts
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Roles and permissions` --references--> `can()`  [INFERRED]
  README.md → src/server/authz.ts
- `Task 6.4: Blockers` --references--> `leadRecipients()`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/notify.ts

## Import Cycles
- None detected.

## Communities (103 total, 8 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "makeOrg"
Cohesion: 0.21
Nodes (33): makeMember(), makeOrg(), makeProject(), makeUser(), makeWorkspace(), setup(), setup(), setup() (+25 more)

### Community 2 - "schema/index.ts"
Cohesion: 0.09
Nodes (37): drizzle-orm, AppLayout(), instant, user, dayPlans, planEntryStatusEnum, holidays, leavePartEnum (+29 more)

### Community 3 - "Button"
Cohesion: 0.27
Nodes (22): ResetPasswordDialog(), RaiseBlockerDialog(), handleSubmit(), NewItemDialog(), Button(), Dialog(), DialogClose(), DialogContent() (+14 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "server/seed-demo.ts"
Cohesion: 0.19
Nodes (19): addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant(), nextMonday() (+11 more)

### Community 7 - "run-due-checks.test.ts"
Cohesion: 0.20
Nodes (6): JOINED, THU_0115, THU_0315, WED_1115, WED_1915, WED_2315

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
Nodes (43): main(), parseAt(), DigestSections(), memberLink(), ItemRef(), Section(), boardLink(), DigestMember (+35 more)

### Community 12 - "work-item-detail.tsx"
Cohesion: 0.11
Nodes (39): ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription() (+31 more)

### Community 13 - "services/leave.ts"
Cohesion: 0.15
Nodes (17): instant, LeavePage(), RuledSection(), AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput (+9 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "session.ts"
Cohesion: 0.14
Nodes (21): instant, WorkItemDetailPage(), can(), createDb(), Db, HolidayRow, Db, searchUsersToAdd() (+13 more)

### Community 17 - "PageContainer"
Cohesion: 0.14
Nodes (22): Loading(), BoardLoading(), ProjectLoading(), instant, ProjectPage(), WorkItemsLoading(), Loading(), SectionSkeleton() (+14 more)

### Community 18 - "queries/work-items.ts"
Cohesion: 0.07
Nodes (39): instant, parseFilters(), toArray(), WorkItemsPage(), instant, ProjectMembersPage(), WorkItemsTally(), WorkItemsTitle() (+31 more)

### Community 19 - "today.ts"
Cohesion: 0.14
Nodes (35): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, estimateDays, isOverEstimate(), getBoardDay(), buildDateRange() (+27 more)

### Community 20 - "use-action.ts"
Cohesion: 0.33
Nodes (7): sonner, ChangePasswordForm(), handleSubmit(), errorMessage(), RunOptions, run(), changePassword

### Community 21 - "factories.ts"
Cohesion: 0.16
Nodes (16): Testing, Task 4.2: Create with numbering, and notifications, planEntries, workItemNotes, Db, makeBlocker(), makeDayPlan(), makeEntry() (+8 more)

### Community 22 - "services/workspaces.ts"
Cohesion: 0.08
Nodes (30): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+22 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.12
Nodes (30): Task 4.8: Tags, isValidTagName(), normalizeTagName(), TAG_COLORS, TagColor, Db, distinctTagNames(), findOrCreateTag() (+22 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 26 - "summary.test.ts"
Cohesion: 0.18
Nodes (8): addDays(), SummaryDateInfo, summaryDates(), SummaryInput, summaryRange(), HOLIDAYS, JOINED_NOV_9, ws

### Community 27 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 28 - "result.ts"
Cohesion: 0.11
Nodes (24): Task 2.2: Actor, session and actions, zod, ChangePasswordPage(), instant, descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema (+16 more)

### Community 29 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 30 - "item-picker.tsx"
Cohesion: 0.17
Nodes (25): capitalize(), daysText(), EntriesList(), move(), EntryRow(), saveNote(), ErrorAlert(), ItemCode() (+17 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (41): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+33 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.10
Nodes (24): AddEntryInput, addEntrySchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput, markNoWorkSchema, RemoveEntryInput (+16 more)

### Community 33 - "utils.ts"
Cohesion: 0.16
Nodes (19): date-fns, @date-fns/tz, AuthLayout(), SignInLeaf(), TodayLeaf(), BackButton(), BoardDateline(), DueRow() (+11 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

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
Cohesion: 0.11
Nodes (19): dependencies, @base-ui/react@^1.9.0, better-auth@1.6.35, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4 (+11 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.08
Nodes (32): @playwright/test, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD, Db (+24 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "users-tab.tsx"
Cohesion: 0.12
Nodes (33): AdminRow(), handleResetPassword(), WorkspaceAdminsForm(), handleSubmit(), WsAdminRow, AddMemberForm(), handleSubmit(), CreateProjectForm() (+25 more)

### Community 45 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 46 - "notifications.test.ts"
Cohesion: 0.27
Nodes (7): Task 9.1: Bell, GET(), Db, listNotifications(), Db, markAllRead(), markRead()

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Button"
Cohesion: 0.10
Nodes (40): CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, AddLeaveForm(), handleSubmit(), AddHolidayForm(), ScheduleForm() (+32 more)

### Community 50 - "Dinacharya"
Cohesion: 0.07
Nodes (30): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, A typical day, Alerts (+22 more)

### Community 52 - "react"
Cohesion: 0.08
Nodes (20): @base-ui/react, class-variance-authority, cn, react, LoginPage(), PasswordInput(), Field(), FieldLabel() (+12 more)

### Community 53 - "services/users.ts"
Cohesion: 0.09
Nodes (39): Task 2.7: Memberships and workspace admins, Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.1: Users tab, Task 3.3: Project members and leads (+31 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 56 - "db"
Cohesion: 0.25
Nodes (9): vitest, db, blockers, removeProjectMember(), loadActor(), actorFor(), APP_AND_AUTH_TABLES, resetDb() (+1 more)

### Community 57 - "work-items-list.tsx"
Cohesion: 0.09
Nodes (33): TagInput(), TagLike, Badge(), badgeVariants, OverEstimateBadge(), PRIORITY_LABELS, PRIORITY_OPTIONS, PRIORITY_TONE (+25 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Test plan

### Community 59 - "actions/day-plans.ts"
Cohesion: 0.20
Nodes (13): handleSubmit(), addEntryActionSchema, createAndPlanWorkItemActionSchema, removeEntryActionSchema, submitPlanActionSchema, createAndPlanWorkItemAction, removeEntryAction, setEntryDoneAction (+5 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "members.tsx"
Cohesion: 0.16
Nodes (41): AdminPage(), instant, WorkspaceAdminsRoster(), AppError(), LeaveRow(), MyLeaveList(), PART_LABELS, HolidayRowView() (+33 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.14
Nodes (23): Task 3.2: Projects, AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField, ProjectIdInput (+15 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 64 - "summary-table.tsx"
Cohesion: 0.26
Nodes (8): anyOf(), BoardSummary(), COLUMNS, compare(), SortKey, SummaryTable(), useSidewaysOverflow(), SummaryRow

### Community 65 - "button.tsx"
Cohesion: 0.10
Nodes (29): lucide-react, TagRowView(), handleRename(), MemberRow(), ProjectList(), RoleTag(), StatusText(), AppHeader() (+21 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 68 - "overview.md"
Cohesion: 0.22
Nodes (3): Header bell (every page), Notifications: screens, Features

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+5 more)

### Community 71 - "AppError"
Cohesion: 0.07
Nodes (57): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.5: Status, assignee, cancel and un-cancel, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks (+49 more)

### Community 72 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.16
Nodes (8): pg@8.23.1, dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, pg, root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 76 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 77 - "day.ts"
Cohesion: 0.07
Nodes (37): Task 7.1: Member states, Task 7.2: Board day query, Task 7.3: Day tab UI, Task 7.4: Summary calculation, Task 7.5: Summary tab UI, Task 7.6: Demo seed and end-to-end flow, Tasks, Direction contract (+29 more)

### Community 78 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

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
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 83 - "scripts/seed-demo.ts"
Cohesion: 0.53
Nodes (3): main(), assertLocalDatabase(), LOCAL_HOSTNAMES

### Community 84 - "app/layout.tsx"
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "addEntry"
Cohesion: 0.15
Nodes (19): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, markNoWorkAction, submitPlanAction (+11 more)

### Community 86 - "work-items/functionality.md"
Cohesion: 0.14
Nodes (10): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+2 more)

### Community 89 - "db/index.ts"
Cohesion: 0.08
Nodes (22): Task 1.2: Environment and logging, better-auth, main(), GET, POST, POST(), register(), changePasswordSchema (+14 more)

### Community 90 - "runDueChecks"
Cohesion: 0.12
Nodes (17): Test levels, Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service (+9 more)

### Community 91 - "day-leaf.tsx"
Cohesion: 0.10
Nodes (32): instant, TodayPage(), MemberRow(), BlockerList(), BlockerRowView(), DayLeaf(), eodLine(), LEAVE_TEXT (+24 more)

### Community 92 - "next"
Cohesion: 0.07
Nodes (28): nextConfig, next, instant, WorkspaceLayout(), instant, ProjectLayout(), HolidaysPage(), instant (+20 more)

### Community 93 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 94 - "member-row.tsx"
Cohesion: 0.15
Nodes (29): BoardPage(), instant, toArray(), BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow() (+21 more)

### Community 95 - "bell.tsx"
Cohesion: 0.13
Nodes (22): fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), useNotifications() (+14 more)

### Community 97 - "Testing"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification (future work), Testing

### Community 101 - "Workspaces and projects: screens"
Cohesion: 0.33
Nodes (6): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 104 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 105 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `work-item-detail.tsx` to `button.tsx`, `Button`, `pending.ts`, `users-tab.tsx`, `Product`, `Button`, `Dinacharya`, `use-action.ts`, `item-picker.tsx`, `Decisions and sources`, `work-items-list.tsx`, `day-leaf.tsx`, `members.tsx`, `bell.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `schema/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08926553672316384 - nodes in this community are weakly interconnected._
- **Why does `Dinacharya` connect `Dinacharya` to `overview.md`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `Contributing` connect `Dinacharya` to `work-item-detail.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Should `Work items: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `Sprint 10: Pilot deploy` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._