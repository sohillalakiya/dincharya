# Graph Report - dinacharya  (2026-12-05)

## Corpus Check
- 345 files · ~176,902 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2091 nodes · 7170 edges · 95 communities (90 shown, 5 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 163 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a5c8c5e7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db/index.ts
- users-tab.tsx
- queries/projects.ts
- Daily plan and EOD: functionality
- Work items: functionality
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- services/leave.ts
- ConfirmAction
- workspace-admins.tsx
- Configuration and deploy
- Project board: functionality
- run-due-checks.ts
- lib/notifications.ts
- Day tab
- result.ts
- Button
- bell.tsx
- services/workspaces.ts
- services/tags.ts
- Decisions and sources
- env.ts
- summary.ts
- server/auth.ts
- services/blockers.ts
- Sprint 9: Scheduler and bell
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
- getDaysWorked
- time.ts
- use-action.ts
- validation/work-items.ts
- allowBuilds
- Sprint 8: Leave and holidays
- Dinacharya
- AGENTS.md
- notifications/screens.md
- queries/work-items.ts
- Error handling
- Implementation sprints
- Label
- work-item-detail.tsx
- admin/page.tsx
- queries/projects.ts
- Data model
- Actor
- actions/projects.ts
- Operations (pilot)
- Blockers: functionality
- services/users.ts
- Architecture overview
- next
- overview.md
- Notifications: functionality
- Users and auth: functionality
- services/work-items.ts
- Tasks
- Leave and holidays: functionality
- server/seed.ts
- tick-loop.ts
- validation/leave.ts
- Testing
- Sprint 4: Work items and tags
- Product
- PageContainer
- select.tsx
- Users and auth: screens
- Tasks
- app/layout.tsx
- Tasks
- `/today`: the member's home page
- Sprint 3: Workspace settings and memberships
- Dinacharya: docs
- Notifications: screens
- Work items: screens
- Leave and holidays: screens
- requireActor
- Sprint 6: EOD, day lock and blockers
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
- `Do:` --references--> `useAction()`  [INFERRED]
  DESIGN.md → src/lib/use-action.ts
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 6.4: Blockers` --references--> `leadRecipients()`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/notify.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/architecture/scheduler.md → src/server/scheduler/run-due-checks.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/features/leave-and-holidays/functionality.md → src/server/scheduler/run-due-checks.ts

## Import Cycles
- None detected.

## Communities (95 total, 5 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.05
Nodes (124): Testing, Task 4.2: Create with numbering, and notifications, Task 9.1: Bell, drizzle-orm, vitest, main(), GET(), AppLayout() (+116 more)

### Community 2 - "users-tab.tsx"
Cohesion: 0.11
Nodes (60): class-variance-authority, lucide-react, AdminPage(), instant, WorkspaceAdminsForm(), WorkspaceAdminsRoster(), AppError(), LeaveRow() (+52 more)

### Community 3 - "queries/projects.ts"
Cohesion: 0.22
Nodes (13): instant, ProjectLayout(), instant, ProjectMembersPage(), ProjectNav(), assertProjectManage(), Db, getProjectByKey() (+5 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "server/seed-demo.ts"
Cohesion: 0.17
Nodes (24): Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+16 more)

### Community 7 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Test plan

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (35): adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm, leaveSubjectOutside (+27 more)

### Community 11 - "services/leave.ts"
Cohesion: 0.23
Nodes (10): removeLeaveSchema, Action, Resource, addLeave(), assertLeaveAccess(), Db, earliestOwnDate(), isUniqueViolation() (+2 more)

### Community 12 - "ConfirmAction"
Cohesion: 0.28
Nodes (13): ConfirmAction(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription(), AlertDialogFooter(), AlertDialogHeader() (+5 more)

### Community 13 - "workspace-admins.tsx"
Cohesion: 0.25
Nodes (12): AdminRow(), handleResetPassword(), ErrorAlert(), WsAdminRow, MemberRow(), handleReset(), generateTempPassword(), deactivateUserAction (+4 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "run-due-checks.ts"
Cohesion: 0.13
Nodes (30): Test levels, Shared names, Task 9.3: `runDueChecks`, main(), parseAt(), boardLink(), logError(), logInfo() (+22 more)

### Community 17 - "lib/notifications.ts"
Cohesion: 0.11
Nodes (22): DigestSections(), memberLink(), ItemRef(), Section(), DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload (+14 more)

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "result.ts"
Cohesion: 0.16
Nodes (17): zod, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, markAllReadSchema, MarkReadInput (+9 more)

### Community 20 - "Button"
Cohesion: 0.12
Nodes (51): OneTimePassword(), ResetPasswordDialog(), RaiseBlockerDialog(), capitalize(), daysText(), EntriesList(), move(), EntryRow() (+43 more)

### Community 21 - "bell.tsx"
Cohesion: 0.08
Nodes (34): AppHeader(), HeaderUser, initials(), fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead() (+26 more)

### Community 22 - "services/workspaces.ts"
Cohesion: 0.14
Nodes (17): Task 2.6: Workspaces, handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields (+9 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.12
Nodes (30): Task 4.8: Tags, TagRowView(), handleRename(), isValidTagName(), normalizeTagName(), TagColor, deleteTagAction, recolorTagAction (+22 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "env.ts"
Cohesion: 0.07
Nodes (25): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+17 more)

### Community 26 - "summary.ts"
Cohesion: 0.10
Nodes (31): Task 8.1: Leave service, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), BoardSummary(), loadHolidaySet(), isMemberOn(), getBoardDay(), DayPlanSnapshot (+23 more)

### Community 27 - "server/auth.ts"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 28 - "services/blockers.ts"
Cohesion: 0.20
Nodes (11): handleSubmit(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema (+3 more)

### Community 29 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 30 - "session.ts"
Cohesion: 0.24
Nodes (19): instant, LeavePage(), instant, ProjectPage(), HolidaysPage(), instant, instant, UsersPage() (+11 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.06
Nodes (31): Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Do:, Do's and Don'ts (+23 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.07
Nodes (51): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker (+43 more)

### Community 33 - "day-leaf.tsx"
Cohesion: 0.07
Nodes (55): date-fns@4.4.0, date-fns, instant, TodayPage(), AuthLayout(), BlockerList(), BlockerRowView(), BoardBlockerList() (+47 more)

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
Nodes (19): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0 (+11 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.08
Nodes (33): @playwright/test, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD (+25 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "getDaysWorked"
Cohesion: 0.19
Nodes (17): Task 5.1: Today view, Task 6.1: Submit and edit EOD, estimateDays, isOverEstimate(), getSuggestions(), searchPlannableItems(), todaysPlannedItemIds(), getTodayView() (+9 more)

### Community 45 - "time.ts"
Cohesion: 0.19
Nodes (15): leaves, Db, EligibleMember, dueAt(), dueTimeFor(), isLocked(), isoDayOfWeek(), nextWorkingDay() (+7 more)

### Community 46 - "use-action.ts"
Cohesion: 0.18
Nodes (15): ChangePasswordForm(), handleSubmit(), confirm(), PasswordInput(), InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton() (+7 more)

### Community 47 - "validation/work-items.ts"
Cohesion: 0.20
Nodes (10): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, titleField, typeField, UpdateWorkItemInput (+2 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Sprint 8: Leave and holidays"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow (+2 more)

### Community 50 - "Dinacharya"
Cohesion: 0.50
Nodes (3): Commands, Dinacharya, Local setup

### Community 52 - "notifications/screens.md"
Cohesion: 0.40
Nodes (5): `/admin`: Workspaces section (Super Admin only), App header (every page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 53 - "queries/work-items.ts"
Cohesion: 0.07
Nodes (29): Task 7.2: Board day query, Db, effectiveEntryStatus(), effectiveEodNote(), BoardBlocker, BoardDay, BoardEntry, BoardTag (+21 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 56 - "Label"
Cohesion: 0.06
Nodes (55): CreateWorkspaceForm(), handleSubmit(), DAYS, DEFAULTS, TIMEZONE_OPTIONS, AddLeaveForm(), handleSubmit(), AddHolidayForm() (+47 more)

### Community 57 - "work-item-detail.tsx"
Cohesion: 0.09
Nodes (41): @base-ui/react, cn, react, TagInput(), TagLike, Badge(), badgeVariants, Spinner() (+33 more)

### Community 58 - "admin/page.tsx"
Cohesion: 0.43
Nodes (4): BoardHeader(), BoardTabs(), TABS, PageHeader()

### Community 59 - "queries/projects.ts"
Cohesion: 0.15
Nodes (20): BoardPage(), instant, toArray(), instant, WorkItemDetailPage(), instant, parseFilters(), toArray() (+12 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "Actor"
Cohesion: 0.19
Nodes (13): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+5 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.11
Nodes (30): Task 3.2: Projects, handleSubmit(), handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField (+22 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 64 - "Blockers: functionality"
Cohesion: 0.18
Nodes (10): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+2 more)

### Community 65 - "services/users.ts"
Cohesion: 0.10
Nodes (29): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, main(), handleSubmit(), handleSubmit() (+21 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "next"
Cohesion: 0.13
Nodes (9): nextConfig, next, instant, WorkspaceSettingsLayout(), SettingsTabs(), TABS, instant, TabsList() (+1 more)

### Community 68 - "overview.md"
Cohesion: 0.14
Nodes (7): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles, Features

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 71 - "services/work-items.ts"
Cohesion: 0.08
Nodes (54): Task 4.5: Status, assignee, cancel and un-cancel, Task 4.6: Edit and delete, WorkItemActions(), changeAssignee(), reEstimateSchema, addNoteAction, cancelWorkItemAction, changeAssigneeAction (+46 more)

### Community 72 - "Tasks"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module (+5 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "server/seed.ts"
Cohesion: 0.16
Nodes (8): pg@8.23.1, dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, pg, root, root

### Community 76 - "validation/leave.ts"
Cohesion: 0.29
Nodes (5): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput

### Community 77 - "Testing"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification (future work), Testing

### Community 78 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "PageContainer"
Cohesion: 0.38
Nodes (7): Loading(), BoardLoading(), Loading(), SectionSkeleton(), SettingsLoading(), PageContainer(), Skeleton()

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 83 - "Tasks"
Cohesion: 0.33
Nodes (6): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 84 - "app/layout.tsx"
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "Tasks"
Cohesion: 0.33
Nodes (6): Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation, Task 7.5: Summary tab UI, Task 7.6: Demo seed and end-to-end flow, Tasks

### Community 86 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 87 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 88 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 90 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 91 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 92 - "requireActor"
Cohesion: 0.22
Nodes (12): instant, WorkspaceLayout(), instant, ProjectsPage(), instant, SchedulePage(), instant, TagsPage() (+4 more)

### Community 93 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+4 more)

## Knowledge Gaps
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `runDueChecks()` connect `run-due-checks.ts` to `db/index.ts`, `Notifications: functionality`, `server/seed-demo.ts`, `Leave and holidays: functionality`, `Scheduler: `runDueChecks(now)` and the tick`, `Configuration and deploy`, `Sprint 8: Leave and holidays`, `Implementation sprints`, `env.ts`, `Sprint 9: Scheduler and bell`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0506340222017463 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `db/index.ts` to `queries/projects.ts`, `server/seed-demo.ts`, `services/leave.ts`, `run-due-checks.ts`, `services/workspaces.ts`, `services/tags.ts`, `summary.ts`, `services/blockers.ts`, `services/day-plans.ts`, `package.json`, `dependencies`, `fixtures.ts`, `time.ts`, `queries/work-items.ts`, `queries/projects.ts`, `Actor`, `actions/projects.ts`, `services/users.ts`, `services/work-items.ts`, `server/seed.ts`, `requireActor`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Should `users-tab.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11196003526300323 - nodes in this community are weakly interconnected._
- **Why does `useAction()` connect `Button` to `day-leaf.tsx`, `users-tab.tsx`, `services/work-items.ts`, `ConfirmAction`, `workspace-admins.tsx`, `use-action.ts`, `Product`, `bell.tsx`, `services/tags.ts`, `Label`, `work-item-detail.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `Work items: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._