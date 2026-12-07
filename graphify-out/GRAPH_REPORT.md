# Graph Report - dinacharya  (2026-12-07)

## Corpus Check
- 365 files · ~211,844 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2245 nodes · 7613 edges · 118 communities (108 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 185 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c77e7290`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- react
- db
- work-items-list.tsx
- Daily plan and EOD: functionality
- Work items: functionality
- schema/index.ts
- work-item-detail.tsx
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- lib/notifications.ts
- work-item-detail.tsx
- services/workspaces.ts
- Configuration and deploy
- Project board: functionality
- can
- PageContainer
- services/eod.ts
- today.ts
- ok
- run-due-checks.ts
- services/leave.ts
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
- queries/projects.ts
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
- Sprint 2: Login and Super Admin
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- AGENTS.md
- field.tsx
- db/index.ts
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
- fixtures.ts
- users-tab.tsx
- Architecture overview
- services/blockers.ts
- overview.md
- Notifications: functionality
- Users and auth: functionality
- services/work-items.ts
- addEntry
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- Sprint 4: Work items and tags
- day.ts
- day.ts
- Product
- services/holidays.ts
- select.tsx
- Dinacharya: docs
- validation/work-items.ts
- app/layout.tsx
- notifications.test.ts
- Blockers: functionality
- pending.ts
- createAndPlanWorkItem
- better-auth
- Sprint 8: Leave and holidays
- board/page.tsx
- next
- class-variance-authority
- member-row.tsx
- bell.tsx
- InkTag
- Testing
- Today (`/today`)
- run-due-checks.test.ts
- Implementation sprints
- Workspaces and projects: screens
- vercel.json
- Getting started
- Leave and holidays: screens
- Sprint 5: Daily plan
- work-item-notes.ts
- runDueChecks
- Sprint 3: Workspace settings and memberships
- removeEntry
- Features
- Tasks
- slug.ts
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- digest.test.ts
- actions/notifications.ts
- Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`)
- tick.ts

## God Nodes (most connected - your core abstractions)
1. `AppError` - 115 edges
2. `drizzle-orm` - 82 edges
3. `assertCan()` - 76 edges
4. `Button()` - 72 edges
5. `db` - 71 edges
6. `ok()` - 69 edges
7. `useAction()` - 67 edges
8. `vitest` - 65 edges
9. `makeOrg()` - 60 edges
10. `makeUser()` - 56 edges

## Surprising Connections (you probably didn't know these)
- `Toasts` --references--> `useAction()`  [INFERRED]
  DESIGN.md → src/lib/use-action.ts
- `Do:` --references--> `useAction()`  [INFERRED]
  DESIGN.md → src/lib/use-action.ts
- `Design inconsistencies` --references--> `FormError()`  [INFERRED]
  ISSUES.md → src/components/register/form-error.tsx
- `Capabilities and Constraints` --references--> `useAction()`  [INFERRED]
  PRODUCT.md → src/lib/use-action.ts
- `Roles and permissions` --references--> `can()`  [INFERRED]
  README.md → src/server/authz.ts

## Import Cycles
- None detected.

## Communities (118 total, 10 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "react"
Cohesion: 0.12
Nodes (19): class-variance-authority@^0.7.1, @base-ui/react, class-variance-authority, cn, react, ChangePasswordForm(), LoginPage(), PasswordInput() (+11 more)

### Community 2 - "db"
Cohesion: 0.15
Nodes (41): Task 4.2: Create with numbering, and notifications, actorFor(), makeDayPlan(), makeEntry(), makeMember(), makeOrg(), makeProject(), makeUser() (+33 more)

### Community 3 - "work-items-list.tsx"
Cohesion: 0.25
Nodes (23): OneTimePassword(), ResetPasswordDialog(), RaiseBlockerDialog(), NewItemDialog(), handleSubmit(), resetForm(), Button(), Dialog() (+15 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "schema/index.ts"
Cohesion: 0.09
Nodes (36): drizzle-orm, AppLayout(), instant, user, dayPlans, planEntries, planEntryStatusEnum, holidays (+28 more)

### Community 7 - "work-item-detail.tsx"
Cohesion: 0.11
Nodes (38): handleSubmit(), BlockerList(), BlockerRowView(), ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction() (+30 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (37): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+29 more)

### Community 11 - "lib/notifications.ts"
Cohesion: 0.16
Nodes (15): DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, itemRef(), NotificationType, PlanMissingPayload (+7 more)

### Community 12 - "work-item-detail.tsx"
Cohesion: 0.10
Nodes (32): TagInput(), TagLike, OverEstimateBadge(), PRIORITY_LABELS, PRIORITY_OPTIONS, PRIORITY_TONE, PriorityBadge(), STATUS_LABELS (+24 more)

### Community 13 - "services/workspaces.ts"
Cohesion: 0.12
Nodes (18): Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password, Task 2.5: App shell, Task 2.6: Workspaces, Task 2.8: Demo seed, first version, Tasks, CreateWorkspaceInput (+10 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "can"
Cohesion: 0.16
Nodes (16): instant, WorkItemDetailPage(), can(), createDb(), Db, UserSuggestion, WorkspaceMemberProject, WorkspaceMemberRow (+8 more)

### Community 17 - "PageContainer"
Cohesion: 0.18
Nodes (18): Loading(), BoardLoading(), ProjectLoading(), instant, ProjectPage(), WorkItemsLoading(), Loading(), SectionSkeleton() (+10 more)

### Community 18 - "services/eod.ts"
Cohesion: 0.14
Nodes (11): EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, Db, fieldError(), loadWorkspaceAndHolidays() (+3 more)

### Community 19 - "today.ts"
Cohesion: 0.19
Nodes (22): Shared names, Task 5.1: Today view, Task 8.2: Holidays service, Task 9.3: `runDueChecks`, buildDateRange(), getHolidaySet(), runWorkspace(), dueAt() (+14 more)

### Community 20 - "ok"
Cohesion: 0.16
Nodes (28): capitalize(), daysText(), EntriesList(), move(), EntryRow(), saveNote(), ErrorAlert(), ItemCode() (+20 more)

### Community 21 - "run-due-checks.ts"
Cohesion: 0.20
Nodes (17): leadRecipients(), Tx, buildDigest(), getEligibleMembers(), alreadyRan(), assertValidTimezone(), CheckKind, claimCheck() (+9 more)

### Community 22 - "services/leave.ts"
Cohesion: 0.16
Nodes (17): instant, LeavePage(), BackButton(), AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput (+9 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.09
Nodes (37): Task 4.8: Tags, handleRename(), save(), isValidTagName(), normalizeTagName(), TAG_COLORS, TagColor, deleteTagAction (+29 more)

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
Cohesion: 0.14
Nodes (20): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles, Task 2.2: Actor, session and actions, zod (+12 more)

### Community 29 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 30 - "today.ts"
Cohesion: 0.18
Nodes (21): Task 6.1: Submit and edit EOD, estimateDays, isOverEstimate(), Db, getSuggestions(), searchPlannableItems(), todaysPlannedItemIds(), Db (+13 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (42): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+34 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.10
Nodes (31): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput (+23 more)

### Community 33 - "utils.ts"
Cohesion: 0.06
Nodes (50): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+42 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "queries/projects.ts"
Cohesion: 0.22
Nodes (13): instant, ProjectLayout(), instant, ProjectMembersPage(), ProjectNav(), assertProjectManage(), Db, getProjectByKey() (+5 more)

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
Nodes (20): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, next@16.5.0 (+12 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.12
Nodes (14): @playwright/test@1.65.2, @playwright/test, WEB_TEAM_SCHEDULE, ASHA_EMAIL, ASHA_PASSWORD, LEO_EMAIL, LEO_PASSWORD, PARTIAL_EOD_NOTE (+6 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "AppError"
Cohesion: 0.10
Nodes (47): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, Likely bugs, handleResetPassword(), handleSubmit(), handleSubmit(), handleSubmit(), handleReset() (+39 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.18
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "Sprint 2: Login and Super Admin"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Test plan

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Button"
Cohesion: 0.10
Nodes (47): CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, WorkspaceAdminsForm(), AddLeaveForm(), handleSubmit(), LeaveRow() (+39 more)

### Community 50 - "Dinacharya"
Cohesion: 0.13
Nodes (15): A typical day, Alerts, Commands, Contents, Contributing, Deployment, Dinacharya, Documentation (+7 more)

### Community 52 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 53 - "db/index.ts"
Cohesion: 0.16
Nodes (15): vitest, auth, db, account, session, verification, blockers, Env (+7 more)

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
Cohesion: 0.17
Nodes (22): Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+14 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "logError"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Running the scheduler locally, logError(), logInfo(), serializeError(), runDueChecks()

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "members.tsx"
Cohesion: 0.15
Nodes (41): AdminPage(), instant, AppError(), MyLeaveList(), HolidayRowView(), HolidaysTable(), MembersTable(), ProjectRowView() (+33 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.12
Nodes (28): Task 3.2: Projects, handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField (+20 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 64 - "fixtures.ts"
Cohesion: 0.16
Nodes (18): addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, Db, DIGEST_PROJECT_KEY, DIGEST_TEAM_SCHEDULE, DIGEST_TEAM_SLUG, entryStatusFor() (+10 more)

### Community 65 - "users-tab.tsx"
Cohesion: 0.09
Nodes (37): lucide-react, sonner, AdminRow(), WorkspaceAdminsRoster(), WsAdminRow, MemberRow(), TagRowView(), MemberRow() (+29 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "services/blockers.ts"
Cohesion: 0.20
Nodes (14): handleSubmit(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema (+6 more)

### Community 69 - "Notifications: functionality"
Cohesion: 0.25
Nodes (8): Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call), Who is checked

### Community 70 - "Users and auth: functionality"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+5 more)

### Community 71 - "services/work-items.ts"
Cohesion: 0.14
Nodes (26): Task 4.5: Status, assignee, cancel and un-cancel, Task 4.6: Edit and delete, changeAssignee(), updateWorkItemSchema, cancelWorkItemAction, changeAssigneeAction, changeStatusAction, uncancelWorkItemAction (+18 more)

### Community 72 - "addEntry"
Cohesion: 0.20
Nodes (15): Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, markNoWorkAction, submitPlanAction, addEntry() (+7 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.12
Nodes (8): dotenv, main(), main(), main(), nextTickAt(), globalSetup(), root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.10
Nodes (19): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project) (+11 more)

### Community 76 - "Sprint 4: Work items and tags"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+3 more)

### Community 77 - "day.ts"
Cohesion: 0.11
Nodes (26): anyOf(), BoardSummary(), isMemberOn(), DayPlanSnapshot, EodState, eodState(), EodStateInput, LeavePart (+18 more)

### Community 78 - "day.ts"
Cohesion: 0.10
Nodes (24): Task 7.2: Board day query, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), BoardDay (+16 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "services/holidays.ts"
Cohesion: 0.22
Nodes (11): AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, removeHolidayAction, addHoliday() (+3 more)

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Dinacharya: docs"
Cohesion: 0.30
Nodes (5): Header bell (every page), Notifications: screens, Build plan, Dinacharya: docs, Docs map

### Community 83 - "validation/work-items.ts"
Cohesion: 0.20
Nodes (10): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, titleField, typeField (+2 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.15
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "notifications.test.ts"
Cohesion: 0.24
Nodes (9): Task 9.1: Bell, GET(), notifications, Db, listNotifications(), Db, markAllRead(), markRead() (+1 more)

### Community 86 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 87 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 88 - "createAndPlanWorkItem"
Cohesion: 0.29
Nodes (6): Decisions needed, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping, createAndPlanWorkItemAction, createAndPlanWorkItem()

### Community 89 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 90 - "Sprint 8: Leave and holidays"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Test plan

### Community 91 - "board/page.tsx"
Cohesion: 0.12
Nodes (20): BoardPage(), instant, toArray(), instant, parseFilters(), toArray(), WorkItemsPage(), BoardHeader() (+12 more)

### Community 92 - "next"
Cohesion: 0.10
Nodes (28): nextConfig, next, instant, WorkspaceLayout(), HolidaysPage(), instant, instant, WorkspaceSettingsLayout() (+20 more)

### Community 94 - "member-row.tsx"
Cohesion: 0.19
Nodes (20): BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), ENTRY_STATUSES, EOD_STATES, memberAnchor() (+12 more)

### Community 95 - "bell.tsx"
Cohesion: 0.19
Nodes (13): formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), Popover(), PopoverContent() (+5 more)

### Community 96 - "InkTag"
Cohesion: 0.18
Nodes (15): InkTag(), TONES, EodForm(), handleSubmit(), rowFor(), EodStatus, initialRow(), initialStatus() (+7 more)

### Community 97 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 99 - "run-due-checks.test.ts"
Cohesion: 0.13
Nodes (15): Testing, projectMembers, workspaceMembers, Db, Db, removeProjectMember(), Tx, makeBlocker() (+7 more)

### Community 100 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 101 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 103 - "Getting started"
Cohesion: 0.22
Nodes (9): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+1 more)

### Community 104 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 105 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

### Community 106 - "work-item-notes.ts"
Cohesion: 0.16
Nodes (13): Task 4.7: Notes and re-estimate, addNoteAction, deleteNoteAction, reEstimateAction, addNote(), AddNoteInput, addNoteSchema, Db (+5 more)

### Community 107 - "runDueChecks"
Cohesion: 0.60
Nodes (3): POST(), isValidCronAuth(), sha256()

### Community 108 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.22
Nodes (9): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks (+1 more)

### Community 109 - "removeEntry"
Cohesion: 0.33
Nodes (6): Task 5.2: Plan entries, removeEntryAction, loadDayPlanForActor(), removeEntry(), reorderEntries(), reopenEmptiedPlans()

### Community 110 - "Features"
Cohesion: 0.40
Nodes (5): Features, For every member, For project leads, For the Super Admin, For workspace admins

### Community 111 - "Tasks"
Cohesion: 0.50
Nodes (4): Task 8.1: Leave service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks

### Community 112 - "slug.ts"
Cohesion: 0.60
Nodes (3): handleNameChange(), isValidSlug(), slugify()

### Community 115 - "actions/notifications.ts"
Cohesion: 0.60
Nodes (3): markAllReadSchema, MarkReadInput, markReadSchema

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `work-item-detail.tsx` to `InkTag`, `users-tab.tsx`, `work-items-list.tsx`, `work-item-detail.tsx`, `Product`, `Button`, `Dinacharya`, `ok`, `pending.ts`, `Decisions and sources`, `members.tsx`, `bell.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.085) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.12310606060606061 - nodes in this community are weakly interconnected._
- **Why does `Dinacharya` connect `Dinacharya` to `overview.md`, `Features`, `Getting started`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Should `db` be split into smaller, more focused modules?**
  _Cohesion score 0.14701216287678476 - nodes in this community are weakly interconnected._
- **Why does `runDueChecks()` connect `logError` to `Testing`, `run-due-checks.test.ts`, `Implementation sprints`, `Leave and holidays: functionality`, `Scheduler: `runDueChecks(now)` and the tick`, `runDueChecks`, `Configuration and deploy`, `today.ts`, `run-due-checks.ts`, `server/seed-demo.ts`, `Sprint 8: Leave and holidays`, `Sprint 9: Scheduler and bell`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._