# Graph Report - dinacharya  (2026-12-11)

## Corpus Check
- 446 files · ~309,371 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2678 nodes · 9719 edges · 119 communities (109 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 274 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7cae3de4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- services/users.ts
- assertCan
- Button
- mcp-limits-and-log.test.ts
- Work items: functionality
- useAction
- mcp/format.ts
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- field.tsx
- today-sections.tsx
- Empty
- Configuration and deploy
- can
- schema/index.ts
- services/eod.ts
- today.ts
- server/seed-demo.ts
- oauth-metadata.ts
- useAction
- Tasks
- services/tags.ts
- Decisions and sources
- localDate
- users-tab.tsx
- validation/work-items.ts
- mcp/route.ts
- eod-form.tsx
- Workspaces and projects: screens
- Design System: Dinacharya
- work-item-detail.tsx
- Sprint 8: Leave and holidays
- tick.yml
- mcp-oauth.test.ts
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- fixtures.ts
- scripts
- Getting started
- project-board/screens.md
- work-items/page.tsx
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Label
- Dinacharya
- run-due-checks.test.ts
- AI assistant access (MCP): functionality
- vitest
- memberships.ts
- Sprint 7: Project board and 30-day summary
- Sprint 2: Login and Super Admin
- Tasks
- boardLink
- AppError
- Data model
- queries/work-items.ts
- actions/projects.ts
- Operations (pilot)
- services/leave.ts
- Sprint 5: Daily plan
- Architecture overview
- Daily plan and EOD: functionality
- overview.md
- Notifications: functionality
- Users and auth: functionality
- mcp/screens.md
- day-leaf.tsx
- Leave and holidays: functionality
- actions/notifications.ts
- `/today`: the member's home page
- pending.ts
- summary.ts
- digest.test.ts
- Product
- Notifications: screens
- member-row.tsx
- Project board: functionality
- lucide-react
- app/layout.tsx
- board-dateline.tsx
- select.tsx
- class-variance-authority
- Sprint 9: Scheduler and bell
- env.ts
- Sprint 6: EOD, day lock and blockers
- lib/notifications.ts
- Implementation sprints
- overview.md
- db/index.ts
- run-due-checks.ts
- oauth-protected-resource/api/mcp/route.ts
- Today (`/today`)
- actions/holidays.ts
- bell.tsx
- runDueChecks
- vercel.json
- result.ts
- Blockers: functionality
- Work items: screens
- Sprint 3: Workspace settings and memberships
- scripts/migrate-on-build.ts
- Sprint 1: Foundation
- Sprint 4: Work items and tags
- scripts/seed-demo.ts
- Test levels
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- AGENTS.md
- Dinacharya: docs
- CLAUDE.md
- useNotifications
- Authentication and permissions
- Error handling
- app/page.tsx

## God Nodes (most connected - your core abstractions)
1. `AppError` - 138 edges
2. `drizzle-orm` - 108 edges
3. `db` - 88 edges
4. `Button()` - 86 edges
5. `vitest` - 82 edges
6. `useAction()` - 81 edges
7. `assertCan()` - 79 edges
8. `ok()` - 77 edges
9. `makeOrg()` - 76 edges
10. `FormError()` - 74 edges

## Surprising Connections (you probably didn't know these)
- `Design inconsistencies` --references--> `FormError()`  [INFERRED]
  ISSUES.md → src/components/register/form-error.tsx
- `Operations and housekeeping` --references--> `createAndPlanWorkItem()`  [INFERRED]
  ISSUES.md → src/server/services/day-plans.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/architecture/scheduler.md → src/server/scheduler/run-due-checks.ts
- `Task 6.3: Yesterday section` --references--> `TodayView`  [INFERRED]
  docs/sprints/sprint-06-eod-and-blockers.md → src/server/queries/today.ts
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts

## Import Cycles
- None detected.

## Communities (119 total, 10 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "services/users.ts"
Cohesion: 0.07
Nodes (44): Notes, Super Admins (user's call, 2026-12-08), Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), addExistingUserSchema, createUserSchema, createWsAdminSchema (+36 more)

### Community 2 - "assertCan"
Cohesion: 0.12
Nodes (43): Task 4.5: Status, assignee, cancel and un-cancel, changeAssignee(), excerpt(), reEstimateSchema, changeAssigneeAction, assertCan(), actorName(), loadProjectForSearch() (+35 more)

### Community 3 - "Button"
Cohesion: 0.09
Nodes (58): react, CopyBlock(), LIFETIMES, NewTokenDialog(), handleCreate(), TokenSetup(), RaiseBlockerDialog(), handleSubmit() (+50 more)

### Community 4 - "mcp-limits-and-log.test.ts"
Cohesion: 0.15
Nodes (24): DELETE, GET, POST, PROTECTED_RESOURCE_METADATA, RFC-9728, mcpRateLimits, mcpWriteLog, Db (+16 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+8 more)

### Community 6 - "useAction"
Cohesion: 0.13
Nodes (40): TokenRow(), TagRowView(), handleRename(), FormError(), AssignedByMeList(), AssignedToMeSection(), capitalize(), daysText() (+32 more)

### Community 7 - "mcp/format.ts"
Cohesion: 0.28
Nodes (16): RecentActivity(), formatDateTime(), BoardDay, boardEntry(), entry(), formatBoardDay(), blocker(), formatPlannable() (+8 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.15
Nodes (13): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Housekeeping (2026-12-11), Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick (+5 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (37): Action, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther, dayPlanOwnedByPm (+29 more)

### Community 11 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 12 - "today-sections.tsx"
Cohesion: 0.18
Nodes (13): DayClosed(), STATUS_LABELS, ProjectStatus(), TodaySections(), YesterdayEod(), formatDay(), workItemsLink(), DayPlanSummary (+5 more)

### Community 13 - "Empty"
Cohesion: 0.08
Nodes (72): AdminPage(), instant, SuperAdminsRoster(), WorkspaceAdminsRoster(), AppError(), MyLeaveList(), ApiTokens(), AppRow() (+64 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "can"
Cohesion: 0.24
Nodes (11): Who sees which items (user's call, 2026-12-10), instant, WorkItemDetailPage(), actsOnWorkItem(), can(), ProjectRef, resolvableBlockerIds(), WorkItemPermissions (+3 more)

### Community 16 - "schema/index.ts"
Cohesion: 0.10
Nodes (27): drizzle-orm, main(), account, session, user, verification, planEntryStatusEnum, leavePartEnum (+19 more)

### Community 17 - "services/eod.ts"
Cohesion: 0.18
Nodes (12): The MCP server (`/api/mcp`), estimateDays, EodRowInput, eodRowSchema, submitEodActionSchema, SubmitEodInput, submitEodSchema, checkEod() (+4 more)

### Community 18 - "today.ts"
Cohesion: 0.08
Nodes (49): Read tools (built), Task 6.1: Submit and edit EOD, Dinacharya: future tasks, F1. Assignee on create, and "assigned to you" on Today, F2. Every member sees every work item, How it works today, Questions to settle first, Questions to settle first (+41 more)

### Community 19 - "server/seed-demo.ts"
Cohesion: 0.11
Nodes (24): Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password, Task 2.5: App shell, Task 2.6: Workspaces, Task 2.8: Demo seed, first version, Tasks, handleSubmit() (+16 more)

### Community 20 - "oauth-metadata.ts"
Cohesion: 0.15
Nodes (14): @better-auth/oauth-provider@1.6.35, @better-auth/oauth-provider, GET, OPTIONS, RFC-8414, GET, OPTIONS, RFC-8414 (+6 more)

### Community 21 - "useAction"
Cohesion: 0.19
Nodes (13): ProfileForm(), handleSubmit(), ChangePasswordForm(), handleSubmit(), DELETE_ITEM_DESCRIPTION, DeleteWorkItem(), errorMessage(), RunOptions (+5 more)

### Community 22 - "Tasks"
Cohesion: 0.22
Nodes (9): Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration, Task 1.5: Better Auth wiring, Task 1.6: Result types, Task 1.7: Time helper, Task 1.8: Test harness, Task 1.9: GitHub repository and CI (+1 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.12
Nodes (28): Task 4.8: Tags, isValidTagName(), normalizeTagName(), pickTagColor(), TagColor, Db, distinctTagNames(), findOrCreateTag() (+20 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "localDate"
Cohesion: 0.15
Nodes (28): Shared names, Task 5.1: Today view, buildDateRange(), addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace() (+20 more)

### Community 26 - "users-tab.tsx"
Cohesion: 0.08
Nodes (51): SuperAdminForm(), handleSubmit(), SuperAdminLine(), handleResetPassword(), SuperAdminRow, AdminRow(), handleResetPassword(), WorkspaceAdminsForm() (+43 more)

### Community 27 - "validation/work-items.ts"
Cohesion: 0.18
Nodes (11): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, requiredTagsField, titleField, typeField (+3 more)

### Community 28 - "mcp/route.ts"
Cohesion: 0.15
Nodes (15): AI assistant access (MCP) follow-ups, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping, @modelcontextprotocol/server, logError(), logInfo(), serializeError() (+7 more)

### Community 29 - "eod-form.tsx"
Cohesion: 0.23
Nodes (15): EodForm(), handleSubmit(), rowFor(), showFieldErrors(), EodRow(), EodStatus, initialRow(), initialStatus() (+7 more)

### Community 30 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.04
Nodes (45): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+37 more)

### Community 32 - "work-item-detail.tsx"
Cohesion: 0.09
Nodes (48): BlockerList(), BlockerRowView(), ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel() (+40 more)

### Community 33 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "mcp-oauth.test.ts"
Cohesion: 0.06
Nodes (45): RFC-8252, Signing in with OAuth (2026-12-11, `ISSUES.md` M2), handle(), instant, ProfilePage(), ConsentPage(), hostOf(), instant (+37 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.07
Nodes (35): eslintConfig, devDependencies, dotenv@18.0.10, drizzle-kit@0.31.11, eslint@^10, eslint-config-next@16.5.0, @modelcontextprotocol/client@2.5.0, @playwright/test@1.65.2 (+27 more)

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
Cohesion: 0.07
Nodes (25): dependencies, @base-ui/react@^1.9.0, better-auth@1.6.35, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+17 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.05
Nodes (43): dotenv, @playwright/test, main(), main(), parseAt(), nextTickAt(), WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE (+35 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "Getting started"
Cohesion: 0.20
Nodes (10): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+2 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "work-items/page.tsx"
Cohesion: 0.08
Nodes (42): Loading(), BoardLoading(), ProjectLoading(), instant, ProjectPage(), WorkItemsLoading(), Loading(), SectionSkeleton() (+34 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Label"
Cohesion: 0.08
Nodes (44): CreateWorkspaceForm(), handleNameChange(), DEFAULTS, TIMEZONE_OPTIONS, AddLeaveForm(), handleSubmit(), LeaveRow(), PART_LABELS (+36 more)

### Community 50 - "Dinacharya"
Cohesion: 0.10
Nodes (20): A typical day, Alerts, Commands, Contents, Contributing, Deployment, Dinacharya, Documentation (+12 more)

### Community 51 - "run-due-checks.test.ts"
Cohesion: 0.12
Nodes (15): Task 9.1: Bell, notificationDetail(), notifications, Db, listNotifications(), Db, markAllRead(), markRead() (+7 more)

### Community 52 - "AI assistant access (MCP): functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, AI assistant access (MCP): functionality, Connecting an assistant, Edge cases, Inputs, Personal access tokens, Purpose (user's call, 2026-12-09), What a token can do (+1 more)

### Community 53 - "vitest"
Cohesion: 0.10
Nodes (68): Testing, Task 4.2: Create with numbering, and notifications, vitest, tags, workItemNotes, workItems, actorFor(), APP_AND_AUTH_TABLES (+60 more)

### Community 54 - "memberships.ts"
Cohesion: 0.18
Nodes (19): Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, addMemberToProject(), addProjectMember(), addWorkspaceMember(), Db (+11 more)

### Community 55 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 56 - "Sprint 2: Login and Super Admin"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Test plan

### Community 57 - "Tasks"
Cohesion: 0.29
Nodes (7): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 58 - "boardLink"
Cohesion: 0.47
Nodes (5): DigestSections(), memberLink(), ItemRef(), Section(), EodDigestPayload

### Community 59 - "AppError"
Cohesion: 0.06
Nodes (80): Write tools (built), Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, How it works today (+72 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "queries/work-items.ts"
Cohesion: 0.09
Nodes (34): handler, ASSIGNEE_MINE, ASSIGNEE_NONE, blockers, dayPlans, planEntries, workItemPriorityEnum, workItemStatusEnum (+26 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.13
Nodes (25): Task 3.2: Projects, AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField, ProjectIdInput (+17 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.22
Nodes (9): AI assistant tokens, Checks after any change, If Vercel suspends the Hobby project, Migrations, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password (+1 more)

### Community 64 - "services/leave.ts"
Cohesion: 0.15
Nodes (18): instant, LeavePage(), BackButton(), ProjectNav(), AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema (+10 more)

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

### Community 71 - "mcp/screens.md"
Cohesion: 0.40
Nodes (4): AI assistant access (MCP): screens, Connected apps (`/profile`, 2026-12-11, `ISSUES.md` M2), Consent (`/oauth/consent`, 2026-12-11), `/profile`: AI assistant access section (2026-12-10)

### Community 72 - "day-leaf.tsx"
Cohesion: 0.13
Nodes (25): Decisions needed, instant, TodayPage(), dayHref(), DayLeaf(), eodLine(), LEAVE_TEXT, Line (+17 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "actions/notifications.ts"
Cohesion: 0.60
Nodes (3): markAllReadSchema, MarkReadInput, markReadSchema

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 77 - "summary.ts"
Cohesion: 0.05
Nodes (49): Task 7.2: Board day query, Direction contract, Surface brief: Project board (`/w/[ws]/p/[key]/board`), Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), isMemberOn() (+41 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 81 - "member-row.tsx"
Cohesion: 0.15
Nodes (27): BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), assistantLabel(), ENTRY_STATUSES, EOD_STATES (+19 more)

### Community 82 - "Project board: functionality"
Cohesion: 0.15
Nodes (13): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+5 more)

### Community 83 - "lucide-react"
Cohesion: 0.09
Nodes (28): @base-ui/react, cn, lucide-react, sonner, ProjectRowView(), handleRename(), ConsentForm(), AppHeader() (+20 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.15
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "board-dateline.tsx"
Cohesion: 0.13
Nodes (21): nextConfig, date-fns, @date-fns/tz, next, TABS, AuthLayout(), SignInLeaf(), TodayLeaf() (+13 more)

### Community 86 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 87 - "class-variance-authority"
Cohesion: 0.22
Nodes (6): class-variance-authority@^0.7.1, class-variance-authority, Badge(), badgeVariants, TabsList(), tabsListVariants

### Community 88 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 89 - "env.ts"
Cohesion: 0.28
Nodes (5): Task 1.2: Environment and logging, register(), env, envSchema, parseEnv()

### Community 90 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 92 - "lib/notifications.ts"
Cohesion: 0.14
Nodes (17): DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, EXCERPT_LENGTH, itemRef(), NOTED_VERB (+9 more)

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "overview.md"
Cohesion: 0.12
Nodes (15): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins) (+7 more)

### Community 95 - "db/index.ts"
Cohesion: 0.09
Nodes (34): GET(), AppLayout(), instant, instant, WorkspaceLayout(), instant, ProjectLayout(), HolidaysPage() (+26 more)

### Community 96 - "run-due-checks.ts"
Cohesion: 0.15
Nodes (27): Task 9.3: `runDueChecks`, boardLink(), pruneMcpRateLimits(), leadRecipients(), notify(), Tx, buildDigest(), getEligibleMembers() (+19 more)

### Community 97 - "oauth-protected-resource/api/mcp/route.ts"
Cohesion: 0.22
Nodes (7): GET, OPTIONS, RFC-9728, GET, OPTIONS, RFC-9728, protectedResourceMetadata()

### Community 99 - "actions/holidays.ts"
Cohesion: 0.19
Nodes (13): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+5 more)

### Community 100 - "bell.tsx"
Cohesion: 0.19
Nodes (13): formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), Popover(), PopoverContent() (+5 more)

### Community 101 - "runDueChecks"
Cohesion: 0.43
Nodes (5): GET(), POST(), isValidCronAuth(), sha256(), Env

### Community 103 - "result.ts"
Cohesion: 0.13
Nodes (21): Task 2.2: Actor, session and actions, zod, descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput (+13 more)

### Community 104 - "Blockers: functionality"
Cohesion: 0.33
Nodes (6): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker

### Community 105 - "Work items: screens"
Cohesion: 0.33
Nodes (6): Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 106 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 107 - "scripts/migrate-on-build.ts"
Cohesion: 0.73
Nodes (3): main(), directDatabaseUrl(), shouldMigrateOnBuild()

### Community 108 - "Sprint 1: Foundation"
Cohesion: 0.33
Nodes (6): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Test plan

### Community 110 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 111 - "scripts/seed-demo.ts"
Cohesion: 0.53
Nodes (3): main(), assertLocalDatabase(), LOCAL_HOSTNAMES

### Community 112 - "Test levels"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification, Test levels, Testing

### Community 118 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

### Community 120 - "useNotifications"
Cohesion: 0.67
Nodes (6): fetchNotifications(), useNotifications(), onVisibilityChange(), poll(), start(), stop()

### Community 121 - "Authentication and permissions"
Cohesion: 0.40
Nodes (5): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles

### Community 122 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

## Knowledge Gaps
- **8 isolated node(s):** `RFC-8414`, `RFC-8414`, `RFC-8414`, `RFC-9728`, `RFC-8252` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 951 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `assertCan` to `services/users.ts`, `authz.test.ts`, `Empty`, `can`, `services/eod.ts`, `today.ts`, `server/seed-demo.ts`, `services/tags.ts`, `localDate`, `mcp/route.ts`, `mcp-oauth.test.ts`, `work-items/page.tsx`, `vitest`, `memberships.ts`, `AppError`, `queries/work-items.ts`, `actions/projects.ts`, `services/leave.ts`, `summary.ts`, `db/index.ts`, `actions/holidays.ts`, `result.ts`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **What connects `RFC-8414`, `RFC-8414`, `RFC-8414` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `services/users.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07450980392156863 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `vitest` to `mcp-limits-and-log.test.ts`, `authz.test.ts`, `today-sections.tsx`, `can`, `schema/index.ts`, `services/eod.ts`, `services/tags.ts`, `localDate`, `users-tab.tsx`, `validation/work-items.ts`, `mcp/route.ts`, `mcp-oauth.test.ts`, `package.json`, `fixtures.ts`, `work-items/page.tsx`, `Label`, `run-due-checks.test.ts`, `AppError`, `day-leaf.tsx`, `summary.ts`, `digest.test.ts`, `env.ts`, `lib/notifications.ts`, `db/index.ts`, `runDueChecks`, `result.ts`, `scripts/migrate-on-build.ts`, `scripts/seed-demo.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Should `assertCan` be split into smaller, more focused modules?**
  _Cohesion score 0.11655874190564293 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `schema/index.ts` to `services/users.ts`, `assertCan`, `mcp-limits-and-log.test.ts`, `Empty`, `services/eod.ts`, `today.ts`, `server/seed-demo.ts`, `services/tags.ts`, `localDate`, `mcp-oauth.test.ts`, `package.json`, `dependencies`, `fixtures.ts`, `run-due-checks.test.ts`, `vitest`, `memberships.ts`, `AppError`, `queries/work-items.ts`, `actions/projects.ts`, `services/leave.ts`, `summary.ts`, `db/index.ts`, `run-due-checks.ts`, `actions/holidays.ts`, `result.ts`, `scripts/migrate-on-build.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.08947368421052632 - nodes in this community are weakly interconnected._