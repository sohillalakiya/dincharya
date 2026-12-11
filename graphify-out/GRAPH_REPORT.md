# Graph Report - dinacharya  (2026-12-11)

## Corpus Check
- 446 files · ~308,603 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2665 nodes · 9708 edges · 124 communities (112 shown, 12 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 273 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c8fbbfdd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- actions/users.ts
- assertCan
- Button
- mcp-limits-and-log.test.ts
- Work items: functionality
- useAction
- Surface brief: Project board (`/w/[ws]/p/[key]/board`)
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- field.tsx
- queries/projects.ts
- Empty
- Configuration and deploy
- queries/work-items.ts
- schema/index.ts
- services/eod.ts
- today.ts
- server/seed-demo.ts
- oauth-metadata.ts
- ConfirmAction
- Tasks
- services/tags.ts
- Decisions and sources
- localDate
- users-tab.tsx
- actions/day-plans.ts
- mcp/route.ts
- fixtures.ts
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
- @playwright/test
- scripts
- services/users.ts
- project-board/screens.md
- PageContainer
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Label
- Dinacharya
- run-due-checks.test.ts
- makeOrg
- db
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- p/[key]/page.tsx
- Tasks
- boardLink
- AppError
- Data model
- read.ts
- actions/projects.ts
- Operations (pilot)
- profile/page.tsx
- Sprint 5: Daily plan
- AI assistant access (MCP): functionality
- Daily plan and EOD: functionality
- overview.md
- Notifications: functionality
- Users and auth: functionality
- F1. Assignee on create, and "assigned to you" on Today
- day-leaf.tsx
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- pending.ts
- summary.ts
- mcp-activity.ts
- Product
- work-items/page.tsx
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
- proxy.ts
- lib/notifications.ts
- Implementation sprints
- overview.md
- session.ts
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
- Users and auth: screens
- Sprint 4: Work items and tags
- scripts/seed-demo.ts
- Test levels
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- eslint.config.mjs
- tick-loop.ts
- settings/layout.tsx
- AGENTS.md
- Dinacharya: docs
- CLAUDE.md
- useNotifications
- Authentication and permissions
- Error handling
- app/page.tsx

## God Nodes (most connected - your core abstractions)
1. `AppError` - 137 edges
2. `drizzle-orm` - 109 edges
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
- `Authorization` --references--> `assertCan()`  [INFERRED]
  docs/architecture/auth-permissions.md → src/server/authz.ts
- `Soft delete and soft remove` --references--> `createAndPlanWorkItem()`  [INFERRED]
  docs/architecture/data-model.md → src/server/services/day-plans.ts
- `Acceptance criteria` --references--> `runDueChecks()`  [INFERRED]
  docs/architecture/scheduler.md → src/server/scheduler/run-due-checks.ts

## Import Cycles
- None detected.

## Communities (124 total, 12 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "actions/users.ts"
Cohesion: 0.10
Nodes (22): Super Admins (user's call, 2026-12-08), UpdateMyNameInput, updateMyNameSchema, userNameSchema, addExistingUserSchema, createUserSchema, createWsAdminSchema, grantSuperAdminSchema (+14 more)

### Community 2 - "assertCan"
Cohesion: 0.09
Nodes (54): Write tools (built), Task 4.5: Status, assignee, cancel and un-cancel, How it works today, changeAssignee(), excerpt(), answerAssignmentAction, changeAssigneeAction, assertCan() (+46 more)

### Community 3 - "Button"
Cohesion: 0.13
Nodes (38): ApiTokens(), CopyBlock(), LIFETIMES, NewTokenDialog(), handleCreate(), TokenRow(), TokenSetup(), OneTimePassword() (+30 more)

### Community 4 - "mcp-limits-and-log.test.ts"
Cohesion: 0.14
Nodes (25): DELETE, GET, handle(), POST, PROTECTED_RESOURCE_METADATA, RFC-9728, mcpRateLimits, mcpWriteLog (+17 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+8 more)

### Community 6 - "useAction"
Cohesion: 0.12
Nodes (39): AssignedByMeList(), AssignedToMeSection(), capitalize(), daysText(), EntriesList(), move(), EntryRow(), saveNote() (+31 more)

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

### Community 12 - "queries/projects.ts"
Cohesion: 0.22
Nodes (13): instant, WorkItemDetailPage(), instant, ProjectMembersPage(), assertProjectManage(), Db, getProjectByKey(), listProjectMemberCandidates() (+5 more)

### Community 13 - "Empty"
Cohesion: 0.13
Nodes (48): AdminPage(), instant, AppError(), MyLeaveList(), ConnectedApps(), HolidayRowView(), HolidaysTable(), MemberRow() (+40 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "queries/work-items.ts"
Cohesion: 0.10
Nodes (25): Who sees which items (user's call, 2026-12-10), Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), ASSIGNEE_MINE, ASSIGNEE_NONE, actsOnWorkItem(), can(), assertProjectView() (+17 more)

### Community 16 - "schema/index.ts"
Cohesion: 0.07
Nodes (48): drizzle-orm, main(), AppLayout(), instant, changePasswordSchema, createDb(), account, session (+40 more)

### Community 17 - "services/eod.ts"
Cohesion: 0.16
Nodes (17): EodForm(), handleSubmit(), rowFor(), showFieldErrors(), initialRow(), initialStatus(), EodRowInput, eodRowSchema (+9 more)

### Community 18 - "today.ts"
Cohesion: 0.12
Nodes (36): Read tools (built), Task 6.1: Submit and edit EOD, Task 7.2: Board day query, Db, effectiveEntryStatus(), effectiveEodNote(), estimateDays, isOverEstimate() (+28 more)

### Community 19 - "server/seed-demo.ts"
Cohesion: 0.07
Nodes (31): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password (+23 more)

### Community 20 - "oauth-metadata.ts"
Cohesion: 0.17
Nodes (13): GET, OPTIONS, RFC-8414, GET, OPTIONS, RFC-8414, MCP_RESOURCE, authorizationServerMetadata() (+5 more)

### Community 21 - "ConfirmAction"
Cohesion: 0.18
Nodes (18): ConfirmAction(), confirm(), setOpen(), AlertDialog(), AlertDialogAction(), AlertDialogCancel(), AlertDialogContent(), AlertDialogDescription() (+10 more)

### Community 22 - "Tasks"
Cohesion: 0.22
Nodes (9): Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration, Task 1.5: Better Auth wiring, Task 1.6: Result types, Task 1.7: Time helper, Task 1.8: Test harness, Task 1.9: GitHub repository and CI (+1 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.10
Nodes (32): InkTags, Task 4.8: Tags, handleRename(), isValidTagName(), normalizeTagName(), pickTagColor(), deleteTagAction, recolorTagAction (+24 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "localDate"
Cohesion: 0.26
Nodes (21): Test levels, Shared names, Task 5.1: Today view, Task 9.3: `runDueChecks`, getBoardDay(), runDueChecks(), runWorkspace(), dueAt() (+13 more)

### Community 26 - "users-tab.tsx"
Cohesion: 0.08
Nodes (41): sonner, SuperAdminLine(), handleResetPassword(), SuperAdminRow, SuperAdminsRoster(), AdminRow(), handleResetPassword(), WorkspaceAdminsRoster() (+33 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.06
Nodes (40): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput (+32 more)

### Community 28 - "mcp/route.ts"
Cohesion: 0.16
Nodes (14): AI assistant access (MCP) follow-ups, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping, logError(), logInfo(), serializeError(), auditTarget() (+6 more)

### Community 29 - "fixtures.ts"
Cohesion: 0.13
Nodes (21): addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, Db, DIGEST_PROJECT_KEY, DIGEST_TEAM_SCHEDULE, DIGEST_TEAM_SLUG, entryStatusFor() (+13 more)

### Community 30 - "Workspaces and projects: screens"
Cohesion: 0.22
Nodes (9): `/admin`: Workspaces section (Super Admin only), App header (every page), Back and loading (every app page), `/w/[ws]/p/[key]`: project page, `/w/[ws]/settings/projects/[key]`: project members (workspace admins), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), `/w/[ws]/settings`: workspace settings (workspace admins) (+1 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.05
Nodes (44): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+36 more)

### Community 32 - "work-item-detail.tsx"
Cohesion: 0.08
Nodes (52): react, BlockerList(), BlockerRowView(), InkTag(), TONES, TagInput(), addName(), isSelected() (+44 more)

### Community 33 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "mcp-oauth.test.ts"
Cohesion: 0.06
Nodes (46): RFC-8252, Notes, Signing in with OAuth (2026-12-11, `ISSUES.md` M2), better-auth, GET, POST, ConsentPage(), hostOf() (+38 more)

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
Cohesion: 0.09
Nodes (23): dependencies, @base-ui/react@^1.9.0, better-auth@1.6.35, @better-auth/oauth-provider@1.6.35, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0 (+15 more)

### Community 42 - "@playwright/test"
Cohesion: 0.11
Nodes (15): @playwright/test, WEB_TEAM_SCHEDULE, WEB_TEAM_SCHEDULE, ASHA_EMAIL, ASHA_PASSWORD, LEO_EMAIL, LEO_PASSWORD, RAVI_EMAIL (+7 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "services/users.ts"
Cohesion: 0.23
Nodes (14): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), revokeAllApiTokens(), removeWorkspaceMember(), revokeAllOAuthGrants(), Db, deactivateUser() (+6 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "PageContainer"
Cohesion: 0.31
Nodes (11): Loading(), BoardLoading(), ProjectLoading(), WorkItemsLoading(), Loading(), SectionSkeleton(), SettingsLoading(), PageContainer() (+3 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Label"
Cohesion: 0.08
Nodes (62): CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, SuperAdminForm(), handleSubmit(), WorkspaceAdminsForm(), handleSubmit() (+54 more)

### Community 50 - "Dinacharya"
Cohesion: 0.07
Nodes (30): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, A typical day, Alerts (+22 more)

### Community 51 - "run-due-checks.test.ts"
Cohesion: 0.13
Nodes (12): Task 9.1: Bell, notifications, removeProjectMember(), Db, markAllRead(), markRead(), JOINED, THU_0115 (+4 more)

### Community 52 - "makeOrg"
Cohesion: 0.16
Nodes (42): actorFor(), makeMember(), makeOrg(), makeProject(), makeUser(), makeWorkspace(), setup(), FIELDS (+34 more)

### Community 53 - "db"
Cohesion: 0.11
Nodes (29): Testing, Task 4.2: Create with numbering, and notifications, vitest, db, dayPlans, planEntries, tags, workItemNotes (+21 more)

### Community 54 - "server/seed-demo.ts"
Cohesion: 0.17
Nodes (26): Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+18 more)

### Community 55 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 56 - "p/[key]/page.tsx"
Cohesion: 0.20
Nodes (11): instant, ProjectPage(), BoardHeader(), BoardTabs(), TABS, PageHeader(), Card(), CardContent() (+3 more)

### Community 57 - "Tasks"
Cohesion: 0.29
Nodes (7): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 58 - "boardLink"
Cohesion: 0.39
Nodes (7): DigestSections(), memberLink(), ItemRef(), Section(), boardLink(), DigestMember, EodDigestPayload

### Community 59 - "AppError"
Cohesion: 0.08
Nodes (59): The MCP server (`/api/mcp`), Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, Likely bugs (+51 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "read.ts"
Cohesion: 0.15
Nodes (26): @modelcontextprotocol/server, handler, workItemPriorityEnum, workItemStatusEnum, workItemTypeEnum, Db, McpContext, boardEntry() (+18 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.09
Nodes (32): Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, handleSubmit(), handleRename(), AddProjectMemberInput, addProjectMemberSchema (+24 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.22
Nodes (9): AI assistant tokens, Checks after any change, If Vercel suspends the Hobby project, Migrations, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password (+1 more)

### Community 64 - "profile/page.tsx"
Cohesion: 0.21
Nodes (12): instant, LeavePage(), instant, ProfilePage(), instant, ProjectLayout(), BackButton(), ProjectNav() (+4 more)

### Community 65 - "Sprint 5: Daily plan"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 5: Daily plan, Test plan

### Community 66 - "AI assistant access (MCP): functionality"
Cohesion: 0.10
Nodes (18): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+10 more)

### Community 67 - "Daily plan and EOD: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+8 more)

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Account creation, Changing your own name (user's call, 2026-12-08), Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules (+6 more)

### Community 71 - "F1. Assignee on create, and "assigned to you" on Today"
Cohesion: 0.18
Nodes (10): Dinacharya: future tasks, F1. Assignee on create, and "assigned to you" on Today, F2. Every member sees every work item, How it works today, Questions to settle first, Questions to settle first, What the owner asked for (2026-12-10), What the owner asked for (2026-12-10) (+2 more)

### Community 72 - "day-leaf.tsx"
Cohesion: 0.08
Nodes (46): Task 6.3: Yesterday section, Decisions needed, RecentActivity(), DayClosed(), STATUS_LABELS, dayHref(), DayLeaf(), eodLine() (+38 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.25
Nodes (4): dotenv, globalSetup(), root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 77 - "summary.ts"
Cohesion: 0.08
Nodes (43): BoardPage(), instant, toArray(), anyOf(), BoardSummary(), attentionFirst(), OverEstimatePanel(), isMemberOn() (+35 more)

### Community 78 - "mcp-activity.ts"
Cohesion: 0.33
Nodes (5): Db, McpActivityRow, pruneMcpWriteLog(), RECENT_ACTIVITY_LIMIT, WRITE_LOG_DAYS

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "work-items/page.tsx"
Cohesion: 0.17
Nodes (18): instant, TodayPage(), instant, parseFilters(), toArray(), WorkItemsPage(), Pager(), changeSize() (+10 more)

### Community 81 - "member-row.tsx"
Cohesion: 0.18
Nodes (21): BoardBlockerList(), toBlockerRow(), capitalize(), EntryItem(), MemberRow(), assistantLabel(), ENTRY_STATUSES, EOD_STATES (+13 more)

### Community 82 - "Project board: functionality"
Cohesion: 0.15
Nodes (14): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Filters, Metrics per member (this project only), Project board: functionality (+6 more)

### Community 83 - "lucide-react"
Cohesion: 0.08
Nodes (32): @base-ui/react, class-variance-authority, cn, lucide-react, ConsentForm(), AppHeader(), HeaderUser, initials() (+24 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.15
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "board-dateline.tsx"
Cohesion: 0.17
Nodes (18): date-fns, AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline(), DueRow(), nextDue(), TALLY (+10 more)

### Community 86 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 88 - "Sprint 9: Scheduler and bell"
Cohesion: 0.17
Nodes (12): Build notes (2026-12-05), Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+4 more)

### Community 89 - "env.ts"
Cohesion: 0.24
Nodes (6): Task 1.2: Environment and logging, register(), Env, env, envSchema, parseEnv()

### Community 90 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.20
Nodes (10): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.4: Blockers, Task 6.5: Demo seed and end-to-end flow (+2 more)

### Community 92 - "lib/notifications.ts"
Cohesion: 0.11
Nodes (22): GET(), DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, EXCERPT_LENGTH, itemRef(), NOTED_VERB (+14 more)

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "overview.md"
Cohesion: 0.13
Nodes (14): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins) (+6 more)

### Community 95 - "session.ts"
Cohesion: 0.14
Nodes (22): nextConfig, next, instant, WorkspaceLayout(), HolidaysPage(), instant, instant, ProjectsPage() (+14 more)

### Community 96 - "run-due-checks.ts"
Cohesion: 0.15
Nodes (21): main(), parseAt(), leadRecipients(), Tx, getEligibleMembers(), alreadyRan(), assertValidTimezone(), CheckKind (+13 more)

### Community 97 - "oauth-protected-resource/api/mcp/route.ts"
Cohesion: 0.22
Nodes (7): GET, OPTIONS, RFC-9728, GET, OPTIONS, RFC-9728, protectedResourceMetadata()

### Community 99 - "actions/holidays.ts"
Cohesion: 0.19
Nodes (13): handleSubmit(), AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHolidayAction (+5 more)

### Community 100 - "bell.tsx"
Cohesion: 0.14
Nodes (17): formatTime(), ICONS, NotificationBell(), handleMarkAllRead(), markOneRead(), openItem(), Popover(), PopoverContent() (+9 more)

### Community 101 - "runDueChecks"
Cohesion: 0.60
Nodes (3): POST(), isValidCronAuth(), sha256()

### Community 103 - "result.ts"
Cohesion: 0.09
Nodes (31): Task 2.2: Actor, session and actions, zod, ChangePasswordPage(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema (+23 more)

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
Cohesion: 0.46
Nodes (5): pg@8.23.1, pg, main(), directDatabaseUrl(), shouldMigrateOnBuild()

### Community 108 - "Sprint 1: Foundation"
Cohesion: 0.33
Nodes (6): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Test plan

### Community 109 - "Users and auth: screens"
Cohesion: 0.29
Nodes (7): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, `/profile`: your own details (user's call, 2026-12-08), Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 110 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 111 - "scripts/seed-demo.ts"
Cohesion: 0.53
Nodes (3): main(), assertLocalDatabase(), LOCAL_HOSTNAMES

### Community 112 - "Test levels"
Cohesion: 0.67
Nodes (3): Acceptance criteria, Build verification, Testing

### Community 114 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 116 - "settings/layout.tsx"
Cohesion: 0.47
Nodes (4): instant, WorkspaceSettingsLayout(), SettingsTabs(), TABS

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
- **8 isolated node(s):** `RFC-8252`, `RFC-8414`, `RFC-8414`, `RFC-9728`, `RFC-9728` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 945 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `AppError` to `actions/users.ts`, `assertCan`, `authz.test.ts`, `queries/projects.ts`, `Empty`, `queries/work-items.ts`, `schema/index.ts`, `services/eod.ts`, `today.ts`, `server/seed-demo.ts`, `services/tags.ts`, `localDate`, `mcp/route.ts`, `mcp-oauth.test.ts`, `services/users.ts`, `run-due-checks.test.ts`, `makeOrg`, `server/seed-demo.ts`, `p/[key]/page.tsx`, `actions/projects.ts`, `profile/page.tsx`, `summary.ts`, `work-items/page.tsx`, `session.ts`, `actions/holidays.ts`, `result.ts`, `settings/layout.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._
- **What connects `RFC-8252`, `RFC-8414`, `RFC-8414` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `actions/users.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09782608695652174 - nodes in this community are weakly interconnected._
- **Why does `vitest` connect `db` to `assertCan`, `mcp-limits-and-log.test.ts`, `authz.test.ts`, `queries/work-items.ts`, `schema/index.ts`, `today.ts`, `server/seed-demo.ts`, `services/tags.ts`, `localDate`, `users-tab.tsx`, `actions/day-plans.ts`, `mcp/route.ts`, `mcp-oauth.test.ts`, `package.json`, `services/users.ts`, `run-due-checks.test.ts`, `makeOrg`, `day-leaf.tsx`, `dotenv`, `summary.ts`, `work-items/page.tsx`, `env.ts`, `lib/notifications.ts`, `runDueChecks`, `result.ts`, `scripts/migrate-on-build.ts`, `scripts/seed-demo.ts`, `tick-loop.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Should `assertCan` be split into smaller, more focused modules?**
  _Cohesion score 0.09378531073446328 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `schema/index.ts` to `assertCan`, `mcp-limits-and-log.test.ts`, `queries/projects.ts`, `queries/work-items.ts`, `services/eod.ts`, `today.ts`, `server/seed-demo.ts`, `services/tags.ts`, `fixtures.ts`, `mcp-oauth.test.ts`, `package.json`, `dependencies`, `@playwright/test`, `services/users.ts`, `run-due-checks.test.ts`, `makeOrg`, `db`, `server/seed-demo.ts`, `AppError`, `read.ts`, `actions/projects.ts`, `profile/page.tsx`, `dotenv`, `summary.ts`, `mcp-activity.ts`, `session.ts`, `run-due-checks.ts`, `actions/holidays.ts`, `bell.tsx`, `result.ts`, `scripts/migrate-on-build.ts`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `Button` be split into smaller, more focused modules?**
  _Cohesion score 0.1326530612244898 - nodes in this community are weakly interconnected._