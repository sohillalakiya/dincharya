# Graph Report - dinacharya  (2026-12-11)

## Corpus Check
- 428 files · ~286,819 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2595 nodes · 9619 edges · 123 communities (115 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 265 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fb267450`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- services/users.ts
- services/work-items.ts
- work-item-detail.tsx
- mcp-limits-and-log.test.ts
- Work items: functionality
- useAction
- queries/work-items.ts
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- field.tsx
- createDb
- fixtures.ts
- Configuration and deploy
- Project board: functionality
- api-tokens.tsx
- result.ts
- today.ts
- server/seed-demo.ts
- use-action.ts
- write.ts
- Tasks
- services/tags.ts
- Decisions and sources
- localDate
- users-tab.tsx
- actions/day-plans.ts
- mcp/route.ts
- actions/eod.ts
- Workspaces and projects: screens
- Design System: Dinacharya
- ConfirmAction
- Sprint 8: Leave and holidays
- tick.yml
- db/index.ts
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
- Label
- Dinacharya
- createWorkspace
- makeOrg
- run-due-checks.test.ts
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- Work items: screens
- Tasks
- today-sections.tsx
- AppError
- Data model
- mcp/format.ts
- actions/projects.ts
- Operations (pilot)
- tick-loop.ts
- Sprint 5: Daily plan
- Architecture overview
- Daily plan and EOD: functionality
- overview.md
- Notifications: functionality
- Users and auth: functionality
- factories.ts
- day-leaf.tsx
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- pending.ts
- summary.ts
- services/api-tokens.ts
- Product
- PageContainer
- member-row.tsx
- Sprint 4: Work items and tags
- lucide-react
- app/layout.tsx
- board-dateline.tsx
- select.tsx
- class-variance-authority
- Sprint 9: Scheduler and bell
- admin/page.tsx
- Blockers: functionality
- better-auth
- lib/notifications.ts
- Implementation sprints
- overview.md
- session.ts
- actions/notifications.ts
- actions/blockers.ts
- Today (`/today`)
- actions/holidays.ts
- bell.tsx
- p/[key]/page.tsx
- vercel.json
- services/leave.ts
- eslint.config.mjs
- Sprint 3: Workspace settings and memberships
- next
- scripts/migrate-on-build.ts
- AI assistant access (MCP): functionality
- Users and auth: screens
- Testing
- Sprint 6: EOD, day lock and blockers
- Error handling
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- F1. Assignee on create, and "assigned to you" on Today
- WorkItemFilters
- assignment-offer.test.ts
- AGENTS.md
- Dinacharya: docs
- CLAUDE.md
- boardLink
- useNotifications
- Authentication and permissions

## God Nodes (most connected - your core abstractions)
1. `AppError` - 134 edges
2. `drizzle-orm` - 103 edges
3. `db` - 85 edges
4. `Button()` - 84 edges
5. `vitest` - 80 edges
6. `assertCan()` - 79 edges
7. `useAction()` - 79 edges
8. `ok()` - 76 edges
9. `makeOrg()` - 74 edges
10. `makeUser()` - 71 edges

## Surprising Connections (you probably didn't know these)
- `Design inconsistencies` --references--> `FormError()`  [INFERRED]
  ISSUES.md → src/components/register/form-error.tsx
- `Operations and housekeeping` --references--> `createAndPlanWorkItem()`  [INFERRED]
  ISSUES.md → src/server/services/day-plans.ts
- `Authorization` --references--> `assertCan()`  [INFERRED]
  docs/architecture/auth-permissions.md → src/server/authz.ts
- `System shape` --references--> `can()`  [INFERRED]
  docs/architecture/overview.md → src/server/authz.ts
- `Roles and permissions` --references--> `can()`  [INFERRED]
  README.md → src/server/authz.ts

## Import Cycles
- None detected.

## Communities (123 total, 8 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "services/users.ts"
Cohesion: 0.10
Nodes (40): Super Admins (user's call, 2026-12-08), Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, Task 3.3: Project members and leads, addExistingUserSchema, createUserSchema, createWsAdminSchema, grantSuperAdminSchema (+32 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.08
Nodes (57): Task 4.5: Status, assignee, cancel and un-cancel, changeAssignee(), workItemLink(), excerpt(), CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField (+49 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.07
Nodes (77): react, RaiseBlockerDialog(), handleSubmit(), TagInput(), addName(), isSelected(), TagLike, NewItemDialog() (+69 more)

### Community 4 - "mcp-limits-and-log.test.ts"
Cohesion: 0.14
Nodes (24): DELETE, GET, handle(), POST, Db, resolveTokenActor(), db, apiTokens (+16 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+8 more)

### Community 6 - "useAction"
Cohesion: 0.13
Nodes (38): TokenRow(), AssignedByMeList(), AssignedToMeSection(), capitalize(), daysText(), EntriesList(), move(), EntryRow() (+30 more)

### Community 7 - "queries/work-items.ts"
Cohesion: 0.09
Nodes (33): What a token can do, BoardPage(), instant, toArray(), instant, WorkItemDetailPage(), instant, parseFilters() (+25 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Housekeeping (2026-12-11), Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick (+5 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (38): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+30 more)

### Community 11 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 12 - "createDb"
Cohesion: 0.07
Nodes (44): Notes, Who sees which items (user's call, 2026-12-10), instant, ProjectLayout(), ProjectNav(), actsOnWorkItem(), can(), createDb() (+36 more)

### Community 13 - "fixtures.ts"
Cohesion: 0.14
Nodes (20): addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, Db, DIGEST_PROJECT_KEY, DIGEST_TEAM_SCHEDULE, DIGEST_TEAM_SLUG, entryStatusFor() (+12 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 16 - "api-tokens.tsx"
Cohesion: 0.17
Nodes (14): CopyBlock(), LIFETIMES, NewTokenDialog(), handleCreate(), RecentActivity(), TokenSetup(), BlockerRowView(), formatClock() (+6 more)

### Community 17 - "result.ts"
Cohesion: 0.17
Nodes (15): Task 2.2: Actor, session and actions, zod, ChangePasswordPage(), instant, UpdateMyNameInput, updateMyNameSchema, userNameSchema, defineAction() (+7 more)

### Community 18 - "today.ts"
Cohesion: 0.11
Nodes (39): Read tools (built), Task 5.1: Today view, Task 6.1: Submit and edit EOD, Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), estimateDays, isOverEstimate(), AssignedByMeItem (+31 more)

### Community 19 - "server/seed-demo.ts"
Cohesion: 0.18
Nodes (10): handleNameChange(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField, scheduleFields, timeSchema (+2 more)

### Community 20 - "use-action.ts"
Cohesion: 0.39
Nodes (6): ChangePasswordForm(), handleSubmit(), errorMessage(), RunOptions, run(), changePassword

### Community 21 - "write.ts"
Cohesion: 0.09
Nodes (39): @modelcontextprotocol/server, handler, ASSIGNEE_NONE, Db, McpContext, formatPlannable(), formatWorkItem(), formatWorkItemList() (+31 more)

### Community 22 - "Tasks"
Cohesion: 0.07
Nodes (27): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+19 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.15
Nodes (23): Task 4.8: Tags, isValidTagName(), normalizeTagName(), distinctTagNames(), replaceItemTags(), Db, deleteTag(), DeleteTagInput (+15 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "localDate"
Cohesion: 0.15
Nodes (27): Test levels, Shared names, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks, Task 9.3: `runDueChecks` (+19 more)

### Community 26 - "users-tab.tsx"
Cohesion: 0.10
Nodes (37): SuperAdminLine(), handleResetPassword(), SuperAdminRow, SuperAdminsRoster(), AdminRow(), handleResetPassword(), handleSubmit(), WorkspaceAdminsRoster() (+29 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.08
Nodes (32): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput (+24 more)

### Community 28 - "mcp/route.ts"
Cohesion: 0.17
Nodes (14): AI assistant access (MCP) follow-ups, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping, logError(), logInfo(), serializeError(), auditTarget() (+6 more)

### Community 29 - "actions/eod.ts"
Cohesion: 0.33
Nodes (5): EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema

### Community 30 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.04
Nodes (48): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+40 more)

### Community 32 - "ConfirmAction"
Cohesion: 0.26
Nodes (14): ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription() (+6 more)

### Community 33 - "Sprint 8: Leave and holidays"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Test plan

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "db/index.ts"
Cohesion: 0.12
Nodes (17): drizzle-orm, main(), auth, account, session, user, verification, planEntryStatusEnum (+9 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.08
Nodes (30): devDependencies, dotenv@18.0.10, drizzle-kit@0.31.11, @modelcontextprotocol/client@2.5.0, @playwright/test@1.65.2, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15 (+22 more)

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
Cohesion: 0.11
Nodes (29): Task 7.2: Board day query, Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), mcpWriteLog, leadRecipients(), getEligibleMembers() (+21 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "eod-form.tsx"
Cohesion: 0.19
Nodes (17): EodForm(), handleSubmit(), rowFor(), showFieldErrors(), EodRow(), EodStatus, initialRow(), initialStatus() (+9 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Label"
Cohesion: 0.08
Nodes (62): CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, SuperAdminForm(), handleSubmit(), WorkspaceAdminsForm(), AddLeaveForm() (+54 more)

### Community 50 - "Dinacharya"
Cohesion: 0.07
Nodes (30): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, A typical day, Alerts (+22 more)

### Community 51 - "createWorkspace"
Cohesion: 0.11
Nodes (19): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+11 more)

### Community 52 - "makeOrg"
Cohesion: 0.14
Nodes (48): Task 4.2: Create with numbering, and notifications, actorFor(), makeDayPlan(), makeEntry(), makeMember(), makeOrg(), makeProject(), makeUser() (+40 more)

### Community 53 - "run-due-checks.test.ts"
Cohesion: 0.15
Nodes (8): removeProjectMember(), loadActor(), JOINED, THU_0115, THU_0315, WED_1115, WED_1915, WED_2315

### Community 54 - "server/seed-demo.ts"
Cohesion: 0.16
Nodes (17): holidays, leaves, checkRuns, Db, addDaysLocal(), Db, ensurePlainUser(), ensureProject() (+9 more)

### Community 55 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 56 - "Work items: screens"
Cohesion: 0.33
Nodes (6): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 57 - "Tasks"
Cohesion: 0.29
Nodes (7): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 58 - "today-sections.tsx"
Cohesion: 0.15
Nodes (14): Task 6.3: Yesterday section, DayClosed(), STATUS_LABELS, ProjectStatus(), TodaySections(), ASSIGNEE_MINE, workItemsLink(), DayPlanSummary (+6 more)

### Community 59 - "AppError"
Cohesion: 0.14
Nodes (39): Write tools (built), Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, How it works today (+31 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "mcp/format.ts"
Cohesion: 0.33
Nodes (12): BoardDay, boardEntry(), entry(), formatBoardDay(), blocker(), formatToday(), itemRef(), plannable() (+4 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.13
Nodes (26): Task 3.2: Projects, handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField (+18 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.22
Nodes (9): AI assistant tokens, Checks after any change, If Vercel suspends the Hobby project, Migrations, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password (+1 more)

### Community 65 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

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

### Community 71 - "factories.ts"
Cohesion: 0.12
Nodes (23): Testing, vitest, dayPlans, planEntries, tags, workItems, workItemTags, Db (+15 more)

### Community 72 - "day-leaf.tsx"
Cohesion: 0.14
Nodes (26): Decisions needed, instant, TodayPage(), dayHref(), DayLeaf(), eodLine(), LEAVE_TEXT, Line (+18 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.17
Nodes (7): dotenv, main(), main(), parseAt(), globalSetup(), root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 77 - "summary.ts"
Cohesion: 0.08
Nodes (35): anyOf(), BoardSummary(), isMemberOn(), BoardTag, Db, GetBoardDayInput, isValidDateString(), WorkItemPriority (+27 more)

### Community 78 - "services/api-tokens.ts"
Cohesion: 0.18
Nodes (17): createApiTokenActionSchema, CreateApiTokenInput, createApiTokenSchema, revokeApiTokenActionSchema, revokeApiTokenSchema, displayPrefix(), generateToken(), hashToken() (+9 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "PageContainer"
Cohesion: 0.24
Nodes (14): instant, LeavePage(), Loading(), BoardLoading(), ProjectLoading(), WorkItemsLoading(), Loading(), SectionSkeleton() (+6 more)

### Community 81 - "member-row.tsx"
Cohesion: 0.23
Nodes (17): capitalize(), EntryItem(), MemberRow(), assistantLabel(), attentionFirst(), ENTRY_STATUSES, EOD_STATES, memberAnchor() (+9 more)

### Community 82 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 83 - "lucide-react"
Cohesion: 0.09
Nodes (25): @base-ui/react, cn, lucide-react, sonner, AppHeader(), HeaderUser, initials(), useVisitCounter() (+17 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.15
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "board-dateline.tsx"
Cohesion: 0.18
Nodes (17): date-fns, AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline(), DueRow(), nextDue(), TALLY (+9 more)

### Community 86 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 87 - "class-variance-authority"
Cohesion: 0.29
Nodes (4): class-variance-authority@^0.7.1, class-variance-authority, TabsList(), tabsListVariants

### Community 88 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 89 - "admin/page.tsx"
Cohesion: 0.10
Nodes (61): AdminPage(), instant, AppError(), ApiTokens(), HolidayRowView(), HolidaysTable(), MemberRow(), MembersTable() (+53 more)

### Community 90 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 91 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 92 - "lib/notifications.ts"
Cohesion: 0.12
Nodes (20): DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, EXCERPT_LENGTH, itemRef(), NOTED_VERB, notificationDetail() (+12 more)

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "overview.md"
Cohesion: 0.14
Nodes (12): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins) (+4 more)

### Community 95 - "session.ts"
Cohesion: 0.11
Nodes (31): AppLayout(), instant, instant, ProfilePage(), instant, WorkspaceLayout(), HolidaysPage(), instant (+23 more)

### Community 96 - "actions/notifications.ts"
Cohesion: 0.29
Nodes (8): Task 9.1: Bell, handleMarkAllRead(), markAllReadSchema, MarkReadInput, markReadSchema, markAllReadAction, markAllRead(), markRead()

### Community 97 - "actions/blockers.ts"
Cohesion: 0.28
Nodes (7): descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema

### Community 99 - "actions/holidays.ts"
Cohesion: 0.19
Nodes (13): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+5 more)

### Community 100 - "bell.tsx"
Cohesion: 0.18
Nodes (13): formatTime(), ICONS, NotificationBell(), markOneRead(), openItem(), Badge(), badgeVariants, Popover() (+5 more)

### Community 101 - "p/[key]/page.tsx"
Cohesion: 0.23
Nodes (10): instant, ProjectPage(), BoardHeader(), BoardTabs(), PageHeader(), Card(), CardContent(), CardDescription() (+2 more)

### Community 103 - "services/leave.ts"
Cohesion: 0.28
Nodes (6): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema

### Community 104 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 105 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.22
Nodes (9): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks (+1 more)

### Community 106 - "next"
Cohesion: 0.14
Nodes (10): nextConfig, next, TABS, instant, BlockerList(), BoardBlockerList(), toBlockerRow(), TABS (+2 more)

### Community 107 - "scripts/migrate-on-build.ts"
Cohesion: 0.46
Nodes (5): pg@8.23.1, pg, main(), directDatabaseUrl(), shouldMigrateOnBuild()

### Community 108 - "AI assistant access (MCP): functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, AI assistant access (MCP): functionality, Connecting an assistant, Edge cases, Inputs, Personal access tokens, Purpose (user's call, 2026-12-09), The MCP server (`/api/mcp`) (+1 more)

### Community 109 - "Users and auth: screens"
Cohesion: 0.29
Nodes (7): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, `/profile`: your own details (user's call, 2026-12-08), Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 110 - "Testing"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification, Testing

### Community 111 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.4: Blockers, Task 6.5: Demo seed and end-to-end flow (+2 more)

### Community 112 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 114 - "F1. Assignee on create, and "assigned to you" on Today"
Cohesion: 0.18
Nodes (10): Dinacharya: future tasks, F1. Assignee on create, and "assigned to you" on Today, F2. Every member sees every work item, How it works today, Questions to settle first, Questions to settle first, What the owner asked for (2026-12-10), What the owner asked for (2026-12-10) (+2 more)

### Community 115 - "WorkItemFilters"
Cohesion: 0.67
Nodes (4): FilterChip(), WorkItemFilters(), setParam(), toggleTag()

### Community 116 - "assignment-offer.test.ts"
Cohesion: 0.17
Nodes (8): GET(), notifications, Db, listNotifications(), Db, FIELDS, handedToRavi(), NOW

### Community 118 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 120 - "boardLink"
Cohesion: 0.39
Nodes (7): DigestSections(), memberLink(), ItemRef(), Section(), boardLink(), DigestMember, EodDigestPayload

### Community 121 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

### Community 122 - "Authentication and permissions"
Cohesion: 0.40
Nodes (5): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles

## Knowledge Gaps
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `runDueChecks()` connect `localDate` to `Sprint 8: Leave and holidays`, `mcp-limits-and-log.test.ts`, `Notifications: functionality`, `Leave and holidays: functionality`, `Scheduler: `runDueChecks(now)` and the tick`, `run-due-checks.ts`, `Configuration and deploy`, `Dinacharya`, `run-due-checks.test.ts`, `Tasks`, `server/seed-demo.ts`, `Sprint 9: Scheduler and bell`, `mcp/route.ts`, `Implementation sprints`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `services/users.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10104529616724739 - nodes in this community are weakly interconnected._
- **Why does `useAction()` connect `useAction` to `ConfirmAction`, `work-item-detail.tsx`, `bell.tsx`, `pending.ts`, `eod-form.tsx`, `Product`, `api-tokens.tsx`, `Label`, `Dinacharya`, `use-action.ts`, `Decisions and sources`, `admin/page.tsx`, `users-tab.tsx`, `Design System: Dinacharya`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07837301587301587 - nodes in this community are weakly interconnected._
- **Why does `AppError` connect `AppError` to `services/users.ts`, `services/work-items.ts`, `queries/work-items.ts`, `authz.test.ts`, `createDb`, `result.ts`, `today.ts`, `write.ts`, `services/tags.ts`, `localDate`, `mcp/route.ts`, `db/index.ts`, `createWorkspace`, `makeOrg`, `run-due-checks.test.ts`, `server/seed-demo.ts`, `actions/projects.ts`, `factories.ts`, `summary.ts`, `services/api-tokens.ts`, `admin/page.tsx`, `session.ts`, `actions/holidays.ts`, `p/[key]/page.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07413213885778276 - nodes in this community are weakly interconnected._
- **Should `mcp-limits-and-log.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14126984126984127 - nodes in this community are weakly interconnected._