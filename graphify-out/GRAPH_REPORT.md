# Graph Report - dinacharya  (2026-12-09)

## Corpus Check
- 387 files · ~240,391 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2379 nodes · 8335 edges · 100 communities (90 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 208 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `70afc98f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- PasswordInput
- services/work-items.ts
- work-item-detail.tsx
- admin/page.tsx
- Work items: functionality
- db/index.ts
- today.ts
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- work-items-list.tsx
- server/seed-demo.ts
- actions/workspaces.ts
- Configuration and deploy
- Project board: functionality
- [number]/page.tsx
- services/leave.ts
- queries/work-items.ts
- work-items/page.tsx
- useAction
- session.ts
- Tasks
- services/tags.ts
- Decisions and sources
- AppError
- pending.ts
- services/day-plans.ts
- board/page.tsx
- run-due-checks.ts
- work-items/functionality.md
- Design System: Dinacharya
- button.tsx
- Sprint 9: Scheduler and bell
- tick.yml
- board/page.tsx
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
- Sprint 2: Login and Super Admin
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Button
- Dinacharya
- AGENTS.md
- day-leaf.tsx
- Sprint 6: EOD, day lock and blockers
- Sprint 8: Leave and holidays
- p/[key]/page.tsx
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
- requireActor
- Tasks
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- eslint.config.mjs
- day.ts
- PageContainer
- Product
- eod-form.tsx
- select.tsx
- Leave and holidays: screens
- Error handling
- app/layout.tsx
- Sprint 4: Work items and tags
- bell.tsx
- services/eod.ts
- next
- Surface brief: Project board (`/w/[ws]/p/[key]/board`)
- actions/blockers.ts
- Notifications: screens
- CLAUDE.md
- Implementation sprints
- Test levels
- Today (`/today`)
- Dinacharya: docs
- vercel.json
- Users and auth: screens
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
- `InkTags` --references--> `pickTagColor()`  [INFERRED]
  DESIGN.md → src/lib/tags.ts
- `Toasts` --references--> `useAction()`  [INFERRED]
  DESIGN.md → src/lib/use-action.ts
- `Do:` --references--> `useAction()`  [INFERRED]
  DESIGN.md → src/lib/use-action.ts
- `Design inconsistencies` --references--> `FormError()`  [INFERRED]
  ISSUES.md → src/components/register/form-error.tsx
- `Operations and housekeeping` --references--> `createAndPlanWorkItem()`  [INFERRED]
  ISSUES.md → src/server/services/day-plans.ts

## Import Cycles
- None detected.

## Communities (100 total, 10 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "PasswordInput"
Cohesion: 0.22
Nodes (13): ChangePasswordForm(), handleSubmit(), PasswordInput(), InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants (+5 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.06
Nodes (52): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.5: Status, assignee, cancel and un-cancel, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks (+44 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.11
Nodes (50): OneTimePassword(), ResetPasswordDialog(), BlockerList(), BlockerRowView(), RaiseBlockerDialog(), TagInput(), addName(), isSelected() (+42 more)

### Community 4 - "admin/page.tsx"
Cohesion: 0.20
Nodes (22): AdminPage(), instant, SuperAdminsRoster(), WorkspaceAdminsRoster(), HolidaysTable(), MembersTable(), ProjectsTable(), TagsTable() (+14 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (17): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+9 more)

### Community 6 - "db/index.ts"
Cohesion: 0.05
Nodes (115): Testing, Task 4.2: Create with numbering, and notifications, Task 9.1: Bell, better-auth, drizzle-orm, vitest, main(), GET (+107 more)

### Community 7 - "today.ts"
Cohesion: 0.16
Nodes (34): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), isOverEstimate(), getBoardDay(), getSuggestions() (+26 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (36): Action, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm (+28 more)

### Community 11 - "work-items-list.tsx"
Cohesion: 0.10
Nodes (35): react, TagLike, NotSubmittedBadge(), OverEstimateBadge(), PRIORITY_LABELS, PRIORITY_OPTIONS, PRIORITY_TONE, PriorityBadge() (+27 more)

### Community 12 - "server/seed-demo.ts"
Cohesion: 0.15
Nodes (29): Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+21 more)

### Community 13 - "actions/workspaces.ts"
Cohesion: 0.18
Nodes (10): handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema (+2 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "[number]/page.tsx"
Cohesion: 0.23
Nodes (10): instant, WorkItemDetailPage(), assertProjectView(), listActiveProjectMembers(), ProjectRef, resolvableBlockerIds(), WorkItemPermissions, workItemPermissions() (+2 more)

### Community 17 - "services/leave.ts"
Cohesion: 0.21
Nodes (12): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+4 more)

### Community 18 - "queries/work-items.ts"
Cohesion: 0.08
Nodes (26): Db, listMyOpenItems(), loadProjectForSearch(), MY_OPEN_ITEMS_LIMIT, MyOpenItems, plannableColumns, PlannableItemSummary, PlannableRow (+18 more)

### Community 19 - "work-items/page.tsx"
Cohesion: 0.17
Nodes (18): instant, parseFilters(), toArray(), WorkItemsPage(), Pager(), changeSize(), hrefFor(), hrefWith() (+10 more)

### Community 20 - "useAction"
Cohesion: 0.12
Nodes (38): capitalize(), daysText(), EntriesList(), move(), EntryRow(), saveNote(), ErrorAlert(), ItemCode() (+30 more)

### Community 21 - "session.ts"
Cohesion: 0.10
Nodes (26): AppLayout(), instant, can(), Resource, createDb(), Db, HolidayRow, assertProjectManage() (+18 more)

### Community 22 - "Tasks"
Cohesion: 0.07
Nodes (27): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+19 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.12
Nodes (27): Task 4.8: Tags, isValidTagName(), normalizeTagName(), pickTagColor(), Db, distinctTagNames(), findOrCreateTag(), isUniqueViolation() (+19 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "AppError"
Cohesion: 0.22
Nodes (13): Task 2.6: Workspaces, workspaceMembers, AppError, loadDayPlanForActor(), reorderEntries(), addMemberToProject(), Db, loadManagedProject() (+5 more)

### Community 26 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 27 - "services/day-plans.ts"
Cohesion: 0.07
Nodes (48): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, Likely bugs, addEntryActionSchema (+40 more)

### Community 28 - "board/page.tsx"
Cohesion: 0.18
Nodes (24): AppError(), MyLeaveList(), NotFound(), OpenBlockersPanel(), OverEstimatePanel(), DayClosed(), STATUS_LABELS, ProjectStatus() (+16 more)

### Community 29 - "run-due-checks.ts"
Cohesion: 0.07
Nodes (47): Test levels, Task 9.3: `runDueChecks`, loadHolidaySet(), boardLink(), DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload (+39 more)

### Community 30 - "work-items/functionality.md"
Cohesion: 0.10
Nodes (17): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+9 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.04
Nodes (45): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+37 more)

### Community 32 - "button.tsx"
Cohesion: 0.18
Nodes (16): @base-ui/react, cn, ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel() (+8 more)

### Community 33 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "board/page.tsx"
Cohesion: 0.20
Nodes (12): BoardPage(), instant, toArray(), anyOf(), BoardSummary(), BoardHeader(), BoardTabs(), TABS (+4 more)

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
Nodes (20): dependencies, @base-ui/react@^1.9.0, better-auth@1.6.35, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+12 more)

### Community 42 - "@playwright/test"
Cohesion: 0.08
Nodes (34): @playwright/test, WEB_TEAM_SCHEDULE, addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, ASHA_EMAIL, ASHA_PASSWORD, Db (+26 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "services/users.ts"
Cohesion: 0.11
Nodes (35): Notes, Super Admins (user's call, 2026-12-08), Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, UpdateMyNameInput, updateMyNameSchema, userNameSchema, addExistingUserSchema (+27 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "Sprint 2: Login and Super Admin"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Test plan

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Button"
Cohesion: 0.07
Nodes (59): CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, SuperAdminForm(), handleSubmit(), SuperAdminRow, WorkspaceAdminsForm() (+51 more)

### Community 50 - "Dinacharya"
Cohesion: 0.07
Nodes (30): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, A typical day, Alerts (+22 more)

### Community 52 - "day-leaf.tsx"
Cohesion: 0.05
Nodes (77): Decisions needed, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping, date-fns, @date-fns/tz, instant, TodayPage() (+69 more)

### Community 53 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 54 - "Sprint 8: Leave and holidays"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+4 more)

### Community 55 - "p/[key]/page.tsx"
Cohesion: 0.36
Nodes (7): instant, ProjectPage(), Card(), CardContent(), CardDescription(), CardHeader(), CardTitle()

### Community 56 - "result.ts"
Cohesion: 0.10
Nodes (27): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles, Task 2.2: Actor, session and actions, zod, ChangePasswordPage() (+19 more)

### Community 57 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 58 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 59 - "users-tab.tsx"
Cohesion: 0.09
Nodes (39): lucide-react, SuperAdminLine(), handleResetPassword(), AdminRow(), handleResetPassword(), WsAdminRow, MemberRow(), NO_SUGGESTIONS (+31 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "members.tsx"
Cohesion: 0.13
Nodes (24): sonner, HolidayRowView(), MemberRow(), ProjectRowView(), handleRename(), COLOR_NAMES, TagRow, TagRowView() (+16 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.11
Nodes (25): Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema (+17 more)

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
Cohesion: 0.14
Nodes (14): Acceptance criteria, Account creation, Changing your own name (user's call, 2026-12-08), Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules (+6 more)

### Community 71 - "requireActor"
Cohesion: 0.15
Nodes (22): instant, WorkspaceLayout(), HolidaysPage(), instant, instant, WorkspaceSettingsLayout(), instant, ProjectsPage() (+14 more)

### Community 72 - "Tasks"
Cohesion: 0.33
Nodes (6): Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password, Task 2.5: App shell, Task 2.8: Demo seed, first version, Tasks

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.14
Nodes (9): dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, main(), main(), parseAt(), root (+1 more)

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.12
Nodes (16): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Empty state, EOD form (per project), Morning plan (per project), Project heading, Today's entries (during the day) (+8 more)

### Community 76 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 77 - "day.ts"
Cohesion: 0.08
Nodes (37): Task 7.2: Board day query, Db, effectiveEntryStatus(), effectiveEodNote(), isMemberOn(), BoardDay, BoardTag, Db (+29 more)

### Community 78 - "PageContainer"
Cohesion: 0.31
Nodes (11): Loading(), BoardLoading(), ProjectLoading(), WorkItemsLoading(), Loading(), SectionSkeleton(), SettingsLoading(), PageContainer() (+3 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "eod-form.tsx"
Cohesion: 0.13
Nodes (25): LeaveRow(), PART_LABELS, InkTag(), TONES, EodForm(), handleSubmit(), rowFor(), showFieldErrors() (+17 more)

### Community 81 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 82 - "Leave and holidays: screens"
Cohesion: 0.50
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 83 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 84 - "app/layout.tsx"
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "Sprint 4: Work items and tags"
Cohesion: 0.29
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 86 - "bell.tsx"
Cohesion: 0.05
Nodes (41): class-variance-authority@^0.7.1, class-variance-authority, GET(), fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead() (+33 more)

### Community 87 - "services/eod.ts"
Cohesion: 0.18
Nodes (10): estimateDays, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, Db, fieldError() (+2 more)

### Community 88 - "next"
Cohesion: 0.10
Nodes (19): nextConfig, next, instant, LeavePage(), instant, ProfilePage(), instant, ProjectLayout() (+11 more)

### Community 90 - "actions/blockers.ts"
Cohesion: 0.20
Nodes (12): handleSubmit(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema (+4 more)

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 96 - "Test levels"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification (future work), Testing

### Community 99 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 109 - "Users and auth: screens"
Cohesion: 0.29
Nodes (7): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, `/profile`: your own details (user's call, 2026-12-08), Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

## Knowledge Gaps
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `useAction` to `button.tsx`, `PasswordInput`, `work-item-detail.tsx`, `work-items-list.tsx`, `Product`, `eod-form.tsx`, `Button`, `Dinacharya`, `bell.tsx`, `Decisions and sources`, `pending.ts`, `users-tab.tsx`, `members.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06352087114337568 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `services/work-items.ts`, `admin/page.tsx`, `db/index.ts`, `today.ts`, `authz.test.ts`, `server/seed-demo.ts`, `[number]/page.tsx`, `services/leave.ts`, `queries/work-items.ts`, `work-items/page.tsx`, `session.ts`, `services/tags.ts`, `services/day-plans.ts`, `board/page.tsx`, `services/users.ts`, `p/[key]/page.tsx`, `result.ts`, `actions/projects.ts`, `requireActor`, `day.ts`, `services/eod.ts`, `next`, `actions/blockers.ts`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10765027322404372 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `db/index.ts` to `services/work-items.ts`, `today.ts`, `server/seed-demo.ts`, `services/leave.ts`, `queries/work-items.ts`, `session.ts`, `services/tags.ts`, `AppError`, `services/day-plans.ts`, `run-due-checks.ts`, `board/page.tsx`, `package.json`, `dependencies`, `@playwright/test`, `services/users.ts`, `result.ts`, `actions/projects.ts`, `requireActor`, `dotenv`, `day.ts`, `bell.tsx`, `services/eod.ts`, `next`, `actions/blockers.ts`?**
  _High betweenness centrality (0.048) - this node is a cross-community bridge._
- **Should `Work items: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._