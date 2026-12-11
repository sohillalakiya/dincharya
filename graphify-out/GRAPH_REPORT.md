# Graph Report - dinacharya  (2026-12-11)

## Corpus Check
- 444 files · ~300,935 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 2651 nodes · 9698 edges · 118 communities (108 shown, 10 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 273 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1ca43aab`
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
- Surface brief: Project board (`/w/[ws]/p/[key]/board`)
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- field.tsx
- session.ts
- Empty
- Configuration and deploy
- queries/work-items.ts
- schema/index.ts
- result.ts
- today.ts
- server/seed-demo.ts
- oauth-metadata.ts
- Getting started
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
- db/index.ts
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- @playwright/test
- scripts
- PasswordInput
- project-board/screens.md
- eod-form.tsx
- Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)
- allowBuilds
- Label
- Dinacharya
- Sprint 2: Login and Super Admin
- makeOrg
- db
- server/seed-demo.ts
- Sprint 7: Project board and 30-day summary
- tag-names.ts
- Tasks
- today-sections.tsx
- write.ts
- Data model
- mcp/format.ts
- actions/projects.ts
- Operations (pilot)
- validation/work-items.ts
- Sprint 5: Daily plan
- Architecture overview
- Daily plan and EOD: functionality
- overview.md
- Notifications: functionality
- Users and auth: functionality
- services/day-plans.ts
- day-leaf.tsx
- Leave and holidays: functionality
- dotenv
- `/today`: the member's home page
- pending.ts
- summary.ts
- services/api-tokens.ts
- Product
- requireActor
- member-row.tsx
- Project board: functionality
- lucide-react
- app/layout.tsx
- board-dateline.tsx
- select.tsx
- class-variance-authority
- Sprint 9: Scheduler and bell
- members.tsx
- Sprint 6: EOD, day lock and blockers
- better-auth
- lib/notifications.ts
- Implementation sprints
- overview.md
- assertCan
- run-due-checks.ts
- services/blockers.ts
- Today (`/today`)
- actions/holidays.ts
- bell.tsx
- runDueChecks
- vercel.json
- services/leave.ts
- read.ts
- work-item-visibility.ts
- Sprint 3: Workspace settings and memberships
- scripts/migrate-on-build.ts
- AI assistant access (MCP): functionality
- Users and auth: screens
- Tasks
- scripts/seed-demo.ts
- Test levels
- Surface brief: Login (`/login`) and Change password (`/change-password`)
- Notifications: screens
- AGENTS.md
- Dinacharya: docs
- CLAUDE.md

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
- `InkTags` --references--> `pickTagColor()`  [INFERRED]
  DESIGN.md → src/lib/tags.ts
- `Do:` --references--> `useAction()`  [INFERRED]
  DESIGN.md → src/lib/use-action.ts
- `Toasts` --references--> `useAction()`  [INFERRED]
  DESIGN.md → src/lib/use-action.ts
- `Agent's calls` --references--> `useAction()`  [INFERRED]
  docs/architecture/decisions.md → src/lib/use-action.ts

## Import Cycles
- None detected.

## Communities (118 total, 10 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "services/users.ts"
Cohesion: 0.10
Nodes (39): Task 2.7: Memberships and workspace admins, Task 3.1: Users tab, main(), addExistingUserSchema, createUserSchema, createWsAdminSchema, grantSuperAdminSchema, removeFromWorkspaceSchema (+31 more)

### Community 2 - "services/work-items.ts"
Cohesion: 0.13
Nodes (23): Task 4.5: Status, assignee, cancel and un-cancel, changeAssignee(), answerAssignmentAction, changeAssigneeAction, reopenEmptiedPlans(), addNoteSchema, deleteNoteSchema, answerAssignment() (+15 more)

### Community 3 - "work-item-detail.tsx"
Cohesion: 0.09
Nodes (60): NewTokenDialog(), ResetPasswordDialog(), LoginPage(), RaiseBlockerDialog(), handleSubmit(), TagInput(), addName(), isSelected() (+52 more)

### Community 4 - "mcp-limits-and-log.test.ts"
Cohesion: 0.15
Nodes (22): DELETE, GET, POST, mcpRateLimits, mcpWriteLog, Db, MCP_CALLS_PER_MINUTE, pruneMcpRateLimits() (+14 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.12
Nodes (16): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, List filters by date, and pages (user's call, 2026-12-08), Notes, Notifications (+8 more)

### Community 6 - "useAction"
Cohesion: 0.11
Nodes (44): ProfileForm(), handleSubmit(), AddHolidayForm(), handleSubmit(), CreateProjectForm(), handleSubmit(), AssignedByMeList(), AssignedToMeSection() (+36 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.14
Nodes (14): Coverage (deploy checks), Done when, Manual test script (on the live app), Progress, Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards (+6 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Database compute budget, Edge cases, Failure isolation, Housekeeping (2026-12-11), Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.05
Nodes (38): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+30 more)

### Community 11 - "field.tsx"
Cohesion: 0.18
Nodes (5): Field(), FieldLabel(), FieldSeparator(), fieldVariants, Separator()

### Community 12 - "session.ts"
Cohesion: 0.08
Nodes (35): AppLayout(), instant, createDb(), holidays, projectMembers, projects, workspaceMembers, workspaces (+27 more)

### Community 13 - "Empty"
Cohesion: 0.17
Nodes (30): AppError(), MyLeaveList(), ApiTokens(), ConnectedApps(), HolidaysTable(), MembersTable(), ProjectsTable(), TagsTable() (+22 more)

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "queries/work-items.ts"
Cohesion: 0.10
Nodes (29): Read tools (built), Who sees which items (user's call, 2026-12-10), Direction contract, Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`), instant, WorkItemDetailPage(), ASSIGNEE_NONE, actsOnWorkItem() (+21 more)

### Community 16 - "schema/index.ts"
Cohesion: 0.11
Nodes (24): drizzle-orm, ConsentPage(), instant, redirectHost(), account, session, user, verification (+16 more)

### Community 17 - "result.ts"
Cohesion: 0.10
Nodes (26): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors, Task 2.2: Actor, session and actions, zod, ChangePasswordPage() (+18 more)

### Community 18 - "today.ts"
Cohesion: 0.10
Nodes (34): Dinacharya: future tasks, F1. Assignee on create, and "assigned to you" on Today, F2. Every member sees every work item, How it works today, Questions to settle first, Questions to settle first, What the owner asked for (2026-12-10), What the owner asked for (2026-12-10) (+26 more)

### Community 19 - "server/seed-demo.ts"
Cohesion: 0.10
Nodes (22): Task 2.1: Seed command, Task 2.3: Permission module, Task 2.4: Login and change password, Task 2.5: App shell, Task 2.6: Workspaces, Task 2.8: Demo seed, first version, Tasks, handleNameChange() (+14 more)

### Community 20 - "oauth-metadata.ts"
Cohesion: 0.08
Nodes (25): Task 1.2: Environment and logging, GET, OPTIONS, RFC-8414, GET, OPTIONS, RFC-8414, GET (+17 more)

### Community 21 - "Getting started"
Cohesion: 0.22
Nodes (9): 1. Install dependencies, 2. Start Postgres, 3. Configure the environment, 4. Create the schema, 5. Seed data, 6. Run the app, Demo accounts, Getting started (+1 more)

### Community 22 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.16
Nodes (21): Task 4.8: Tags, deleteTagAction, recolorTagAction, searchTagsAction, Db, deleteTag(), DeleteTagInput, deleteTagSchema (+13 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "localDate"
Cohesion: 0.19
Nodes (30): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, Likely bugs, getBoardDay(), isValidDateString(), addDays() (+22 more)

### Community 26 - "users-tab.tsx"
Cohesion: 0.12
Nodes (26): SuperAdminForm(), handleSubmit(), AdminRow(), handleResetPassword(), AddExistingUserForm(), handleSubmit(), CreateUserForm(), handleSubmit() (+18 more)

### Community 27 - "actions/day-plans.ts"
Cohesion: 0.08
Nodes (32): addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema, MarkNoWorkInput (+24 more)

### Community 28 - "mcp/route.ts"
Cohesion: 0.13
Nodes (18): AI assistant access (MCP) follow-ups, Design inconsistencies, Dinacharya: open issues and bugs, Operations and housekeeping, handler, logError(), logInfo(), serializeError() (+10 more)

### Community 29 - "fixtures.ts"
Cohesion: 0.14
Nodes (20): addDaysLocal(), ARUN_EMAIL, ARUN_PASSWORD, Db, DIGEST_PROJECT_KEY, DIGEST_TEAM_SCHEDULE, DIGEST_TEAM_SLUG, entryStatusFor() (+12 more)

### Community 30 - "Workspaces and projects: screens"
Cohesion: 0.09
Nodes (19): AI assistant access (MCP): screens, Connected apps (`/profile`, 2026-12-11, `ISSUES.md` M2), Consent (`/oauth/consent`, 2026-12-11), `/profile`: AI assistant access section (2026-12-10), Create and edit form, `/today`: Delete on an entry, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list (+11 more)

### Community 31 - "Design System: Dinacharya"
Cohesion: 0.04
Nodes (45): Back, Board Day Sheet, Buttons, Calendar Leaf (signature), Colors, Components, Design System: Dinacharya, Dialogs (+37 more)

### Community 32 - "work-item-detail.tsx"
Cohesion: 0.09
Nodes (49): BlockerList(), BlockerRowView(), ConfirmAction(), confirm(), setOpen(), InkTag(), AlertDialog(), AlertDialogAction() (+41 more)

### Community 33 - "Sprint 8: Leave and holidays"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Test plan

### Community 34 - "tick.yml"
Cohesion: 0.10
Nodes (19): concurrency, cancel-in-progress, group, CRON_SECRET, TICK_URL, jobs, tick, name (+11 more)

### Community 35 - "db/index.ts"
Cohesion: 0.09
Nodes (27): main(), handle(), PROTECTED_RESOURCE_METADATA, RFC-9728, Db, resolveTokenActor(), displayPrefix(), generateToken() (+19 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.08
Nodes (32): eslintConfig, devDependencies, drizzle-kit@0.31.11, eslint@^10, eslint-config-next@16.5.0, @playwright/test@1.65.2, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3 (+24 more)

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
Nodes (18): dependencies, @base-ui/react@^1.9.0, @better-auth/oauth-provider@1.6.35, cn@^0.5.2, drizzle-orm@0.45.4, lucide-react@^1.85.0, @modelcontextprotocol/server@2.5.0, next@16.5.0 (+10 more)

### Community 42 - "@playwright/test"
Cohesion: 0.11
Nodes (16): @modelcontextprotocol/client@2.5.0, @modelcontextprotocol/client, @playwright/test, WEB_TEAM_SCHEDULE, ASHA_EMAIL, ASHA_PASSWORD, LEO_EMAIL, LEO_PASSWORD (+8 more)

### Community 43 - "scripts"
Cohesion: 0.11
Nodes (18): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+10 more)

### Community 44 - "PasswordInput"
Cohesion: 0.22
Nodes (13): ChangePasswordForm(), handleSubmit(), PasswordInput(), InputGroup(), InputGroupAddon(), inputGroupAddonVariants, InputGroupButton(), inputGroupButtonVariants (+5 more)

### Community 45 - "project-board/screens.md"
Cohesion: 0.20
Nodes (10): Actions, Dateline (for the chosen date), Day tab, Header, Open blockers panel, Over-estimate panel, Project board: screens, Summary tab (`/w/[ws]/p/[key]/board?tab=summary`) (+2 more)

### Community 46 - "eod-form.tsx"
Cohesion: 0.23
Nodes (15): EodForm(), handleSubmit(), rowFor(), showFieldErrors(), EodRow(), EodStatus, initialRow(), initialStatus() (+7 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Label"
Cohesion: 0.11
Nodes (35): CreateWorkspaceForm(), handleSubmit(), DEFAULTS, TIMEZONE_OPTIONS, WorkspaceAdminsForm(), handleSubmit(), AddLeaveForm(), handleSubmit() (+27 more)

### Community 50 - "Dinacharya"
Cohesion: 0.10
Nodes (20): A typical day, Alerts, Commands, Contents, Contributing, Deployment, Dinacharya, Documentation (+12 more)

### Community 51 - "Sprint 2: Login and Super Admin"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Test plan

### Community 52 - "makeOrg"
Cohesion: 0.16
Nodes (40): actorFor(), makeMember(), makeOrg(), makeProject(), makeUser(), makeWorkspace(), setup(), setup() (+32 more)

### Community 53 - "db"
Cohesion: 0.12
Nodes (30): Testing, Task 4.2: Create with numbering, and notifications, vitest, db, tags, workItemNotes, workItems, workItemTags (+22 more)

### Community 54 - "server/seed-demo.ts"
Cohesion: 0.16
Nodes (27): Task 3.3: Project members and leads, addDaysLocal(), Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), entryStatusFor(), historyVariant() (+19 more)

### Community 55 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.3: Day tab UI, Task 7.4: Summary calculation (+4 more)

### Community 56 - "tag-names.ts"
Cohesion: 0.21
Nodes (13): Task 4.6: Edit and delete, isValidTagName(), normalizeTagName(), pickTagColor(), TagColor, Db, distinctTagNames(), findOrCreateTag() (+5 more)

### Community 57 - "Tasks"
Cohesion: 0.17
Nodes (12): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+4 more)

### Community 58 - "today-sections.tsx"
Cohesion: 0.16
Nodes (18): instant, TodayPage(), DigestSections(), memberLink(), ItemRef(), Section(), DayClosed(), STATUS_LABELS (+10 more)

### Community 59 - "write.ts"
Cohesion: 0.17
Nodes (22): entryIdsForPlan(), eodPlanLabels(), listVisibleProjects(), parseItemRef(), ResolvedProject, resolveLeavePerson(), resolveProject(), resolveProjectMember() (+14 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "mcp/format.ts"
Cohesion: 0.28
Nodes (17): RecentActivity(), formatDateTime(), BoardDay, boardEntry(), entry(), formatBoardDay(), blocker(), formatPlannable() (+9 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.10
Nodes (30): Task 3.2: Projects, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, handleRename(), AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput (+22 more)

### Community 63 - "Operations (pilot)"
Cohesion: 0.22
Nodes (9): AI assistant tokens, Checks after any change, If Vercel suspends the Hobby project, Migrations, Operations (pilot), Re-enable a disabled tick workflow, Read Vercel runtime logs, Reset a password (+1 more)

### Community 64 - "validation/work-items.ts"
Cohesion: 0.18
Nodes (12): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, requiredTagsField, titleField (+4 more)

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
Cohesion: 0.13
Nodes (15): Acceptance criteria, Account creation, Changing your own name (user's call, 2026-12-08), Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules (+7 more)

### Community 71 - "services/day-plans.ts"
Cohesion: 0.11
Nodes (38): Write tools (built), Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, How it works today (+30 more)

### Community 72 - "day-leaf.tsx"
Cohesion: 0.10
Nodes (34): Task 6.3: Yesterday section, Decisions needed, dayHref(), DayLeaf(), eodLine(), LEAVE_TEXT, Line, pastEodLine() (+26 more)

### Community 73 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 74 - "dotenv"
Cohesion: 0.15
Nodes (7): dotenv@18.0.10, dotenv, main(), nextTickAt(), globalSetup(), root, root

### Community 75 - "`/today`: the member's home page"
Cohesion: 0.18
Nodes (11): A past day: `/today?date=yyyy-MM-dd`, After the EOD is submitted, Calendar leaf, Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Project heading (+3 more)

### Community 76 - "pending.ts"
Cohesion: 0.29
Nodes (10): SaveProgress(), useNavigationProgress(), onClick(), beginPending(), counts, emit(), Kind, listeners (+2 more)

### Community 77 - "summary.ts"
Cohesion: 0.10
Nodes (27): loadHolidaySet(), isMemberOn(), canSeeWholeBoard(), DayPlanSnapshot, EodState, eodState(), EodStateInput, LeavePart (+19 more)

### Community 78 - "services/api-tokens.ts"
Cohesion: 0.10
Nodes (27): Notes, handleCreate(), instant, ProfilePage(), createApiTokenActionSchema, CreateApiTokenInput, createApiTokenSchema, revokeApiTokenActionSchema (+19 more)

### Community 79 - "Product"
Cohesion: 0.18
Nodes (10): Brand Commitments, Capabilities and Constraints, Evidence on Hand, Operating Context, Platform, Positioning, Product, Product Principles (+2 more)

### Community 80 - "requireActor"
Cohesion: 0.07
Nodes (43): Loading(), BoardLoading(), ProjectLoading(), instant, ProjectPage(), WorkItemsLoading(), Loading(), SectionSkeleton() (+35 more)

### Community 81 - "member-row.tsx"
Cohesion: 0.11
Nodes (36): BoardPage(), instant, toArray(), anyOf(), BoardSummary(), BoardBlockerList(), toBlockerRow(), capitalize() (+28 more)

### Community 82 - "Project board: functionality"
Cohesion: 0.17
Nodes (12): 30-day member summary, Acceptance criteria, Access rule, Data, Filters, Metrics per member (this project only), Project board: functionality, Range (+4 more)

### Community 83 - "lucide-react"
Cohesion: 0.09
Nodes (32): sonner, SuperAdminLine(), handleResetPassword(), SuperAdminRow, MemberRow(), ProjectRowView(), TagRowView(), handleRename() (+24 more)

### Community 84 - "app/layout.tsx"
Cohesion: 0.16
Nodes (10): next-themes@^0.4.6, next-themes, archivo, geistMono, hind, metadata, RootLayout(), ThemeProvider() (+2 more)

### Community 85 - "board-dateline.tsx"
Cohesion: 0.16
Nodes (19): date-fns@4.4.0, @date-fns/tz@1.5.0, date-fns, @date-fns/tz, AuthLayout(), SignInLeaf(), TodayLeaf(), BoardDateline() (+11 more)

### Community 86 - "select.tsx"
Cohesion: 0.24
Nodes (3): SelectContent(), SelectScrollDownButton(), SelectScrollUpButton()

### Community 88 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts, Task 9.5: End-to-end flow (+3 more)

### Community 89 - "members.tsx"
Cohesion: 0.11
Nodes (26): @base-ui/react, cn, lucide-react, react, WsAdminRow, PART_LABELS, CopyBlock(), LIFETIMES (+18 more)

### Community 90 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.15
Nodes (12): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Coverage, Done when (+4 more)

### Community 91 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 92 - "lib/notifications.ts"
Cohesion: 0.10
Nodes (25): GET(), DigestMember, DigestOpenBlocker, DigestOverEstimateItem, DigestPayload, DigestUnfinishedEntry, EXCERPT_LENGTH, itemRef() (+17 more)

### Community 93 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 94 - "overview.md"
Cohesion: 0.16
Nodes (8): Blockers: screens, On the project board, On the work item detail page, On `/today` (today's entries), Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 95 - "assertCan"
Cohesion: 0.07
Nodes (52): Authentication, Authentication and permissions, Authorization, Permission matrix, Roles, nextConfig, next, AdminPage() (+44 more)

### Community 96 - "run-due-checks.ts"
Cohesion: 0.10
Nodes (31): Task 6.2: Day lock on read, Task 6.4: Blockers, Task 6.5: Demo seed and end-to-end flow, Tasks, Task 7.2: Board day query, Build notes (2026-12-05), main(), parseAt() (+23 more)

### Community 97 - "services/blockers.ts"
Cohesion: 0.19
Nodes (19): excerpt(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema, resolveBlockerActionSchema, ResolveBlockerInput, resolveBlockerSchema (+11 more)

### Community 99 - "actions/holidays.ts"
Cohesion: 0.23
Nodes (10): AddHolidayInput, addHolidaySchema, dateField, nameField, RemoveHolidayInput, removeHolidaySchema, addHoliday(), Db (+2 more)

### Community 100 - "bell.tsx"
Cohesion: 0.10
Nodes (28): Task 9.1: Bell, class-variance-authority@^0.7.1, class-variance-authority, fetchNotifications(), formatTime(), ICONS, NotificationBell(), handleMarkAllRead() (+20 more)

### Community 101 - "runDueChecks"
Cohesion: 0.31
Nodes (7): Acceptance criteria, Running the scheduler locally, POST(), isValidCronAuth(), sha256(), runDueChecks(), pruneUnusedOAuthClients()

### Community 103 - "services/leave.ts"
Cohesion: 0.19
Nodes (14): AddLeaveInput, addLeaveSchema, dateField, removeLeaveActionSchema, RemoveLeaveInput, removeLeaveSchema, addLeave(), assertLeaveAccess() (+6 more)

### Community 104 - "read.ts"
Cohesion: 0.29
Nodes (7): @modelcontextprotocol/server, Db, McpContext, MCP_INSTRUCTIONS, dateField, projectField, READ_ONLY

### Community 105 - "work-item-visibility.ts"
Cohesion: 0.33
Nodes (5): Data shown, Db, ownWorkItem(), sharedWorkItem, Tx

### Community 106 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 107 - "scripts/migrate-on-build.ts"
Cohesion: 0.46
Nodes (5): pg@8.23.1, pg, main(), directDatabaseUrl(), shouldMigrateOnBuild()

### Community 108 - "AI assistant access (MCP): functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, AI assistant access (MCP): functionality, Connecting an assistant, Edge cases, Inputs, Personal access tokens, Purpose (user's call, 2026-12-09), Signing in with OAuth (2026-12-11, `ISSUES.md` M2) (+3 more)

### Community 109 - "Users and auth: screens"
Cohesion: 0.29
Nodes (7): `/admin`: Super Admins section (Super Admin only), `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, `/profile`: your own details (user's call, 2026-12-08), Users and auth: screens, `/w/[ws]/settings/users`: Users tab (workspace admins)

### Community 110 - "Tasks"
Cohesion: 0.33
Nodes (6): Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens, Task 8.4: Demo seed and end-to-end flow, Tasks, getHolidaySet()

### Community 111 - "scripts/seed-demo.ts"
Cohesion: 0.53
Nodes (3): main(), assertLocalDatabase(), LOCAL_HOSTNAMES

### Community 112 - "Test levels"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification, Test levels, Testing

### Community 118 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan, Dinacharya: docs, Docs map

## Knowledge Gaps
- **7 isolated node(s):** `RFC-8414`, `RFC-8414`, `RFC-9728`, `RFC-9728`, `RFC-9728` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 935 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `services/users.ts` to `services/work-items.ts`, `authz.test.ts`, `session.ts`, `queries/work-items.ts`, `result.ts`, `today.ts`, `server/seed-demo.ts`, `services/tags.ts`, `localDate`, `mcp/route.ts`, `db/index.ts`, `makeOrg`, `server/seed-demo.ts`, `tag-names.ts`, `write.ts`, `actions/projects.ts`, `services/day-plans.ts`, `summary.ts`, `services/api-tokens.ts`, `requireActor`, `member-row.tsx`, `assertCan`, `services/blockers.ts`, `actions/holidays.ts`, `services/leave.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **What connects `RFC-8414`, `RFC-8414`, `RFC-9728` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `services/users.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09619450317124736 - nodes in this community are weakly interconnected._
- **Why does `drizzle-orm` connect `schema/index.ts` to `services/users.ts`, `services/work-items.ts`, `mcp-limits-and-log.test.ts`, `session.ts`, `queries/work-items.ts`, `result.ts`, `today.ts`, `server/seed-demo.ts`, `services/tags.ts`, `fixtures.ts`, `db/index.ts`, `package.json`, `dependencies`, `makeOrg`, `db`, `server/seed-demo.ts`, `tag-names.ts`, `write.ts`, `actions/projects.ts`, `services/day-plans.ts`, `dotenv`, `summary.ts`, `services/api-tokens.ts`, `member-row.tsx`, `lib/notifications.ts`, `assertCan`, `run-due-checks.ts`, `services/blockers.ts`, `actions/holidays.ts`, `services/leave.ts`, `read.ts`, `work-item-visibility.ts`, `scripts/migrate-on-build.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Should `services/work-items.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12666666666666668 - nodes in this community are weakly interconnected._
- **Why does `runDueChecks()` connect `runDueChecks` to `run-due-checks.ts`, `Sprint 8: Leave and holidays`, `mcp-limits-and-log.test.ts`, `Notifications: functionality`, `Leave and holidays: functionality`, `Configuration and deploy`, `services/api-tokens.ts`, `Test levels`, `db`, `server/seed-demo.ts`, `Sprint 9: Scheduler and bell`, `localDate`, `mcp/route.ts`, `Implementation sprints`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Should `work-item-detail.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09017543859649123 - nodes in this community are weakly interconnected._