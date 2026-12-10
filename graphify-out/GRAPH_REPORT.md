# Graph Report - dinacharya  (2026-12-10)

## Corpus Check
- 421 files · ~274,830 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2563 nodes · 9195 edges · 115 communities (109 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 257 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `df181775`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- services/users.ts
- services/work-items.ts
- work-item-detail.tsx
- queries/work-items.ts
- Work items: functionality
- useAction
- work-items/page.tsx
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- field.tsx
- Label
- services/workspaces.ts
- Configuration and deploy
- Project board: functionality
- can
- result.ts
- today.ts
- server/seed-demo.ts
- work-items-list.tsx
- session.ts
- Tasks
- services/tags.ts
- Decisions and sources
- localDate
- users-tab.tsx
- actions/day-plans.ts
- read.ts
- fixtures.ts
- Workspaces and projects: screens
- Design System: Dinacharya
- work-item-detail.tsx
- Sprint 9: Scheduler and bell
- tick.yml
- drizzle-orm
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- @playwright/test
- scripts
- run-due-checks.ts
- project-board/screens.md
- eod-form.tsx
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- FormError
- Dinacharya
- Tasks
- db/index.ts
- api-token-auth.ts
- queries/projects.ts
- Sprint 7: Project board and 30-day summary
- validation/work-items.ts
- Tasks
- today-sections.tsx
- write.ts
- Data model
- server/seed.ts
- actions/projects.ts
- Operations (pilot)
- tick-loop.ts
- Sprint 3: Workspace settings and memberships
- Architecture overview
- Daily plan and EOD: functionality
- overview.md
- Notifications: functionality
- Users and auth: functionality
- PasswordInput
- day-leaf.tsx
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- pending.ts
- summary.ts
- services/api-tokens.ts
- Product
- switcher.ts
- member-row.tsx
- visibleWorkItem
- next
- app/layout.tsx
- board-dateline.tsx
- select.tsx
- WsClock
- change-password/form.tsx
- admin/page.tsx
- Blockers: functionality
- better-auth
- 30-day member summary
- Implementation sprints
- docs/README.md
- Work items: screens
- Sprint 4: Work items and tags
- actions/blockers.ts
- Today (`/today`)
- actions/holidays.ts
- bell.tsx
- projects/[key]/page.tsx
- vercel.json
- services/leave.ts
- Authentication and permissions
- Blockers: screens
- requireActor
- scripts/migrate-on-build.ts
- AI assistant access (MCP): functionality
- Users and auth: screens
- Testing
- Error handling
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- getActor
- AGENTS.md

## God Nodes (most connected - your core abstractions)
1. `AppError` - 130 edges
2. `drizzle-orm` - 97 edges
3. `Button()` - 84 edges
4. `db` - 83 edges
5. `assertCan()` - 79 edges
6. `useAction()` - 79 edges
7. `vitest` - 78 edges
8. `ok()` - 76 edges
9. `makeOrg()` - 74 edges
10. `makeUser()` - 71 edges

## Surprising Connections (you probably didn't know these)
- `Your open items (user's call, 2026-12-08)` --references--> `listMyOpenItems()`  [INFERRED]
  docs/features/daily-plan-and-eod/functionality.md → src/server/queries/plannable.ts
- `Task 6.3: Yesterday section` --references--> `TodayView`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/queries/today.ts
- `Soft delete and soft remove` --references--> `createAndPlanWorkItem()`  [INFERRED]
  docs/architecture/data-model.md → src/server/services/day-plans.ts
- `Operations and housekeeping` --references--> `createAndPlanWorkItem()`  [INFERRED]
  ISSUES.md → src/server/services/day-plans.ts
- `Task 4.6: Edit and delete` --references--> `updateWorkItem()`  [INFERRED]
  docs/sprints/sprint-04-work-items-and-tags.md → src/server/services/work-items.ts

## Import Cycles
- None detected.

## Communities (115 total, 6 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "services/users.ts"
Cohesion: 0.10
Nodes (35): Super Admins (user's call, 2026-12-08), Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, main(), addExistingUserSchema (+27 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.09
Nodes (50): Task 4.5: Status, assignee, cancel and un-cancel, excerpt(), addNoteAction, deleteNoteAction, assertCan(), actorName(), Db, notify() (+42 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.12
Nodes (42): ApiTokens(), CopyBlock(), LIFETIMES, NewTokenDialog(), handleCreate(), TokenRow(), TokenSetup(), OneTimePassword() (+34 more)

### Community 4 - "queries/work-items.ts"
Cohesion: 0.09
Nodes (21): estimateDays, isOverEstimate(), EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, BoardTag (+13 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+8 more)

### Community 6 - "useAction"
Cohesion: 0.16
Nodes (35): AssignedByMeList(), AssignedToMeSection(), capitalize(), daysText(), EntriesList(), move(), EntryRow(), saveNote() (+27 more)

### Community 7 - "work-items/page.tsx"
Cohesion: 0.06
Nodes (49): Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), Loading(), BoardLoading(), ProjectLoading(), instant, ProjectPage(), WorkItemsLoading() (+41 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (38): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+30 more)

### Community 11 - "field.tsx"
Cohesion: 0.11
Nodes (9): class-variance-authority@^0.7.1, class-variance-authority, Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator(), TabsList() (+1 more)

### Community 12 - "Label"
Cohesion: 0.16
Nodes (23): AddLeaveForm(), handleSubmit(), LeaveRow(), PART_LABELS, AddMemberForm(), handleSubmit(), RoleField(), BoardFilters() (+15 more)

### Community 13 - "services/workspaces.ts"
Cohesion: 0.15
Nodes (13): handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema (+5 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.22
Nodes (11): Notes, Acceptance criteria, Access rule, Data shown, Project board: functionality, What each role sees on a board (user's call, 2026-12-07), Who can see it, Who did what on a date (+3 more)

### Community 16 - "can"
Cohesion: 0.27
Nodes (10): instant, WorkItemDetailPage(), can(), canDeleteWorkItem(), ProjectRef, resolvableBlockerIds(), WorkItemPermissions, workItemPermissions() (+2 more)

### Community 17 - "result.ts"
Cohesion: 0.22
Nodes (13): Task 2.2: Actor, session and actions, zod, UpdateMyNameInput, updateMyNameSchema, userNameSchema, defineAction(), changePasswordSchema, ActionResult (+5 more)

### Community 18 - "today.ts"
Cohesion: 0.12
Nodes (29): F1. Assignee on create, and "assigned to you" on Today, Questions to settle first, What the owner asked for (2026-12-10), What to build, AssignedByMeItem, AssignedToMeItem, Db, getSuggestions() (+21 more)

### Community 19 - "server/seed-demo.ts"
Cohesion: 0.13
Nodes (33): Task 2.6: Workspaces, Task 3.3: Project members and leads, How it works today, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace() (+25 more)

### Community 20 - "work-items-list.tsx"
Cohesion: 0.09
Nodes (38): @base-ui/react, cn, react, TagLike, Badge(), badgeVariants, NotSubmittedBadge(), OverEstimateBadge() (+30 more)

### Community 21 - "session.ts"
Cohesion: 0.15
Nodes (17): instant, createDb(), holidays, workspaceMembers, workspaces, Db, HolidayRow, Db (+9 more)

### Community 22 - "Tasks"
Cohesion: 0.12
Nodes (16): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+8 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.10
Nodes (32): Task 4.8: Tags, handleRename(), isValidTagName(), normalizeTagName(), pickTagColor(), TagColor, deleteTagAction, recolorTagAction (+24 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "localDate"
Cohesion: 0.22
Nodes (22): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 8.2: Holidays service, Task 9.3: `runDueChecks`, getHolidaySet(), getDaysWorked(), submitEod() (+14 more)

### Community 26 - "users-tab.tsx"
Cohesion: 0.11
Nodes (31): SuperAdminForm(), handleSubmit(), SuperAdminLine(), handleResetPassword(), SuperAdminRow, AdminRow(), handleResetPassword(), WsAdminRow (+23 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.08
Nodes (34): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput (+26 more)

### Community 28 - "read.ts"
Cohesion: 0.07
Nodes (47): AI assistant access (MCP) follow-ups, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping, @modelcontextprotocol/server, DELETE, GET, handle() (+39 more)

### Community 29 - "fixtures.ts"
Cohesion: 0.14
Nodes (20): addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, Db, DIGEST_PROJECT_KEY, DIGEST_TEAM_SCHEDULE, DIGEST_TEAM_SLUG, entryStatusFor() (+12 more)

### Community 30 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.04
Nodes (45): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+37 more)

### Community 32 - "work-item-detail.tsx"
Cohesion: 0.09
Nodes (42): BlockerList(), BlockerRowView(), ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel() (+34 more)

### Community 33 - "Sprint 9: Scheduler and bell"
Cohesion: 0.09
Nodes (23): Test levels, Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow (+15 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "drizzle-orm"
Cohesion: 0.17
Nodes (19): drizzle-orm, session, user, verification, blockers, planEntryStatusEnum, leavePartEnum, leaves (+11 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.08
Nodes (34): eslintConfig, devDependencies, drizzle-kit@0.31.11, eslint@^10, eslint-config-next@16.5.0, @modelcontextprotocol/client@2.5.0, @playwright/test@1.65.2, tailwindcss@4.3.3 (+26 more)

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
Nodes (19): dependencies, @base-ui/react@^1.9.0, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0, @modelcontextprotocol/server@2.5.0 (+11 more)

### Community 42 - "@playwright/test"
Cohesion: 0.11
Nodes (16): @playwright/test, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, ASHA_EMAIL, ASHA_PASSWORD, LEO_EMAIL, LEO_PASSWORD, PARTIAL_EOD_NOTE (+8 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "run-due-checks.ts"
Cohesion: 0.15
Nodes (23): main(), parseAt(), boardLink(), leadRecipients(), Tx, buildDigest(), getEligibleMembers(), alreadyRan() (+15 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "eod-form.tsx"
Cohesion: 0.23
Nodes (15): EodForm(), handleSubmit(), rowFor(), showFieldErrors(), EodRow(), EodStatus, initialRow(), initialStatus() (+7 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "FormError"
Cohesion: 0.11
Nodes (32): CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, ProfileForm(), handleSubmit(), CreateProjectForm(), handleSubmit() (+24 more)

### Community 50 - "Dinacharya"
Cohesion: 0.07
Nodes (30): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, A typical day, Alerts (+22 more)

### Community 51 - "Tasks"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+4 more)

### Community 52 - "db/index.ts"
Cohesion: 0.06
Nodes (97): Testing, Task 4.2: Create with numbering, and notifications, vitest, main(), POST(), register(), assertLocalDatabase(), LOCAL_HOSTNAMES (+89 more)

### Community 53 - "api-token-auth.ts"
Cohesion: 0.35
Nodes (8): Db, resolveTokenActor(), displayPrefix(), generateToken(), hashToken(), parseBearer(), TOKEN_PREFIX, apiTokens

### Community 54 - "queries/projects.ts"
Cohesion: 0.28
Nodes (7): instant, ProjectsPage(), Db, listProjects(), ProjectMemberCandidate, ProjectMemberRow, ProjectRow

### Community 55 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.08
Nodes (23): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+15 more)

### Community 56 - "validation/work-items.ts"
Cohesion: 0.18
Nodes (12): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, requiredTagsField, titleField (+4 more)

### Community 57 - "Tasks"
Cohesion: 0.29
Nodes (7): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 58 - "today-sections.tsx"
Cohesion: 0.25
Nodes (11): DayClosed(), STATUS_LABELS, ProjectStatus(), TodaySections(), YesterdayEod(), formatDay(), ASSIGNEE_MINE, workItemsLink() (+3 more)

### Community 59 - "write.ts"
Cohesion: 0.13
Nodes (40): Write tools (built), Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, Likely bugs (+32 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "server/seed.ts"
Cohesion: 0.40
Nodes (4): main(), Db, SeedInput, SeedResult

### Community 62 - "actions/projects.ts"
Cohesion: 0.13
Nodes (25): Task 3.2: Projects, AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField, ProjectIdInput (+17 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.22
Nodes (9): AI assistant tokens, Checks after any change, If Vercel suspends the Hobby project, Migrations, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password (+1 more)

### Community 65 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.15
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan, Coverage, Done when (+4 more)

### Community 66 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 67 - "Daily plan and EOD: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+8 more)

### Community 68 - "overview.md"
Cohesion: 0.22
Nodes (5): graphify, AI assistant access (MCP): screens, `/profile`: AI assistant access section (2026-12-10), Header bell (every page), Notifications: screens

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Account creation, Changing your own name (user's call, 2026-12-08), Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules (+6 more)

### Community 71 - "PasswordInput"
Cohesion: 0.19
Nodes (15): WorkspaceAdminsForm(), handleSubmit(), AddHolidayForm(), LoginPage(), PasswordInput(), InputGroup(), InputGroupAddon(), inputGroupAddonVariants (+7 more)

### Community 72 - "day-leaf.tsx"
Cohesion: 0.11
Nodes (31): Decisions needed, instant, TodayPage(), dayHref(), DayLeaf(), eodLine(), LEAVE_TEXT, Line (+23 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.14
Nodes (12): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave (+4 more)

### Community 74 - "dotenv"
Cohesion: 0.23
Nodes (5): dotenv@18.0.10, dotenv, globalSetup(), root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 77 - "summary.ts"
Cohesion: 0.09
Nodes (37): Read tools (built), Task 7.2: Board day query, Task 8.1: Leave service, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), Db, effectiveEntryStatus(), effectiveEodNote() (+29 more)

### Community 78 - "services/api-tokens.ts"
Cohesion: 0.22
Nodes (13): createApiTokenActionSchema, CreateApiTokenInput, createApiTokenSchema, revokeApiTokenActionSchema, revokeApiTokenSchema, activeAt(), ApiTokenRow, createApiToken() (+5 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "switcher.ts"
Cohesion: 0.38
Nodes (5): AppLayout(), instant, Db, listSwitcher(), SwitcherProject

### Community 81 - "member-row.tsx"
Cohesion: 0.14
Nodes (31): BoardPage(), instant, toArray(), anyOf(), BoardSummary(), BoardBlockerList(), toBlockerRow(), capitalize() (+23 more)

### Community 82 - "visibleWorkItem"
Cohesion: 0.29
Nodes (7): Dinacharya: future tasks, F2. Every member sees every work item, How it works today, Questions to settle first, What the owner asked for (2026-12-10), What to build, visibleWorkItem()

### Community 83 - "next"
Cohesion: 0.10
Nodes (20): nextConfig, lucide-react, next, TABS, instant, AppHeader(), HeaderUser, initials() (+12 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.17
Nodes (9): next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider(), Toaster() (+1 more)

### Community 85 - "board-dateline.tsx"
Cohesion: 0.15
Nodes (20): date-fns, @date-fns/tz, AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline(), DueRow(), nextDue() (+12 more)

### Community 86 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 87 - "WsClock"
Cohesion: 0.38
Nodes (4): Db, EligibleMember, WsClock, kolkata

### Community 88 - "change-password/form.tsx"
Cohesion: 0.33
Nodes (7): sonner, ChangePasswordForm(), handleSubmit(), errorMessage(), RunOptions, run(), changePassword

### Community 89 - "admin/page.tsx"
Cohesion: 0.13
Nodes (47): AdminPage(), instant, SuperAdminsRoster(), WorkspaceAdminsRoster(), AppError(), MyLeaveList(), HolidayRowView(), HolidaysTable() (+39 more)

### Community 90 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 91 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 92 - "30-day member summary"
Cohesion: 0.33
Nodes (6): 30-day member summary, Data, Filters, Metrics per member (this project only), Range, Visibility (agent's call)

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "docs/README.md"
Cohesion: 0.22
Nodes (4): Features, Build plan, Dinacharya: docs, Docs map

### Community 95 - "Work items: screens"
Cohesion: 0.33
Nodes (6): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 96 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 97 - "actions/blockers.ts"
Cohesion: 0.28
Nodes (7): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema

### Community 99 - "actions/holidays.ts"
Cohesion: 0.19
Nodes (13): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+5 more)

### Community 100 - "bell.tsx"
Cohesion: 0.05
Nodes (53): Task 9.1: Bell, GET(), fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead() (+45 more)

### Community 101 - "projects/[key]/page.tsx"
Cohesion: 0.53
Nodes (5): instant, ProjectMembersPage(), assertProjectManage(), listProjectMemberCandidates(), listProjectMembers()

### Community 103 - "services/leave.ts"
Cohesion: 0.15
Nodes (15): instant, LeavePage(), AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema (+7 more)

### Community 104 - "Authentication and permissions"
Cohesion: 0.40
Nodes (5): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles

### Community 105 - "Blockers: screens"
Cohesion: 0.50
Nodes (4): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries)

### Community 106 - "requireActor"
Cohesion: 0.15
Nodes (19): instant, ProfilePage(), instant, WorkspaceLayout(), instant, ProjectLayout(), HolidaysPage(), instant (+11 more)

### Community 107 - "scripts/migrate-on-build.ts"
Cohesion: 0.46
Nodes (5): pg@8.23.1, pg, main(), directDatabaseUrl(), shouldMigrateOnBuild()

### Community 108 - "AI assistant access (MCP): functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, AI assistant access (MCP): functionality, Connecting an assistant, Edge cases, Inputs, Personal access tokens, Purpose (user's call, 2026-12-09), The MCP server (`/api/mcp`) (+2 more)

### Community 109 - "Users and auth: screens"
Cohesion: 0.29
Nodes (7): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, `/profile`: your own details (user's call, 2026-12-08), Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 110 - "Testing"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification (future work), Testing

### Community 112 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 116 - "getActor"
Cohesion: 0.67
Nodes (3): ChangePasswordPage(), instant, getActor()

## Knowledge Gaps
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useAction()` connect `useAction` to `work-item-detail.tsx`, `work-item-detail.tsx`, `bell.tsx`, `PasswordInput`, `Label`, `pending.ts`, `eod-form.tsx`, `Product`, `FormError`, `Dinacharya`, `work-items-list.tsx`, `Decisions and sources`, `admin/page.tsx`, `users-tab.tsx`, `change-password/form.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `assertCan()` (e.g. with `Authorization` and `Shared names`) actually correct?**
  _`assertCan()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `services/users.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0953058321479374 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `write.ts` to `services/users.ts`, `services/work-items.ts`, `queries/work-items.ts`, `work-items/page.tsx`, `authz.test.ts`, `Label`, `services/workspaces.ts`, `can`, `result.ts`, `today.ts`, `server/seed-demo.ts`, `session.ts`, `services/tags.ts`, `localDate`, `actions/day-plans.ts`, `read.ts`, `FormError`, `db/index.ts`, `queries/projects.ts`, `actions/projects.ts`, `summary.ts`, `services/api-tokens.ts`, `member-row.tsx`, `admin/page.tsx`, `actions/holidays.ts`, `projects/[key]/page.tsx`, `services/leave.ts`, `requireActor`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08688524590163935 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `drizzle-orm` to `services/users.ts`, `services/work-items.ts`, `queries/work-items.ts`, `services/workspaces.ts`, `result.ts`, `today.ts`, `server/seed-demo.ts`, `session.ts`, `services/tags.ts`, `actions/day-plans.ts`, `read.ts`, `fixtures.ts`, `package.json`, `dependencies`, `@playwright/test`, `run-due-checks.ts`, `db/index.ts`, `api-token-auth.ts`, `queries/projects.ts`, `write.ts`, `server/seed.ts`, `actions/projects.ts`, `dotenv`, `summary.ts`, `services/api-tokens.ts`, `switcher.ts`, `member-row.tsx`, `WsClock`, `actions/holidays.ts`, `bell.tsx`, `services/leave.ts`, `requireActor`, `scripts/migrate-on-build.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.116701607267645 - nodes in this community are weakly interconnected._