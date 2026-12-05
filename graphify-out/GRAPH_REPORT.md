# Graph Report - dinacharya  (2026-12-05)

## Corpus Check
- 354 files · ~187,246 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2140 nodes · 7258 edges · 104 communities (95 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 165 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3b4e7604`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db
- actions/users.ts
- work-item-notes.ts
- Daily plan and EOD: functionality
- Work items: functionality
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- schema/index.ts
- work-item-detail.tsx
- Tasks
- Configuration and deploy
- Project board: functionality
- run-due-checks.ts
- Skeleton
- Day tab
- action.ts
- Button
- board/page.tsx
- services/workspaces.ts
- services/tags.ts
- Decisions and sources
- env.ts
- summary.ts
- Users and auth: screens
- work-item-notes.ts
- runDueChecks
- p/[key]/page.tsx
- Design System: Dinacharya
- services/day-plans.ts
- server/auth.ts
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
- run-due-checks.test.ts
- use-action.ts
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- time.ts
- Dinacharya
- AGENTS.md
- notifications/screens.md
- queries/work-items.ts
- Error handling
- Implementation sprints
- useAction
- work-items-list.tsx
- format.ts
- services/leave.ts
- Data model
- Actor
- actions/projects.ts
- Operations (pilot)
- Blockers: functionality
- users-tab.tsx
- Architecture overview
- createWorkItem
- overview.md
- Notifications: functionality
- Users and auth: functionality
- services/work-items.ts
- Tasks
- Leave and holidays: functionality
- server/seed.ts
- tick-loop.ts
- day-lock.ts
- getProjectByKey
- actions/notifications.ts
- Product
- validation/work-items.ts
- select.tsx
- Dinacharya: docs
- workItemLink
- app/layout.tsx
- eslint.config.mjs
- `/today`: the member's home page
- Sprint 3: Workspace settings and memberships
- useNotifications
- logError
- Work items: screens
- utils.ts
- db/index.ts
- Blockers: screens
- member-row.tsx
- button.tsx
- tabs.tsx
- Testing
- Today (`/today`)
- drizzle-kit
- proxy.ts
- button.tsx
- Authentication and permissions
- Surface brief: Login (`/login`) and Change password (`/change-password`)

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
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 6.4: Blockers` --references--> `leadRecipients()`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/notify.ts
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts
- `Do:` --references--> `useAction()`  [INFERRED]
  DESIGN.md → src/lib/use-action.ts
- `Capabilities and Constraints` --references--> `useAction()`  [INFERRED]
  PRODUCT.md → src/lib/use-action.ts

## Import Cycles
- None detected.

## Communities (104 total, 9 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db"
Cohesion: 0.14
Nodes (51): Testing, vitest, db, actorFor(), APP_AND_AUTH_TABLES, resetDb(), Db, makeBlocker() (+43 more)

### Community 2 - "actions/users.ts"
Cohesion: 0.17
Nodes (11): handleSubmit(), handleSubmit(), addExistingUserSchema, createUserAction, createUserSchema, createWsAdminAction, createWsAdminSchema, removeFromWorkspaceSchema (+3 more)

### Community 3 - "work-item-notes.ts"
Cohesion: 0.25
Nodes (10): Task 4.7: Notes and re-estimate, notify(), addNote(), AddNoteInput, addNoteSchema, Db, DeleteNoteInput, deleteNoteSchema (+2 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "server/seed-demo.ts"
Cohesion: 0.16
Nodes (19): handleSubmit(), createProjectAction, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor() (+11 more)

### Community 7 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (37): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+29 more)

### Community 11 - "schema/index.ts"
Cohesion: 0.11
Nodes (31): drizzle-orm, user, blockers, dayPlans, planEntries, planEntryStatusEnum, holidays, leavePartEnum (+23 more)

### Community 12 - "work-item-detail.tsx"
Cohesion: 0.24
Nodes (15): ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription() (+7 more)

### Community 13 - "Tasks"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.2: Create with numbering, and notifications, Task 4.3: Days worked (+4 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "run-due-checks.ts"
Cohesion: 0.08
Nodes (44): main(), parseAt(), DigestSections(), memberLink(), ItemRef(), Section(), boardLink(), DigestMember (+36 more)

### Community 17 - "Skeleton"
Cohesion: 0.36
Nodes (6): Loading(), BoardLoading(), Loading(), SectionSkeleton(), SettingsLoading(), Skeleton()

### Community 18 - "Day tab"
Cohesion: 0.18
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "action.ts"
Cohesion: 0.20
Nodes (12): Task 2.2: Actor, session and actions, zod@4.6.7, zod, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema (+4 more)

### Community 20 - "Button"
Cohesion: 0.18
Nodes (29): CreateUserForm(), OneTimePassword(), ResetPasswordDialog(), RaiseBlockerDialog(), handleSubmit(), NewItemDialog(), TYPE_OPTIONS, Button() (+21 more)

### Community 21 - "board/page.tsx"
Cohesion: 0.09
Nodes (73): nextConfig, lucide-react, next, AdminPage(), instant, AppError(), MyLeaveList(), BoardPage() (+65 more)

### Community 22 - "services/workspaces.ts"
Cohesion: 0.18
Nodes (10): handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema (+2 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.12
Nodes (27): Task 4.8: Tags, isValidTagName(), normalizeTagName(), TAG_COLORS, TagColor, searchTagsAction, ProjectTag, Db (+19 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "env.ts"
Cohesion: 0.07
Nodes (27): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+19 more)

### Community 26 - "summary.ts"
Cohesion: 0.12
Nodes (24): DayPlanSnapshot, EodState, eodState(), EodStateInput, LeavePart, PlanState, planState(), PlanStateInput (+16 more)

### Community 27 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 28 - "work-item-notes.ts"
Cohesion: 0.28
Nodes (7): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema

### Community 29 - "runDueChecks"
Cohesion: 0.08
Nodes (26): Test levels, Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service (+18 more)

### Community 30 - "p/[key]/page.tsx"
Cohesion: 0.18
Nodes (11): instant, ProjectPage(), instant, BoardHeader(), BoardTabs(), PageHeader(), Card(), CardContent() (+3 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (39): Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs, Do: (+31 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.05
Nodes (82): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker (+74 more)

### Community 33 - "server/auth.ts"
Cohesion: 0.14
Nodes (12): better-auth, main(), GET, POST, changePasswordSchema, auth, account, session (+4 more)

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
Nodes (19): dependencies, @base-ui/react@^1.9.0, better-auth@1.6.35, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+11 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.09
Nodes (30): @playwright/test, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD, Db (+22 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "AppError"
Cohesion: 0.10
Nodes (43): Task 2.6: Workspaces, Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), assertCan(), projectMembers, workspaceMembers, loadProjectForSearch() (+35 more)

### Community 45 - "run-due-checks.test.ts"
Cohesion: 0.20
Nodes (6): JOINED, THU_0115, THU_0315, WED_1115, WED_1915, WED_2315

### Community 46 - "use-action.ts"
Cohesion: 0.17
Nodes (16): ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, PasswordInput(), InputGroup(), InputGroupAddon(), inputGroupAddonVariants (+8 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "time.ts"
Cohesion: 0.12
Nodes (37): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), isOverEstimate(), isMemberOn() (+29 more)

### Community 50 - "Dinacharya"
Cohesion: 0.50
Nodes (3): Commands, Dinacharya, Local setup

### Community 52 - "notifications/screens.md"
Cohesion: 0.40
Nodes (5): `/admin`: Workspaces section (Super Admin only), App header (every page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 53 - "queries/work-items.ts"
Cohesion: 0.06
Nodes (32): instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemsTally(), WorkItemsTitle(), estimateDays, BoardDay (+24 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 56 - "useAction"
Cohesion: 0.08
Nodes (57): react, CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, WorkspaceAdminsForm(), AddLeaveForm(), handleSubmit() (+49 more)

### Community 57 - "work-items-list.tsx"
Cohesion: 0.07
Nodes (49): TABS, TABS, InkTag(), TONES, ProjectNav(), TagInput(), TagLike, Spinner() (+41 more)

### Community 58 - "format.ts"
Cohesion: 0.42
Nodes (6): BlockerRowView(), formatDate(), formatDateTime(), inZone(), resolveBlockerAction, INSTANT

### Community 59 - "services/leave.ts"
Cohesion: 0.20
Nodes (13): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+5 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "Actor"
Cohesion: 0.28
Nodes (6): AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema

### Community 62 - "actions/projects.ts"
Cohesion: 0.11
Nodes (28): Task 3.2: Projects, handleSubmit(), handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField (+20 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.25
Nodes (8): Checks after any change, If Vercel suspends the Hobby project, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password, Rotate `CRON_SECRET`, Run a migration before a deploy

### Community 64 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 65 - "users-tab.tsx"
Cohesion: 0.08
Nodes (39): next-themes, sonner, AdminRow(), handleResetPassword(), WorkspaceAdminsRoster(), WsAdminRow, TagRowView(), handleRename() (+31 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "createWorkItem"
Cohesion: 0.29
Nodes (14): Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, addProjectMember(), addWorkspaceMember(), ensureWorkspaceMember(), createUser() (+6 more)

### Community 68 - "overview.md"
Cohesion: 0.18
Nodes (3): Header bell (every page), Notifications: screens, Features

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 71 - "services/work-items.ts"
Cohesion: 0.14
Nodes (26): Task 4.5: Status, assignee, cancel and un-cancel, Task 4.6: Edit and delete, changeAssignee(), cancelWorkItemAction, changeAssigneeAction, changeStatusAction, deleteWorkItemAction, uncancelWorkItemAction (+18 more)

### Community 72 - "Tasks"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+4 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.14
Nodes (12): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave (+4 more)

### Community 74 - "server/seed.ts"
Cohesion: 0.19
Nodes (7): pg@8.23.1, dotenv@18.0.10, dotenv, pg, globalSetup(), root, root

### Community 76 - "day-lock.ts"
Cohesion: 0.26
Nodes (9): Task 7.2: Board day query, Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), getWorkItemDetail() (+1 more)

### Community 77 - "getProjectByKey"
Cohesion: 0.36
Nodes (7): can(), ProjectRef, resolvableBlockerIds(), WorkItemPermissions, workItemPermissions(), item, project

### Community 78 - "actions/notifications.ts"
Cohesion: 0.36
Nodes (6): Task 9.1: Bell, markAllReadSchema, MarkReadInput, markReadSchema, markAllRead(), markRead()

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "validation/work-items.ts"
Cohesion: 0.19
Nodes (11): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, titleField, typeField (+3 more)

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 83 - "workItemLink"
Cohesion: 0.39
Nodes (6): BlockerList(), BoardBlockerList(), toBlockerRow(), workItemLink(), BoardBlocker, BlockerRow

### Community 84 - "app/layout.tsx"
Cohesion: 0.18
Nodes (8): archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider(), Toaster(), TooltipProvider()

### Community 85 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 86 - "`/today`: the member's home page"
Cohesion: 0.29
Nodes (7): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD

### Community 87 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 88 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

### Community 89 - "logError"
Cohesion: 0.53
Nodes (3): logError(), logInfo(), serializeError()

### Community 90 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 91 - "utils.ts"
Cohesion: 0.06
Nodes (47): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+39 more)

### Community 92 - "db/index.ts"
Cohesion: 0.07
Nodes (55): GET(), AppLayout(), instant, instant, WorkspaceLayout(), instant, ProjectLayout(), instant (+47 more)

### Community 93 - "Blockers: screens"
Cohesion: 0.50
Nodes (4): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries)

### Community 94 - "member-row.tsx"
Cohesion: 0.23
Nodes (16): capitalize(), EntryItem(), MemberRow(), attentionFirst(), ENTRY_STATUSES, EOD_STATES, memberAnchor(), needsAttention() (+8 more)

### Community 95 - "button.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 97 - "Testing"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification (future work), Testing

### Community 103 - "button.tsx"
Cohesion: 0.17
Nodes (7): class-variance-authority@^0.7.1, @base-ui/react, class-variance-authority, cn, Badge(), badgeVariants, buttonVariantsBase

### Community 105 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

## Knowledge Gaps
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `runDueChecks()` connect `runDueChecks` to `logError`, `Notifications: functionality`, `server/seed-demo.ts`, `Leave and holidays: functionality`, `Scheduler: `runDueChecks(now)` and the tick`, `run-due-checks.test.ts`, `Configuration and deploy`, `run-due-checks.ts`, `time.ts`, `Implementation sprints`, `env.ts`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `db` be split into smaller, more focused modules?**
  _Cohesion score 0.13528693528693528 - nodes in this community are weakly interconnected._
- **Why does `can()` connect `getProjectByKey` to `Architecture overview`, `authz.test.ts`, `AppError`, `time.ts`, `Implementation sprints`, `db/index.ts`, `runDueChecks`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `schema/index.ts` to `db`, `work-item-notes.ts`, `server/seed-demo.ts`, `run-due-checks.ts`, `board/page.tsx`, `services/tags.ts`, `summary.ts`, `services/day-plans.ts`, `server/auth.ts`, `package.json`, `dependencies`, `fixtures.ts`, `AppError`, `run-due-checks.test.ts`, `time.ts`, `queries/work-items.ts`, `services/leave.ts`, `actions/projects.ts`, `services/work-items.ts`, `server/seed.ts`, `day-lock.ts`, `db/index.ts`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `Work items: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `Sprint 10: Pilot deploy` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._