# Graph Report - dinacharya  (2026-12-07)

## Corpus Check
- 371 files · ~219,679 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2267 nodes · 7795 edges · 105 communities (98 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 188 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `88049b48`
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
- queries/work-items.ts
- PageContainer
- today.ts
- day.ts
- ok
- run-due-checks.ts
- actions/leave.ts
- services/tags.ts
- Decisions and sources
- Tasks
- users-tab.tsx
- actions/day-plans.ts
- Authentication and permissions
- Sprint 9: Scheduler and bell
- work-items/screens.md
- Design System: Dinacharya
- services/day-plans.ts
- utils.ts
- tick.yml
- Sprint 6: EOD, day lock and blockers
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
- queries/projects.ts
- Sprint 8: Leave and holidays
- day-lock.ts
- result.ts
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- InkTag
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
- AppError
- CLAUDE.md
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- Sprint 4: Work items and tags
- day.ts
- eod-form.tsx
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
- session.ts
- runDueChecks
- member-row.tsx
- summary-table.tsx
- removeEntry
- Blockers: functionality
- Today (`/today`)
- Sprint 5: Daily plan
- Implementation sprints
- Workspaces and projects: screens
- vercel.json
- Sprint 3: Workspace settings and memberships
- Surface brief: Login (`/login`) and Change password (`/change-password`)

## God Nodes (most connected - your core abstractions)
1. `AppError` - 115 edges
2. `drizzle-orm` - 84 edges
3. `assertCan()` - 76 edges
4. `Button()` - 74 edges
5. `db` - 72 edges
6. `useAction()` - 70 edges
7. `ok()` - 69 edges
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
- `Private until submitted (user's call, 2026-12-07)` --references--> `visibleWorkItem()`  [INFERRED]
  docs/features/work-items/functionality.md → src/server/work-item-visibility.ts
- `Review focus` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts

## Import Cycles
- None detected.

## Communities (105 total, 7 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "react"
Cohesion: 0.13
Nodes (19): @base-ui/react, cn, react, ChangePasswordForm(), handleSubmit(), PasswordInput(), buttonVariantsBase, InputGroup() (+11 more)

### Community 2 - "db/index.ts"
Cohesion: 0.05
Nodes (109): Testing, Task 4.2: Create with numbering, and notifications, Task 9.1: Bell, drizzle-orm, vitest, main(), AppLayout(), instant (+101 more)

### Community 3 - "work-items-list.tsx"
Cohesion: 0.19
Nodes (30): OneTimePassword(), ResetPasswordDialog(), RaiseBlockerDialog(), handleSubmit(), NewItemDialog(), handleSubmit(), resetForm(), Button() (+22 more)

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
Cohesion: 0.10
Nodes (47): BlockerList(), BlockerRowView(), ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel() (+39 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.18
Nodes (11): Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call), Time helper (+3 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (37): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+29 more)

### Community 11 - "run-due-checks.ts"
Cohesion: 0.14
Nodes (17): DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, itemRef(), PlanMissingPayload, PlanReminderPayload (+9 more)

### Community 12 - "work-item-detail.tsx"
Cohesion: 0.08
Nodes (36): TagInput(), TagLike, NotSubmittedBadge(), OverEstimateBadge(), PRIORITY_LABELS, PRIORITY_TONE, PriorityBadge(), STATUS_LABELS (+28 more)

### Community 13 - "services/workspaces.ts"
Cohesion: 0.13
Nodes (16): Task 2.6: Workspaces, handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields (+8 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "queries/work-items.ts"
Cohesion: 0.10
Nodes (29): instant, WorkItemDetailPage(), instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemsTally(), WorkItemsTitle() (+21 more)

### Community 17 - "PageContainer"
Cohesion: 0.31
Nodes (11): Loading(), BoardLoading(), ProjectLoading(), WorkItemsLoading(), Loading(), SectionSkeleton(), SettingsLoading(), PageContainer() (+3 more)

### Community 18 - "today.ts"
Cohesion: 0.08
Nodes (37): Task 5.1: Today view, Task 6.1: Submit and edit EOD, estimateDays, isOverEstimate(), EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput (+29 more)

### Community 19 - "day.ts"
Cohesion: 0.12
Nodes (23): isMemberOn(), BoardBlocker, BoardCalendar, BoardCounts, BoardDay, BoardEntry, BoardTag, Db (+15 more)

### Community 20 - "ok"
Cohesion: 0.19
Nodes (24): capitalize(), daysText(), EntriesList(), move(), EntryRow(), ErrorAlert(), ItemCode(), ItemPicker() (+16 more)

### Community 21 - "run-due-checks.ts"
Cohesion: 0.13
Nodes (24): Task 9.3: `runDueChecks`, main(), parseAt(), NotificationType, workspaceMembers, Db, leadRecipients(), notify() (+16 more)

### Community 22 - "actions/leave.ts"
Cohesion: 0.20
Nodes (13): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+5 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.12
Nodes (23): isValidTagName(), normalizeTagName(), TagColor, ProjectTag, Db, distinctTagNames(), findOrCreateTag(), isUniqueViolation() (+15 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "Tasks"
Cohesion: 0.07
Nodes (27): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+19 more)

### Community 26 - "users-tab.tsx"
Cohesion: 0.17
Nodes (20): AdminRow(), handleResetPassword(), WorkspaceAdminsRoster(), WsAdminRow, MemberRow(), NO_SUGGESTIONS, ProjectList(), handleReset() (+12 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.13
Nodes (20): addEntryActionSchema, AddEntryInput, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, markNoWorkActionSchema, MarkNoWorkInput, removeEntryActionSchema, RemoveEntryInput (+12 more)

### Community 28 - "Authentication and permissions"
Cohesion: 0.40
Nodes (5): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles

### Community 29 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 30 - "work-items/screens.md"
Cohesion: 0.09
Nodes (19): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins) (+11 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (42): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+34 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.13
Nodes (26): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, addEntrySchema, createAndPlanWorkItemSchema (+18 more)

### Community 33 - "utils.ts"
Cohesion: 0.11
Nodes (33): date-fns, @date-fns/tz, AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline(), DueRow(), nextDue() (+25 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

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
Nodes (19): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0 (+11 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.12
Nodes (15): @playwright/test, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, ASHA_EMAIL, ASHA_PASSWORD, LEO_EMAIL, LEO_PASSWORD, PARTIAL_EOD_NOTE (+7 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "AppError"
Cohesion: 0.09
Nodes (38): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, Likely bugs, main(), addExistingUserSchema, createUserSchema, createWsAdminSchema, removeFromWorkspaceSchema (+30 more)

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

### Community 53 - "queries/projects.ts"
Cohesion: 0.29
Nodes (9): instant, ProjectMembersPage(), assertProjectManage(), Db, listProjectMemberCandidates(), listProjectMembers(), ProjectMemberCandidate, ProjectMemberRow (+1 more)

### Community 54 - "Sprint 8: Leave and holidays"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow (+2 more)

### Community 55 - "day-lock.ts"
Cohesion: 0.16
Nodes (14): Task 7.2: Board day query, Task 7.3: Day tab UI, Task 7.4: Summary calculation, Task 7.5: Summary tab UI, Task 7.6: Demo seed and end-to-end flow, Tasks, Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`) (+6 more)

### Community 56 - "result.ts"
Cohesion: 0.13
Nodes (21): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors, Task 2.2: Actor, session and actions, zod, ChangePasswordPage() (+13 more)

### Community 57 - "server/seed-demo.ts"
Cohesion: 0.14
Nodes (31): Shared names, Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor() (+23 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Test plan

### Community 59 - "InkTag"
Cohesion: 0.21
Nodes (22): AppError(), LeaveRow(), MyLeaveList(), PART_LABELS, instant, TodayPage(), NotFound(), OpenBlockersPanel() (+14 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "members.tsx"
Cohesion: 0.19
Nodes (32): AdminPage(), instant, HolidayRowView(), HolidaysTable(), MemberRow(), MembersTable(), ProjectRowView(), ProjectsTable() (+24 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.09
Nodes (38): Task 3.2: Projects, handleSubmit(), handleSubmit(), handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema (+30 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 65 - "app-header.tsx"
Cohesion: 0.10
Nodes (26): AppHeader(), HeaderUser, initials(), useVisitCounter(), RowMenu(), SaveProgress(), useNavigationProgress(), onClick() (+18 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "services/blockers.ts"
Cohesion: 0.14
Nodes (14): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema, createDb() (+6 more)

### Community 68 - "overview.md"
Cohesion: 0.21
Nodes (3): Header bell (every page), Notifications: screens, Features

### Community 69 - "Notifications: functionality"
Cohesion: 0.25
Nodes (8): Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call), Who is checked

### Community 70 - "Users and auth: functionality"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+5 more)

### Community 71 - "AppError"
Cohesion: 0.08
Nodes (46): Notes, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.5: Status, assignee, cancel and un-cancel, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.8: Tags (+38 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.16
Nodes (8): pg@8.23.1, dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, pg, root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.22
Nodes (9): Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading, Today's entries (during the day), `/today`: the member's home page (+1 more)

### Community 76 - "Sprint 4: Work items and tags"
Cohesion: 0.29
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 77 - "day.ts"
Cohesion: 0.09
Nodes (36): Task 7.1: Member states, Task 8.1: Leave service, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), BoardPage(), instant, toArray(), anyOf() (+28 more)

### Community 78 - "eod-form.tsx"
Cohesion: 0.31
Nodes (9): EodForm(), handleSubmit(), rowFor(), EodStatus, initialRow(), initialStatus(), RowState, STATUS_OPTIONS (+1 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "services/holidays.ts"
Cohesion: 0.19
Nodes (13): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+5 more)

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
Cohesion: 0.17
Nodes (9): next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider(), Toaster() (+1 more)

### Community 85 - "bell.tsx"
Cohesion: 0.14
Nodes (18): GET(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), Badge() (+10 more)

### Community 86 - "class-variance-authority"
Cohesion: 0.29
Nodes (4): class-variance-authority@^0.7.1, class-variance-authority, TabsList(), tabsListVariants

### Community 87 - "links.ts"
Cohesion: 0.48
Nodes (6): DigestSections(), memberLink(), ItemRef(), Section(), boardLink(), EodDigestPayload

### Community 88 - "createAndPlanWorkItem"
Cohesion: 0.33
Nodes (5): Decisions needed, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping, createAndPlanWorkItem()

### Community 89 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 90 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

### Community 91 - "p/[key]/page.tsx"
Cohesion: 0.20
Nodes (11): instant, ProjectPage(), BoardHeader(), BoardTabs(), TABS, PageHeader(), Card(), CardContent() (+3 more)

### Community 92 - "session.ts"
Cohesion: 0.09
Nodes (35): nextConfig, lucide-react, next, instant, LeavePage(), instant, WorkspaceLayout(), instant (+27 more)

### Community 93 - "runDueChecks"
Cohesion: 0.21
Nodes (10): Acceptance criteria, Acceptance criteria, Build verification (future work), Test levels, Testing, Acceptance criteria, logError(), logInfo() (+2 more)

### Community 94 - "member-row.tsx"
Cohesion: 0.22
Nodes (18): BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), attentionFirst(), ENTRY_STATUSES, EOD_STATES (+10 more)

### Community 95 - "summary-table.tsx"
Cohesion: 0.32
Nodes (5): COLUMNS, compare(), SortKey, SummaryTable(), useSidewaysOverflow()

### Community 96 - "removeEntry"
Cohesion: 0.29
Nodes (7): saveNote(), removeEntryAction, setTodayNoteAction, loadEntryForActor(), removeEntry(), setEntryDone(), setTodayNote()

### Community 97 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 99 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

### Community 100 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 101 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 108 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.22
Nodes (9): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks (+1 more)

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `work-item-detail.tsx` to `react`, `app-header.tsx`, `work-items-list.tsx`, `work-item-detail.tsx`, `eod-form.tsx`, `Product`, `Button`, `Dinacharya`, `ok`, `bell.tsx`, `Decisions and sources`, `users-tab.tsx`, `InkTag`, `session.ts`, `members.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.1253968253968254 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `db/index.ts` to `authz.test.ts`, `run-due-checks.ts`, `services/workspaces.ts`, `queries/work-items.ts`, `today.ts`, `day.ts`, `services/tags.ts`, `Tasks`, `users-tab.tsx`, `utils.ts`, `package.json`, `AppError`, `Button`, `day-lock.ts`, `result.ts`, `server/seed-demo.ts`, `tick-loop.ts`, `dotenv`, `day.ts`, `validation/work-items.ts`, `runDueChecks`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0541897964578377 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `db/index.ts` to `fixtures.ts`, `services/workspaces.ts`, `queries/work-items.ts`, `today.ts`, `day.ts`, `run-due-checks.ts`, `actions/leave.ts`, `services/tags.ts`, `services/day-plans.ts`, `package.json`, `dependencies`, `fixtures.ts`, `AppError`, `queries/projects.ts`, `day-lock.ts`, `result.ts`, `server/seed-demo.ts`, `actions/projects.ts`, `services/blockers.ts`, `AppError`, `dotenv`, `day.ts`, `services/holidays.ts`, `bell.tsx`, `session.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._