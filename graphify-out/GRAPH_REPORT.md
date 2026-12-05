# Graph Report - dinacharya  (2026-12-05)

## Corpus Check
- 361 files · ~193,493 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2180 nodes · 7367 edges · 113 communities (102 shown, 11 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 168 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0ea77244`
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
- actions/blockers.ts
- plannable.ts
- Configuration and deploy
- project-board/functionality.md
- lib/notifications.ts
- p/[key]/page.tsx
- queries/work-items.ts
- time.ts
- Button
- board/page.tsx
- services/workspaces.ts
- services/tags.ts
- Decisions and sources
- env.ts
- summary.ts
- Users and auth: screens
- result.ts
- Sprint 9: Scheduler and bell
- item-picker.tsx
- Design System: Dinacharya
- services/day-plans.ts
- notifications.test.ts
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
- AppError
- Sprint 6: EOD, day lock and blockers
- react
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- react
- Dinacharya
- AGENTS.md
- Tasks
- day.ts
- Error handling
- Implementation sprints
- create-workspace-form.tsx
- work-items-list.tsx
- Sprint 7: Project board and 30-day summary
- services/leave.ts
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
- server/seed.ts
- tick-loop.ts
- run-due-checks.test.ts
- Actor
- bell.tsx
- Product
- ok
- select.tsx
- Dinacharya: docs
- Sprint 3: Workspace settings and memberships
- app/layout.tsx
- addEntry
- `/today`: the member's home page
- AppError
- blockers/screens.md
- db/index.ts
- Sprint 8: Leave and holidays
- utils.ts
- db/index.ts
- Work items: screens
- member-row.tsx
- cn
- boardLink
- Testing
- Today (`/today`)
- Sprint 4: Work items and tags
- better-auth
- Workspaces and projects: screens
- vercel.json
- Sprint 5: Daily plan
- Leave and holidays: screens
- Authentication and permissions
- eslint.config.mjs
- useNotifications
- Notifications: screens
- logError
- Surface brief: Project board (`/w/[ws]/p/[key]/board`)
- tick.ts
- Surface brief: Login (`/login`) and Change password (`/change-password`)

## God Nodes (most connected - your core abstractions)
1. `AppError` - 113 edges
2. `drizzle-orm` - 80 edges
3. `assertCan()` - 75 edges
4. `Button()` - 72 edges
5. `db` - 71 edges
6. `ok()` - 69 edges
7. `vitest` - 65 edges
8. `useAction()` - 63 edges
9. `makeOrg()` - 60 edges
10. `makeUser()` - 56 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 6.4: Blockers` --references--> `leadRecipients()`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/notify.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/architecture/scheduler.md → src/server/scheduler/run-due-checks.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/features/leave-and-holidays/functionality.md → src/server/scheduler/run-due-checks.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/features/notifications/functionality.md → src/server/scheduler/run-due-checks.ts

## Import Cycles
- None detected.

## Communities (113 total, 11 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.19
Nodes (35): vitest, actorFor(), resetDb(), makeMember(), makeOrg(), makeProject(), makeUser(), makeWorkspace() (+27 more)

### Community 2 - "schema/index.ts"
Cohesion: 0.10
Nodes (29): drizzle-orm, instant, user, dayPlans, planEntryStatusEnum, holidays, leavePartEnum, leaves (+21 more)

### Community 3 - "Button"
Cohesion: 0.20
Nodes (25): handleResetPassword(), ResetPasswordDialog(), handleReset(), RaiseBlockerDialog(), handleSubmit(), NewItemDialog(), TYPE_OPTIONS, Dialog() (+17 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "server/seed-demo.ts"
Cohesion: 0.13
Nodes (24): Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, addDaysLocal(), Db, ensurePlainUser(), ensureProject() (+16 more)

### Community 7 - "run-due-checks.test.ts"
Cohesion: 0.17
Nodes (18): Testing, Task 4.2: Create with numbering, and notifications, planEntries, workItemNotes, workItemTags, Db, makeBlocker(), makeDayPlan() (+10 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (35): adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm, leaveSubjectOutside (+27 more)

### Community 11 - "run-due-checks.ts"
Cohesion: 0.13
Nodes (24): DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestUnfinishedEntry, leadRecipients(), Tx, buildDigest(), DigestInput (+16 more)

### Community 12 - "actions/blockers.ts"
Cohesion: 0.28
Nodes (7): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema

### Community 13 - "plannable.ts"
Cohesion: 0.26
Nodes (11): Task 6.1: Submit and edit EOD, estimateDays, isOverEstimate(), Db, getSuggestions(), loadProjectForSearch(), PlannableItemSummary, searchPlannableItems() (+3 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "project-board/functionality.md"
Cohesion: 0.09
Nodes (21): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+13 more)

### Community 16 - "lib/notifications.ts"
Cohesion: 0.15
Nodes (15): GET(), DigestPayload, itemRef(), NotificationType, PlanMissingPayload, PlanReminderPayload, plural(), ScheduledContext (+7 more)

### Community 17 - "p/[key]/page.tsx"
Cohesion: 0.14
Nodes (22): Loading(), BoardLoading(), ProjectLoading(), instant, ProjectPage(), WorkItemsLoading(), Loading(), SectionSkeleton() (+14 more)

### Community 18 - "queries/work-items.ts"
Cohesion: 0.10
Nodes (25): Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), ProjectLayout(), instant, WorkItemDetailPage(), instant, parseFilters(), toArray() (+17 more)

### Community 19 - "time.ts"
Cohesion: 0.18
Nodes (26): Test levels, Shared names, Task 5.1: Today view, Coverage, Task 9.3: `runDueChecks`, getBoardDay(), getTodayView(), loadOpenBlockerSet() (+18 more)

### Community 20 - "Button"
Cohesion: 0.20
Nodes (18): @base-ui/react@^1.9.0, @base-ui/react, OneTimePassword(), ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction() (+10 more)

### Community 21 - "board/page.tsx"
Cohesion: 0.22
Nodes (23): AppError(), MyLeaveList(), BoardPage(), instant, toArray(), NotFound(), OpenBlockersPanel(), OverEstimatePanel() (+15 more)

### Community 22 - "services/workspaces.ts"
Cohesion: 0.22
Nodes (9): CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema, UpdateWorkspaceInput, updateWorkspaceSchema, Db (+1 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.12
Nodes (28): Task 4.8: Tags, isValidTagName(), normalizeTagName(), TAG_COLORS, TagColor, deleteTagAction, recolorTagAction, searchTagsAction (+20 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "env.ts"
Cohesion: 0.07
Nodes (25): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+17 more)

### Community 26 - "summary.ts"
Cohesion: 0.10
Nodes (29): BoardSummary(), loadHolidaySet(), isMemberOn(), DayPlanSnapshot, EodState, eodState(), EodStateInput, LeavePart (+21 more)

### Community 27 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 28 - "result.ts"
Cohesion: 0.13
Nodes (21): Task 2.2: Actor, session and actions, zod, ChangePasswordPage(), instant, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput (+13 more)

### Community 29 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 30 - "item-picker.tsx"
Cohesion: 0.20
Nodes (22): EodForm(), handleSubmit(), rowFor(), EodStatus, initialRow(), initialStatus(), RowState, STATUS_OPTIONS (+14 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (41): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+33 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.07
Nodes (44): Task 5.2: Plan entries, move(), saveNote(), handleSubmit(), addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema (+36 more)

### Community 33 - "notifications.test.ts"
Cohesion: 0.33
Nodes (6): Task 9.1: Bell, notifications, Db, markAllRead(), markRead(), setup()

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
Nodes (18): dependencies, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0, next-themes@^0.4.6 (+10 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.09
Nodes (31): @playwright/test, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD, Db (+23 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "AppError"
Cohesion: 0.11
Nodes (37): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), handleSubmit(), handleSubmit(), addExistingUserAction, addExistingUserSchema, createUserAction (+29 more)

### Community 45 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+4 more)

### Community 46 - "react"
Cohesion: 0.19
Nodes (14): ChangePasswordForm(), handleSubmit(), PasswordInput(), InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants (+6 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "react"
Cohesion: 0.12
Nodes (36): react, WorkspaceAdminsForm(), handleSubmit(), WsAdminRow, AddLeaveForm(), handleSubmit(), LeaveRow(), PART_LABELS (+28 more)

### Community 50 - "Dinacharya"
Cohesion: 0.50
Nodes (3): Commands, Dinacharya, Local setup

### Community 52 - "Tasks"
Cohesion: 0.22
Nodes (9): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks, updateWorkItemAction (+1 more)

### Community 53 - "day.ts"
Cohesion: 0.10
Nodes (22): Task 7.2: Board day query, Db, effectiveEntryStatus(), effectiveEodNote(), BoardCalendar, BoardCounts, BoardDay, BoardEntry (+14 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 56 - "create-workspace-form.tsx"
Cohesion: 0.16
Nodes (17): CreateWorkspaceForm(), handleNameChange(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES (+9 more)

### Community 57 - "work-items-list.tsx"
Cohesion: 0.08
Nodes (48): TagInput(), humanize(), OverEstimateBadge(), PRIORITY_LABELS, PRIORITY_OPTIONS, PRIORITY_TONE, PriorityBadge(), STATUS_LABELS (+40 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "services/leave.ts"
Cohesion: 0.21
Nodes (12): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+4 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "members.tsx"
Cohesion: 0.14
Nodes (37): AdminPage(), instant, WorkspaceAdminsRoster(), HolidayRowView(), HolidaysTable(), MemberRow(), MembersTable(), ProjectRowView() (+29 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.13
Nodes (26): Task 3.2: Projects, handleSubmit(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField (+18 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 64 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 65 - "button.tsx"
Cohesion: 0.10
Nodes (30): lucide-react, sonner, AdminRow(), MemberRow(), NO_SUGGESTIONS, ProjectList(), RoleTag(), StatusText() (+22 more)

### Community 66 - "Architecture overview"
Cohesion: 0.25
Nodes (8): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map

### Community 67 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+5 more)

### Community 71 - "services/work-items.ts"
Cohesion: 0.08
Nodes (49): Task 4.5: Status, assignee, cancel and un-cancel, WorkItemActions(), changeAssignee(), workItemLink(), CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField (+41 more)

### Community 72 - "Tasks"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+4 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "server/seed.ts"
Cohesion: 0.15
Nodes (8): pg@8.23.1, dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, pg, root, root

### Community 76 - "run-due-checks.test.ts"
Cohesion: 0.14
Nodes (15): projectMembers, workspaceMembers, Db, addMemberToProject(), Db, loadManagedProject(), removeProjectMember(), setProjectRole() (+7 more)

### Community 77 - "Actor"
Cohesion: 0.23
Nodes (11): System shape, Action, can(), Resource, Actor, ProjectRef, resolvableBlockerIds(), WorkItemPermissions (+3 more)

### Community 78 - "bell.tsx"
Cohesion: 0.23
Nodes (11): formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), Popover(), PopoverContent() (+3 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "ok"
Cohesion: 0.16
Nodes (16): handleSubmit(), search(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema (+8 more)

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
Cohesion: 0.18
Nodes (8): archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider(), Toaster(), TooltipProvider()

### Community 85 - "addEntry"
Cohesion: 0.17
Nodes (17): Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, addEntryAction, markNoWorkAction, submitPlanAction (+9 more)

### Community 86 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 87 - "AppError"
Cohesion: 0.31
Nodes (8): Task 2.6: Workspaces, assertProjectManage(), AppError, fieldError(), loadWorkspaceAndHolidays(), submitEod(), resolveSchedule(), updateWorkspace()

### Community 88 - "blockers/screens.md"
Cohesion: 0.50
Nodes (4): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries)

### Community 89 - "db/index.ts"
Cohesion: 0.09
Nodes (25): main(), AppLayout(), instant, auth, createDb(), db, account, session (+17 more)

### Community 90 - "Sprint 8: Leave and holidays"
Cohesion: 0.20
Nodes (10): Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow (+2 more)

### Community 91 - "utils.ts"
Cohesion: 0.07
Nodes (41): nextConfig, @date-fns/tz@1.5.0, date-fns, @date-fns/tz, next, instant, TodayPage(), AuthLayout() (+33 more)

### Community 92 - "db/index.ts"
Cohesion: 0.08
Nodes (39): instant, LeavePage(), instant, WorkspaceLayout(), HolidaysPage(), instant, instant, WorkspaceSettingsLayout() (+31 more)

### Community 93 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 94 - "member-row.tsx"
Cohesion: 0.16
Nodes (24): BlockerList(), BlockerRowView(), BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), attentionFirst() (+16 more)

### Community 95 - "cn"
Cohesion: 0.10
Nodes (11): class-variance-authority, cn, Badge(), badgeVariants, Field(), FieldLabel(), FieldSeparator(), fieldVariants (+3 more)

### Community 96 - "boardLink"
Cohesion: 0.48
Nodes (6): DigestSections(), memberLink(), ItemRef(), Section(), boardLink(), EodDigestPayload

### Community 97 - "Testing"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification (future work), Testing

### Community 99 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 100 - "better-auth"
Cohesion: 0.20
Nodes (6): better-auth@1.6.35, better-auth, GET, POST, authClient, config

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
Cohesion: 0.53
Nodes (3): logError(), logInfo(), serializeError()

## Knowledge Gaps
- **11 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `item-picker.tsx` to `button.tsx`, `Button`, `pending.ts`, `services/work-items.ts`, `bell.tsx`, `Product`, `react`, `react`, `Button`, `Decisions and sources`, `work-items-list.tsx`, `create-workspace-form.tsx`, `members.tsx`, `member-row.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `schema/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10304789550072568 - nodes in this community are weakly interconnected._
- **Why does `runDueChecks()` connect `time.ts` to `Notifications: functionality`, `server/seed-demo.ts`, `Leave and holidays: functionality`, `Scheduler: `runDueChecks(now)` and the tick`, `run-due-checks.ts`, `run-due-checks.test.ts`, `logError`, `Configuration and deploy`, `Implementation sprints`, `env.ts`, `Sprint 9: Scheduler and bell`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `schema/index.ts` to `db/index.ts`, `server/seed-demo.ts`, `run-due-checks.test.ts`, `run-due-checks.ts`, `plannable.ts`, `lib/notifications.ts`, `queries/work-items.ts`, `board/page.tsx`, `services/workspaces.ts`, `services/tags.ts`, `summary.ts`, `result.ts`, `services/day-plans.ts`, `notifications.test.ts`, `package.json`, `dependencies`, `fixtures.ts`, `AppError`, `day.ts`, `services/leave.ts`, `actions/projects.ts`, `services/work-items.ts`, `server/seed.ts`, `run-due-checks.test.ts`, `ok`, `db/index.ts`, `db/index.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `Work items: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `server/seed-demo.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._