# Graph Report - dinacharya  (2026-12-08)

## Corpus Check
- 373 files · ~223,116 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2281 nodes · 7875 edges · 109 communities (101 shown, 8 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 192 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `014c92e5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- use-action.ts
- schema/index.ts
- work-items-list.tsx
- Daily plan and EOD: functionality
- Work items: functionality
- makeOrg
- work-item-detail.tsx
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- services/work-items.ts
- work-item-detail.tsx
- services/workspaces.ts
- Configuration and deploy
- Project board: functionality
- queries/work-items.ts
- services/leave.ts
- actions/eod.ts
- today.ts
- ok
- run-due-checks.ts
- env.ts
- AppError
- Decisions and sources
- db/index.ts
- app-header.tsx
- actions/day-plans.ts
- board/page.tsx
- blockers.test.ts
- project-board/screens.md
- Design System: Dinacharya
- ok
- utils.ts
- tick.yml
- run-due-checks.test.ts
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
- factories.ts
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- AGENTS.md
- field.tsx
- Work items: screens
- Sprint 8: Leave and holidays
- lucide-react
- action.ts
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- users-tab.tsx
- Data model
- members.tsx
- actions/projects.ts
- Operations (pilot)
- tick-loop.ts
- validation/work-items.ts
- Architecture overview
- eod-form.tsx
- overview.md
- Notifications: functionality
- Users and auth: functionality
- session.ts
- projects/[key]/page.tsx
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- Tasks
- day.ts
- Skeleton
- Product
- services/holidays.ts
- select.tsx
- Sprint 5: Daily plan
- Error handling
- app/layout.tsx
- lib/notifications.ts
- bell.tsx
- zod
- Sprint 9: Scheduler and bell
- better-auth
- today-view.test.ts
- p/[key]/page.tsx
- session.ts
- Implementation sprints
- member-row.tsx
- class-variance-authority
- Surface brief: Project board (`/w/[ws]/p/[key]/board`)
- Blockers: functionality
- Today (`/today`)
- Dinacharya: docs
- actions/notifications.ts
- Workspaces and projects: screens
- vercel.json
- Sprint 6: EOD, day lock and blockers
- SearchBox
- WorkItemFilters
- useNotifications
- EntriesList
- Surface brief: Login (`/login`) and Change password (`/change-password`)

## God Nodes (most connected - your core abstractions)
1. `AppError` - 115 edges
2. `drizzle-orm` - 84 edges
3. `assertCan()` - 76 edges
4. `Button()` - 74 edges
5. `db` - 72 edges
6. `useAction()` - 70 edges
7. `ok()` - 69 edges
8. `vitest` - 67 edges
9. `makeOrg()` - 63 edges
10. `makeUser()` - 59 edges

## Surprising Connections (you probably didn't know these)
- `Decisions needed` --references--> `ProjectStatus()`  [INFERRED]
  ISSUES.md → src/components/today/today-sections.tsx
- `Design inconsistencies` --references--> `FormError()`  [INFERRED]
  ISSUES.md → src/components/register/form-error.tsx
- `Operations and housekeeping` --references--> `createAndPlanWorkItem()`  [INFERRED]
  ISSUES.md → src/server/services/day-plans.ts
- `Capabilities and Constraints` --references--> `useAction()`  [INFERRED]
  PRODUCT.md → src/lib/use-action.ts
- `Roles and permissions` --references--> `can()`  [INFERRED]
  README.md → src/server/authz.ts

## Import Cycles
- None detected.

## Communities (109 total, 8 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "use-action.ts"
Cohesion: 0.14
Nodes (17): ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, LoginPage(), PasswordInput(), InputGroup(), InputGroupAddon() (+9 more)

### Community 2 - "schema/index.ts"
Cohesion: 0.12
Nodes (29): drizzle-orm, AppLayout(), instant, user, planEntryStatusEnum, leavePartEnum, leaves, organizations (+21 more)

### Community 3 - "work-items-list.tsx"
Cohesion: 0.22
Nodes (26): ResetPasswordDialog(), RaiseBlockerDialog(), handleSubmit(), NewItemDialog(), handleSubmit(), resetForm(), Button(), Dialog() (+18 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+8 more)

### Community 6 - "makeOrg"
Cohesion: 0.17
Nodes (36): vitest, actorFor(), APP_AND_AUTH_TABLES, resetDb(), makeMember(), makeOrg(), makeProject(), makeUser() (+28 more)

### Community 7 - "work-item-detail.tsx"
Cohesion: 0.12
Nodes (33): @base-ui/react, BlockerRowView(), ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel() (+25 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.18
Nodes (11): Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call), Time helper (+3 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (35): adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm, leaveSubjectOutside (+27 more)

### Community 11 - "services/work-items.ts"
Cohesion: 0.12
Nodes (28): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, loadHolidaySet(), addEntry() (+20 more)

### Community 12 - "work-item-detail.tsx"
Cohesion: 0.09
Nodes (37): cn, react, TagInput(), TagLike, Badge(), badgeVariants, NativeSelectProps, NotSubmittedBadge() (+29 more)

### Community 13 - "services/workspaces.ts"
Cohesion: 0.08
Nodes (31): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+23 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "queries/work-items.ts"
Cohesion: 0.11
Nodes (29): Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), instant, WorkItemDetailPage(), instant, parseFilters(), toArray(), WorkItemsPage() (+21 more)

### Community 17 - "services/leave.ts"
Cohesion: 0.28
Nodes (6): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema

### Community 18 - "actions/eod.ts"
Cohesion: 0.33
Nodes (5): EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema

### Community 19 - "today.ts"
Cohesion: 0.11
Nodes (44): Shared names, Task 6.1: Submit and edit EOD, Task 7.2: Board day query, Db, effectiveEntryStatus(), effectiveEodNote(), estimateDays, isOverEstimate() (+36 more)

### Community 20 - "ok"
Cohesion: 0.17
Nodes (24): capitalize(), daysText(), EntryRow(), saveNote(), ErrorAlert(), ItemCode(), ItemPicker(), ItemTags() (+16 more)

### Community 21 - "run-due-checks.ts"
Cohesion: 0.14
Nodes (24): Task 8.2: Holidays service, Task 9.3: `runDueChecks`, Db, leadRecipients(), notify(), Tx, getHolidaySet(), buildDigest() (+16 more)

### Community 22 - "env.ts"
Cohesion: 0.08
Nodes (22): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+14 more)

### Community 23 - "AppError"
Cohesion: 0.07
Nodes (62): Task 4.5: Status, assignee, cancel and un-cancel, Task 4.8: Tags, workItemLink(), isValidTagName(), normalizeTagName(), assertCan(), assertProjectManage(), ProjectTag (+54 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "db/index.ts"
Cohesion: 0.14
Nodes (11): main(), POST(), auth, isValidCronAuth(), sha256(), db, account, session (+3 more)

### Community 26 - "app-header.tsx"
Cohesion: 0.10
Nodes (25): AppHeader(), HeaderUser, initials(), useVisitCounter(), SaveProgress(), useNavigationProgress(), onClick(), DropdownMenu() (+17 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.08
Nodes (29): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput (+21 more)

### Community 28 - "board/page.tsx"
Cohesion: 0.18
Nodes (23): AppError(), MyLeaveList(), BoardPage(), instant, toArray(), anyOf(), BoardSummary(), NotFound() (+15 more)

### Community 29 - "blockers.test.ts"
Cohesion: 0.20
Nodes (11): Task 9.1: Bell, GET(), notifications, Db, listNotifications(), NotificationList, NotificationView, Db (+3 more)

### Community 30 - "project-board/screens.md"
Cohesion: 0.11
Nodes (15): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins) (+7 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (42): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+34 more)

### Community 32 - "ok"
Cohesion: 0.11
Nodes (29): ProjectRowView(), handleRename(), TagRowView(), handleRename(), WorkItemActions(), changeAssignee(), handleSubmit(), archiveProjectAction (+21 more)

### Community 33 - "utils.ts"
Cohesion: 0.09
Nodes (39): @date-fns/tz@1.5.0, date-fns, @date-fns/tz, instant, TodayPage(), AuthLayout(), SignInLeaf(), TodayLeaf() (+31 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "run-due-checks.test.ts"
Cohesion: 0.15
Nodes (14): projectMembers, workspaceMembers, addMemberToProject(), Db, loadManagedProject(), removeProjectMember(), setProjectRole(), Tx (+6 more)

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
Cohesion: 0.12
Nodes (17): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, date-fns@4.4.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0, pg@8.23.1 (+9 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.09
Nodes (32): @playwright/test, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD, Db (+24 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "AppError"
Cohesion: 0.08
Nodes (43): Task 2.7: Memberships and workspace admins, Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.1: Users tab, Task 3.4: Demo seed, second version (+35 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "factories.ts"
Cohesion: 0.15
Nodes (11): Testing, blockers, dayPlans, planEntries, tags, testDb, Db, makeBlocker() (+3 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Button"
Cohesion: 0.10
Nodes (47): CreateWorkspaceForm(), DEFAULTS, TIMEZONE_OPTIONS, WorkspaceAdminsForm(), handleSubmit(), AddLeaveForm(), handleSubmit(), LeaveRow() (+39 more)

### Community 50 - "Dinacharya"
Cohesion: 0.07
Nodes (30): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, A typical day, Alerts (+22 more)

### Community 52 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 53 - "Work items: screens"
Cohesion: 0.33
Nodes (6): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 54 - "Sprint 8: Leave and holidays"
Cohesion: 0.22
Nodes (9): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks (+1 more)

### Community 55 - "lucide-react"
Cohesion: 0.23
Nodes (10): lucide-react, DayClosed(), STATUS_LABELS, ProjectStatus(), TodaySections(), YesterdayEod(), formatDay(), isEodClosed() (+2 more)

### Community 56 - "action.ts"
Cohesion: 0.19
Nodes (13): Task 2.2: Actor, session and actions, zod, defineAction(), changePasswordSchema, logError(), logInfo(), serializeError(), ActionResult (+5 more)

### Community 57 - "server/seed-demo.ts"
Cohesion: 0.13
Nodes (33): Task 3.2: Projects, Task 3.3: Project members and leads, Task 5.1: Today view, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace() (+25 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "users-tab.tsx"
Cohesion: 0.11
Nodes (31): AdminRow(), handleResetPassword(), WsAdminRow, AddExistingUserForm(), handleSubmit(), CreateUserForm(), handleSubmit(), MemberRow() (+23 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "members.tsx"
Cohesion: 0.17
Nodes (32): AdminPage(), instant, WorkspaceAdminsRoster(), HolidayRowView(), HolidaysTable(), MemberRow(), MembersTable(), ProjectsTable() (+24 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.16
Nodes (15): AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField, ProjectIdInput, projectIdSchema (+7 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 65 - "validation/work-items.ts"
Cohesion: 0.18
Nodes (12): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, requiredTagsField, titleField (+4 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "eod-form.tsx"
Cohesion: 0.31
Nodes (9): EodForm(), handleSubmit(), rowFor(), EodStatus, initialRow(), initialStatus(), RowState, STATUS_OPTIONS (+1 more)

### Community 69 - "Notifications: functionality"
Cohesion: 0.25
Nodes (8): Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call), Who is checked

### Community 70 - "Users and auth: functionality"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+5 more)

### Community 71 - "session.ts"
Cohesion: 0.13
Nodes (21): createDb(), holidays, Db, Db, Db, searchUsersToAdd(), WorkspaceMemberProject, ErrorCode (+13 more)

### Community 72 - "projects/[key]/page.tsx"
Cohesion: 0.43
Nodes (6): instant, ProjectMembersPage(), buttonVariants(), buttonVariantsBase, listProjectMemberCandidates(), listProjectMembers()

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.13
Nodes (15): Acceptance criteria, Acceptance criteria, Build verification (future work), Test levels, Testing, Acceptance criteria, Edge cases, Holidays and working days (+7 more)

### Community 74 - "dotenv"
Cohesion: 0.16
Nodes (8): dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, main(), parseAt(), root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.20
Nodes (10): After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading, Today's entries (during the day) (+2 more)

### Community 76 - "Tasks"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+5 more)

### Community 77 - "day.ts"
Cohesion: 0.06
Nodes (44): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles, Task 8.1: Leave service, isMemberOn() (+36 more)

### Community 78 - "Skeleton"
Cohesion: 0.28
Nodes (10): Loading(), BoardLoading(), ProjectLoading(), WorkItemsLoading(), Loading(), SectionSkeleton(), SettingsLoading(), PageHeadingSkeleton() (+2 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "services/holidays.ts"
Cohesion: 0.28
Nodes (6): AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema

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
Cohesion: 0.14
Nodes (12): next-themes@^0.4.6, sonner@^2.0.8, next-themes, sonner, archivo, geistMono, hind, metadata (+4 more)

### Community 85 - "lib/notifications.ts"
Cohesion: 0.13
Nodes (17): DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, itemRef(), NotificationType, PlanMissingPayload (+9 more)

### Community 86 - "bell.tsx"
Cohesion: 0.16
Nodes (17): formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), DigestSections(), memberLink() (+9 more)

### Community 87 - "zod"
Cohesion: 0.28
Nodes (7): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema

### Community 88 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 89 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 90 - "today-view.test.ts"
Cohesion: 0.20
Nodes (12): Task 4.2: Create with numbering, and notifications, workItemNotes, makeDayPlan(), makeEntry(), makeWorkItem(), setupOverEstimate(), submittedEntry(), setup() (+4 more)

### Community 91 - "p/[key]/page.tsx"
Cohesion: 0.19
Nodes (12): instant, ProjectPage(), BoardHeader(), BoardTabs(), TABS, PageContainer(), PageHeader(), Card() (+4 more)

### Community 92 - "session.ts"
Cohesion: 0.09
Nodes (33): nextConfig, next, instant, LeavePage(), instant, WorkspaceLayout(), instant, ProjectLayout() (+25 more)

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "member-row.tsx"
Cohesion: 0.16
Nodes (23): BlockerList(), BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), attentionFirst(), ENTRY_STATUSES (+15 more)

### Community 95 - "class-variance-authority"
Cohesion: 0.29
Nodes (4): class-variance-authority@^0.7.1, class-variance-authority, TabsList(), tabsListVariants

### Community 97 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 99 - "Dinacharya: docs"
Cohesion: 0.30
Nodes (4): graphify, Build plan, Dinacharya: docs, Docs map

### Community 100 - "actions/notifications.ts"
Cohesion: 0.60
Nodes (3): markAllReadSchema, MarkReadInput, markReadSchema

### Community 101 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 103 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+4 more)

### Community 104 - "SearchBox"
Cohesion: 0.83
Nodes (4): SearchBox(), schedule(), search(), searchPlannableItemsAction

### Community 105 - "WorkItemFilters"
Cohesion: 0.67
Nodes (4): FilterChip(), WorkItemFilters(), setParam(), toggleTag()

### Community 106 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

### Community 107 - "EntriesList"
Cohesion: 1.00
Nodes (3): EntriesList(), move(), reorderEntriesAction

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `Button` to `ok`, `use-action.ts`, `work-items-list.tsx`, `eod-form.tsx`, `work-item-detail.tsx`, `SearchBox`, `EntriesList`, `work-item-detail.tsx`, `Product`, `Dinacharya`, `ok`, `bell.tsx`, `Decisions and sources`, `app-header.tsx`, `users-tab.tsx`, `members.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.091) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `use-action.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14461538461538462 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `schema/index.ts` to `makeOrg`, `services/work-items.ts`, `services/workspaces.ts`, `queries/work-items.ts`, `today.ts`, `run-due-checks.ts`, `AppError`, `db/index.ts`, `board/page.tsx`, `blockers.test.ts`, `run-due-checks.test.ts`, `package.json`, `dependencies`, `fixtures.ts`, `AppError`, `factories.ts`, `action.ts`, `server/seed-demo.ts`, `session.ts`, `dotenv`, `day.ts`, `today-view.test.ts`, `session.ts`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `schema/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11717171717171718 - nodes in this community are weakly interconnected._
- **Why does `next` connect `session.ts` to `use-action.ts`, `work-item-detail.tsx`, `work-item-detail.tsx`, `queries/work-items.ts`, `db/index.ts`, `app-header.tsx`, `board/page.tsx`, `utils.ts`, `package.json`, `dependencies`, `lucide-react`, `action.ts`, `members.tsx`, `session.ts`, `projects/[key]/page.tsx`, `app/layout.tsx`, `bell.tsx`, `better-auth`, `p/[key]/page.tsx`, `member-row.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._