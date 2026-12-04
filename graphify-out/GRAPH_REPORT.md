# Graph Report - dinacharya  (2026-12-04)

## Corpus Check
- 244 files · ~124,266 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1532 nodes · 4605 edges · 80 communities (78 shown, 2 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 90 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `59d6a0c0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db/index.ts
- ok
- board/page.tsx
- Daily plan and EOD: functionality
- Work items: functionality
- AppError
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- result.ts
- work-item-notes.ts
- (app)/layout.tsx
- Configuration and deploy
- Project board: functionality
- errorMessage
- ok
- Day tab
- work-items-list.tsx
- daily-plan-and-eod/functionality.md
- AppError
- Tasks
- services/tags.ts
- Decisions and sources
- Tasks
- summary.ts
- tags-tab.tsx
- Blockers: functionality
- server/seed-demo.ts
- time.ts
- Architecture overview
- services/day-plans.ts
- Button
- schema.test.ts
- CLAUDE.md
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- fixtures.ts
- scripts
- addEntry
- better-auth
- services/workspaces.ts
- schedule/form.tsx
- allowBuilds
- Leave and holidays: functionality
- Dinacharya
- AGENTS.md
- notifications/screens.md
- requireActor
- Error handling
- Dinacharya: docs
- raise-blocker-dialog.tsx
- Sprint 3: Workspace settings and memberships
- Work items: screens
- actions/users.ts
- Data model
- today.ts
- actions/projects.ts
- Authentication and permissions
- Sprint 6: EOD, day lock and blockers
- queries/work-items.ts
- Sprint 9: Scheduler and bell
- day.ts
- dotenv
- Notifications: functionality
- Users and auth: functionality
- Sprint 4: Work items and tags
- Testing
- Sprint 8: Leave and holidays
- eod-form.tsx
- data-model.md
- queries/projects.ts
- Users and auth: screens
- app/layout.tsx
- new-item-dialog.tsx

## God Nodes (most connected - your core abstractions)
1. `AppError` - 107 edges
2. `drizzle-orm` - 67 edges
3. `assertCan()` - 65 edges
4. `db` - 58 edges
5. `ok()` - 57 edges
6. `vitest` - 52 edges
7. `errorMessage()` - 49 edges
8. `Button()` - 49 edges
9. `next` - 49 edges
10. `makeOrg()` - 48 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 1.6: Result types` --references--> `fromZodError()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/result.ts
- `Task 4.7: Notes and re-estimate` --references--> `reEstimate()`  [INFERRED]
  docs/sprints/sprint-04-work-items-and-tags.md → src/server/services/work-item-notes.ts
- `Review focus` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts
- `Task 1.7: Time helper` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts

## Import Cycles
- None detected.

## Communities (80 total, 2 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.10
Nodes (59): Task 4.2: Create with numbering, and notifications, drizzle-orm, vitest, main(), auth, can(), db, Env (+51 more)

### Community 2 - "ok"
Cohesion: 0.21
Nodes (24): BlockedBadge(), EntriesList(), move(), EntryRow(), ErrorAlert(), ItemPicker(), OverEstimateBadge(), SearchBox() (+16 more)

### Community 3 - "board/page.tsx"
Cohesion: 0.10
Nodes (23): nextConfig, next, BoardPage(), instant, toArray(), BlockerList(), BoardBlockerList(), toBlockerRow() (+15 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "AppError"
Cohesion: 0.11
Nodes (26): Task 4.5: Status, assignee, cancel and un-cancel, CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, titleField (+18 more)

### Community 7 - "Sprint 7: Project board and 30-day summary"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 7: Project board and 30-day summary, Task 7.1: Member states, Task 7.2: Board day query, Task 7.3: Day tab UI (+5 more)

### Community 8 - "Sprint 10: Pilot deploy"
Cohesion: 0.15
Nodes (13): Coverage (deploy checks), Done when, Manual test script (on the live app), Review focus, Sprint 10: Pilot deploy, Task 10.1: Tick workflow, Task 10.2: Production guards, Task 10.3: Neon and Vercel (owner, guided) (+5 more)

### Community 9 - "Scheduler: `runDueChecks(now)` and the tick"
Cohesion: 0.17
Nodes (12): Acceptance criteria, Database compute budget, Edge cases, Failure isolation, Idempotency, Schedule (agent's call), Scheduler: `runDueChecks(now)` and the tick, State at send time (agent's call) (+4 more)

### Community 10 - "authz.test.ts"
Cohesion: 0.06
Nodes (33): Action, Resource, adminInA, adminOfA, adminOfB, blockerP1OtherRaised, blockerP1SelfRaised, dayPlanOwnedByOther (+25 more)

### Community 11 - "result.ts"
Cohesion: 0.06
Nodes (40): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module (+32 more)

### Community 12 - "work-item-notes.ts"
Cohesion: 0.17
Nodes (20): workItemLink(), Db, leadRecipients(), NotificationType, notify(), Tx, Db, raiseBlocker() (+12 more)

### Community 13 - "(app)/layout.tsx"
Cohesion: 0.23
Nodes (6): AppLayout(), instant, LoginPage(), AppHeader(), authClient, SwitcherWorkspace

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "errorMessage"
Cohesion: 0.16
Nodes (17): run(), run(), run(), ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, BlockerRowView() (+9 more)

### Community 17 - "ok"
Cohesion: 0.19
Nodes (27): Button(), ErrorAlert(), PRIORITY_OPTIONS, TYPE_OPTIONS, useActionRunner(), WorkItemAddNote(), WorkItemAssigneeControl(), WorkItemCancelControls() (+19 more)

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "work-items-list.tsx"
Cohesion: 0.13
Nodes (17): react@19.3.1, react, TagInput(), TagLike, CreateWorkItemForm(), handleSubmit(), ErrorAlert(), PRIORITY_OPTIONS (+9 more)

### Community 20 - "daily-plan-and-eod/functionality.md"
Cohesion: 0.13
Nodes (13): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD, Coverage (+5 more)

### Community 21 - "AppError"
Cohesion: 0.15
Nodes (32): Task 3.1: Users tab, Task 3.3: Project members and leads, Task 3.4: Demo seed, second version, Task 3.5: End-to-end flow, Tasks, assertCan(), loadProjectForSearch(), AppError (+24 more)

### Community 22 - "Tasks"
Cohesion: 0.09
Nodes (21): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.2: Environment and logging, Task 1.3: Local Postgres (+13 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.14
Nodes (25): Task 4.8: Tags, isValidTagName(), normalizeTagName(), TAG_COLORS, TagColor, Db, deleteTag(), DeleteTagInput (+17 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "Tasks"
Cohesion: 0.29
Nodes (7): Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages, Task 4.6: Edit and delete, Task 4.7: Notes and re-estimate, Task 4.9: Demo seed and end-to-end flow, Tasks

### Community 26 - "summary.ts"
Cohesion: 0.11
Nodes (24): BoardSummary(), COLUMNS, compare(), SortKey, SummaryTable(), boardLink(), isMemberOn(), addDays() (+16 more)

### Community 27 - "tags-tab.tsx"
Cohesion: 0.33
Nodes (9): ErrorAlert(), TagRow, TagRowView(), handleRename(), useActionRunner(), run(), deleteTagAction, recolorTagAction (+1 more)

### Community 28 - "Blockers: functionality"
Cohesion: 0.17
Nodes (10): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+2 more)

### Community 29 - "server/seed-demo.ts"
Cohesion: 0.22
Nodes (14): Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), seedDemo(), SeedDemoResult, WEB_TEAM_SCHEDULE, seed() (+6 more)

### Community 30 - "time.ts"
Cohesion: 0.26
Nodes (19): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, getBoardDay(), dueAt(), dueTimeFor(), isLocked() (+11 more)

### Community 31 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.09
Nodes (35): Task 5.2: Plan entries, addEntryActionSchema, AddEntryInput, addEntrySchema, createAndPlanWorkItemActionSchema, CreateAndPlanWorkItemInput, createAndPlanWorkItemSchema, markNoWorkActionSchema (+27 more)

### Community 33 - "Button"
Cohesion: 0.23
Nodes (15): instant, ProjectsPage(), CreateProjectForm(), handleSubmit(), ErrorAlert(), ProjectRowView(), handleRename(), ProjectsTable() (+7 more)

### Community 34 - "schema.test.ts"
Cohesion: 0.07
Nodes (45): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+37 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.09
Nodes (29): eslintConfig, devDependencies, eslint@^10, eslint-config-next@16.5.0, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15, @types/node@^20 (+21 more)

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
Nodes (22): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+14 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.17
Nodes (15): @playwright/test@1.65.2, @playwright/test, WEB_TEAM_SCHEDULE, ASHA_EMAIL, ASHA_PASSWORD, Db, LEO_EMAIL, LEO_PASSWORD (+7 more)

### Community 43 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+8 more)

### Community 44 - "addEntry"
Cohesion: 0.24
Nodes (13): Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, addEntry(), findDayPlan(), findOrCreateDayPlan() (+5 more)

### Community 45 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 46 - "services/workspaces.ts"
Cohesion: 0.14
Nodes (19): CreateWorkspaceForm(), handleNameChange(), handleSubmit(), isValidSlug(), slugify(), CreateWorkspaceInput, createWorkspaceSchema, nameField (+11 more)

### Community 47 - "schedule/form.tsx"
Cohesion: 0.31
Nodes (6): DAYS, ScheduleForm(), handleSubmit(), SUPPORTED_TIMEZONES, withCurrentTimezone(), updateWorkspaceAction

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Leave and holidays: functionality"
Cohesion: 0.14
Nodes (12): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave (+4 more)

### Community 50 - "Dinacharya"
Cohesion: 0.50
Nodes (3): Commands, Dinacharya, Local setup

### Community 52 - "notifications/screens.md"
Cohesion: 0.40
Nodes (5): `/admin`: Workspaces section (Super Admin only), App header (every page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 53 - "requireActor"
Cohesion: 0.14
Nodes (17): instant, WorkspaceLayout(), instant, ProjectLayout(), instant, ProjectPage(), instant, WorkspaceSettingsLayout() (+9 more)

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 56 - "raise-blocker-dialog.tsx"
Cohesion: 0.48
Nodes (6): ErrorAlert(), RaiseBlockerDialog(), handleSubmit(), useActionRunner(), run(), raiseBlockerAction

### Community 57 - "Sprint 3: Workspace settings and memberships"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Test plan

### Community 58 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 59 - "actions/users.ts"
Cohesion: 0.09
Nodes (41): AdminPage(), instant, AdminRow(), handleResetPassword(), run(), WorkspaceAdminsForm(), handleSubmit(), WorkspaceAdminsRoster() (+33 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "today.ts"
Cohesion: 0.10
Nodes (27): Db, effectiveEntryStatus(), effectiveEodNote(), loadHolidaySet(), estimateDays, isOverEstimate(), createDb(), Db (+19 more)

### Community 62 - "actions/projects.ts"
Cohesion: 0.14
Nodes (22): Task 3.2: Projects, AddProjectMemberInput, addProjectMemberSchema, CreateProjectInput, createProjectSchema, keyField, nameField, ProjectIdInput (+14 more)

### Community 63 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 64 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 65 - "queries/work-items.ts"
Cohesion: 0.13
Nodes (23): instant, WorkItemDetailPage(), instant, parseFilters(), toArray(), WorkItemsPage(), WorkItemFilters(), setParam() (+15 more)

### Community 66 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.1: Bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+3 more)

### Community 67 - "day.ts"
Cohesion: 0.12
Nodes (19): COUNT_LABELS, BoardCounts, BoardDay, BoardEntry, BoardTag, Db, GetBoardDayInput, isValidDateString() (+11 more)

### Community 68 - "dotenv"
Cohesion: 0.16
Nodes (8): pg@8.23.1, dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, pg, root, root

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 71 - "Sprint 4: Work items and tags"
Cohesion: 0.33
Nodes (6): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Test plan

### Community 72 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 75 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

### Community 76 - "eod-form.tsx"
Cohesion: 0.29
Nodes (9): EodForm(), EodRow(), EodStatus, initialRows(), initialStatus(), RowState, STATUS_OPTIONS, submitEodAction (+1 more)

### Community 77 - "data-model.md"
Cohesion: 0.20
Nodes (3): Header bell (every page), Notifications: screens, Features

### Community 80 - "queries/projects.ts"
Cohesion: 0.20
Nodes (18): AddMemberForm(), handleSubmit(), ErrorAlert(), MemberRow(), MembersTable(), useActionRunner(), instant, ProjectMembersPage() (+10 more)

### Community 82 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 84 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): geistMono, geistSans, metadata

### Community 87 - "new-item-dialog.tsx"
Cohesion: 0.17
Nodes (15): instant, TodayPage(), ErrorAlert(), NewItemDialog(), handleSubmit(), TYPE_OPTIONS, useActionRunner(), run() (+7 more)

## Knowledge Gaps
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `AppError` to `db/index.ts`, `board/page.tsx`, `AppError`, `authz.test.ts`, `result.ts`, `work-item-notes.ts`, `services/tags.ts`, `summary.ts`, `server/seed-demo.ts`, `time.ts`, `services/day-plans.ts`, `Button`, `addEntry`, `services/workspaces.ts`, `requireActor`, `actions/users.ts`, `today.ts`, `actions/projects.ts`, `queries/work-items.ts`, `day.ts`, `queries/projects.ts`, `new-item-dialog.tsx`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10196078431372549 - nodes in this community are weakly interconnected._
- **Why does `Implementation sprints` connect `schema.test.ts` to `data-model.md`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._
- **Should `board/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `Shared conventions` connect `schema.test.ts` to `time.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Should `Daily plan and EOD: functionality` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._