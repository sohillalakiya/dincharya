# Graph Report - dinacharya  (2026-12-04)

## Corpus Check
- 228 files · ~114,724 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 2, .example 1, .ico 1)

## Summary
- 1456 nodes · 4253 edges · 86 communities (83 shown, 3 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 90 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3ebe6d5c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Workspaces and projects: functionality
- db/index.ts
- Tasks
- work-item-notes.ts
- Daily plan and EOD: functionality
- Work items: functionality
- ok
- Sprint 7: Project board and 30-day summary
- Sprint 10: Pilot deploy
- Scheduler: `runDueChecks(now)` and the tick
- authz.test.ts
- assertCan
- validation/work-items.ts
- (app)/layout.tsx
- Configuration and deploy
- Project board: functionality
- Users and auth: functionality
- ok
- Day tab
- work-items-list.tsx
- daily-plan-and-eod/functionality.md
- new-item-dialog.tsx
- Tasks
- services/tags.ts
- Decisions and sources
- next
- actions/projects.ts
- Tasks
- today.ts
- server/seed-demo.ts
- Architecture overview
- services/day-plans.ts
- Button
- schema/workspaces.ts
- CLAUDE.md
- env
- package.json
- components.json
- compilerOptions
- db
- dependencies
- fixtures.ts
- scripts
- schema.test.ts
- Dinacharya: docs
- result.ts
- queries/work-items.ts
- allowBuilds
- Leave and holidays: functionality
- Dinacharya
- AGENTS.md
- notifications/screens.md
- next
- Error handling
- Blockers: functionality
- Implementation sprints
- better-auth
- tags-tab.tsx
- actions/users.ts
- Data model
- overview.md
- queries/projects.ts
- Authentication and permissions
- Sprint 6: EOD, day lock and blockers
- eslint.config.mjs
- Sprint 9: Scheduler and bell
- states.ts
- app/layout.tsx
- Notifications: functionality
- schema/work-items.ts
- Work items: screens
- Testing
- queries/projects.ts
- ScheduleForm
- Sprint 8: Leave and holidays
- eod-form.tsx
- server/auth.ts
- queries/workspaces.ts
- blocker-list.tsx
- change-password/form.tsx
- projects/page.tsx
- Users and auth: screens
- [number]/page.tsx
- project-board/functionality.md
- dotenv

## God Nodes (most connected - your core abstractions)
1. `AppError` - 102 edges
2. `assertCan()` - 65 edges
3. `drizzle-orm` - 62 edges
4. `ok()` - 57 edges
5. `db` - 55 edges
6. `errorMessage()` - 49 edges
7. `Button()` - 49 edges
8. `vitest` - 49 edges
9. `makeOrg()` - 44 edges
10. `next` - 42 edges

## Surprising Connections (you probably didn't know these)
- `Task 1.8: Test harness` --references--> `resetDb()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → tests/helpers/db.ts
- `Task 4.6: Edit and delete` --references--> `updateWorkItem()`  [INFERRED]
  docs/sprints/sprint-04-work-items-and-tags.md → src/server/services/work-items.ts
- `Review focus` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts
- `Task 1.7: Time helper` --references--> `localDate()`  [INFERRED]
  docs/sprints/sprint-01-foundation.md → src/server/time.ts
- `Test levels` --references--> `previousWorkingDay()`  [INFERRED]
  docs/architecture/testing.md → src/server/time.ts

## Import Cycles
- None detected.

## Communities (86 total, 3 thin omitted)

### Community 0 - "Workspaces and projects: functionality"
Cohesion: 0.20
Nodes (10): Acceptance criteria, Edge cases, Hierarchy, Inputs, Memberships, Projects, Workspace admins, Workspace schedule (+2 more)

### Community 1 - "db/index.ts"
Cohesion: 0.10
Nodes (53): Task 4.2: Create with numbering, and notifications, drizzle-orm, vitest, main(), auth, can(), db, Db (+45 more)

### Community 2 - "Tasks"
Cohesion: 0.13
Nodes (15): Coverage, Done when, Manual test script, Review focus, Sprint 2: Login and Super Admin, Task 2.1: Seed command, Task 2.2: Actor, session and actions, Task 2.3: Permission module (+7 more)

### Community 3 - "work-item-notes.ts"
Cohesion: 0.11
Nodes (37): Task 4.5: Status, assignee, cancel and un-cancel, workItemLink(), updateWorkItemSchema, Db, leadRecipients(), NotificationType, notify(), Tx (+29 more)

### Community 4 - "Daily plan and EOD: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Daily flow, Daily plan and EOD: functionality, Edge cases, Edit windows (agent's call), EOD, Inputs, "No work on this project today" (+6 more)

### Community 5 - "Work items: functionality"
Cohesion: 0.14
Nodes (14): Acceptance criteria, Delete and cancel, Edge cases, Estimate and days worked, Inputs, Notes, Notifications, Overrun (+6 more)

### Community 6 - "ok"
Cohesion: 0.21
Nodes (24): BlockedBadge(), EntriesList(), move(), EntryRow(), ErrorAlert(), ItemPicker(), OverEstimateBadge(), SearchBox() (+16 more)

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

### Community 11 - "assertCan"
Cohesion: 0.19
Nodes (27): Task 3.1: Users tab, assertCan(), createDb(), AppError, addMemberToProject(), addProjectMember(), addWorkspaceMember(), Db (+19 more)

### Community 12 - "validation/work-items.ts"
Cohesion: 0.20
Nodes (10): CreateWorkItemInput, createWorkItemSchema, descriptionField, priorityField, ReEstimateInput, reEstimateSchema, titleField, typeField (+2 more)

### Community 13 - "(app)/layout.tsx"
Cohesion: 0.31
Nodes (5): AppLayout(), instant, AppHeader(), authClient, SwitcherWorkspace

### Community 14 - "Configuration and deploy"
Cohesion: 0.18
Nodes (11): Commands, Configuration and deploy, Environment variables, GitHub Actions, Later deploys, Local setup, Logs, Owner inputs needed at deploy time (+3 more)

### Community 15 - "Project board: functionality"
Cohesion: 0.18
Nodes (11): 30-day member summary, Acceptance criteria, Access rule, Data, Data shown, Metrics per member (this project only), Project board: functionality, Range (+3 more)

### Community 16 - "Users and auth: functionality"
Cohesion: 0.18
Nodes (11): Acceptance criteria, Account creation, Deactivation and reactivation, Edge cases, Forced password change, Inputs, Password and login rules, Removal from a workspace (+3 more)

### Community 17 - "ok"
Cohesion: 0.19
Nodes (26): ErrorAlert(), PRIORITY_OPTIONS, TYPE_OPTIONS, useActionRunner(), WorkItemAddNote(), WorkItemAssigneeControl(), WorkItemCancelControls(), WorkItemDailyLog() (+18 more)

### Community 18 - "Day tab"
Cohesion: 0.20
Nodes (10): Actions, Day tab, Header, Member rows, Open blockers panel, Over-estimate panel, Project board: screens, Summary (for the chosen date) (+2 more)

### Community 19 - "work-items-list.tsx"
Cohesion: 0.13
Nodes (18): react, TagInput(), TagLike, CreateWorkItemForm(), handleSubmit(), ErrorAlert(), PRIORITY_OPTIONS, STATUS_OPTIONS (+10 more)

### Community 20 - "daily-plan-and-eod/functionality.md"
Cohesion: 0.13
Nodes (13): Daily plan and EOD: screens, Empty state, EOD form (per project), Morning plan (per project), Today's entries (during the day), `/today`: the member's home page, Yesterday's EOD, Coverage (+5 more)

### Community 21 - "new-item-dialog.tsx"
Cohesion: 0.39
Nodes (7): ErrorAlert(), NewItemDialog(), handleSubmit(), TYPE_OPTIONS, useActionRunner(), run(), createAndPlanWorkItemAction

### Community 22 - "Tasks"
Cohesion: 0.13
Nodes (15): Acceptance (foundation checks), Global constraints, Manual test script, Review focus, Sprint 1: Foundation, Task 1.1: Repository and Next.js app, Task 1.3: Local Postgres, Task 1.4: Database schema and first migration (+7 more)

### Community 23 - "services/tags.ts"
Cohesion: 0.14
Nodes (25): Task 4.8: Tags, isValidTagName(), normalizeTagName(), TAG_COLORS, TagColor, Db, deleteTag(), DeleteTagInput (+17 more)

### Community 24 - "Decisions and sources"
Cohesion: 0.29
Nodes (7): Agent's calls, Considered, not taken (2026-12-02 review), Decided by the user, Decisions and sources, Rejected options, Sources (checked 2026-12-02), Superseded

### Community 25 - "next"
Cohesion: 0.20
Nodes (14): instant, WorkspaceLayout(), instant, WorkspaceSettingsLayout(), instant, SchedulePage(), SettingsTabs(), TABS (+6 more)

### Community 26 - "actions/projects.ts"
Cohesion: 0.09
Nodes (34): Coverage, Done when, Manual test script, Review focus, Sprint 3: Workspace settings and memberships, Task 3.2: Projects, Task 3.3: Project members and leads, Task 3.4: Demo seed, second version (+26 more)

### Community 27 - "Tasks"
Cohesion: 0.15
Nodes (13): Coverage, Done when, Manual test script, Review focus, Sprint 4: Work items and tags, Task 4.1: Validation and estimate rule, Task 4.3: Days worked, Task 4.4: List and detail pages (+5 more)

### Community 28 - "today.ts"
Cohesion: 0.07
Nodes (61): Shared names, Task 5.1: Today view, Task 6.1: Submit and edit EOD, Task 9.3: `runDueChecks`, instant, TodayPage(), formatTime(), TodaySections() (+53 more)

### Community 29 - "server/seed-demo.ts"
Cohesion: 0.31
Nodes (9): Db, ensurePlainUser(), ensureProject(), ensureWorkspace(), seedDemo(), SeedDemoResult, WEB_TEAM_SCHEDULE, seed() (+1 more)

### Community 31 - "Architecture overview"
Cohesion: 0.22
Nodes (9): Approach, Architecture overview, Constraints, Goals, non-goals, anti-goals, Intent, Out of scope, Related docs, Route map (+1 more)

### Community 32 - "services/day-plans.ts"
Cohesion: 0.08
Nodes (49): Task 5.2: Plan entries, Task 5.3: Submit plan and "no work today", Task 5.4: Suggestions and picker, Task 5.5: New work item from `/today`, Task 5.6: Demo seed and end-to-end flow, Tasks, addEntryActionSchema, AddEntryInput (+41 more)

### Community 33 - "Button"
Cohesion: 0.25
Nodes (13): CreateProjectForm(), handleSubmit(), ErrorAlert(), ProjectRowView(), handleRename(), useActionRunner(), LoginPage(), Button() (+5 more)

### Community 34 - "schema/workspaces.ts"
Cohesion: 0.21
Nodes (12): user, blockers, holidays, leavePartEnum, leaves, notifications, organizations, projectMemberRoleEnum (+4 more)

### Community 36 - "env"
Cohesion: 0.06
Nodes (35): runs-on, services, steps, runs-on, services, steps, env, BETTER_AUTH_SECRET (+27 more)

### Community 37 - "package.json"
Cohesion: 0.10
Nodes (20): devDependencies, tailwindcss@4.3.3, @tailwindcss/turbopack@4.3.3, tsx@4.23.15, @types/node@^20, @types/pg@8.23.1, @types/react@^19, @types/react-dom@^19 (+12 more)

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
Nodes (29): dependencies, @base-ui/react@^1.9.0, class-variance-authority@^0.7.1, cn@^0.5.2, date-fns@4.4.0, @date-fns/tz@1.5.0, drizzle-orm@0.45.4, lucide-react@^1.85.0 (+21 more)

### Community 42 - "fixtures.ts"
Cohesion: 0.16
Nodes (15): @playwright/test@1.65.2, @playwright/test, WEB_TEAM_SCHEDULE, ASHA_EMAIL, ASHA_PASSWORD, Db, LEO_EMAIL, LEO_PASSWORD (+7 more)

### Community 43 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, db:generate, db:migrate, db:seed, db:seed:demo, dev, lint (+8 more)

### Community 44 - "schema.test.ts"
Cohesion: 0.18
Nodes (13): Testing, dayPlans, planEntries, planEntryStatusEnum, checkRunKindEnum, checkRuns, workItems, projects (+5 more)

### Community 45 - "Dinacharya: docs"
Cohesion: 0.67
Nodes (3): Build plan (future work), Dinacharya: docs, Docs map

### Community 46 - "result.ts"
Cohesion: 0.07
Nodes (36): zod, handleNameChange(), isValidSlug(), slugify(), descriptionField, raiseBlockerActionSchema, RaiseBlockerInput, raiseBlockerSchema (+28 more)

### Community 47 - "queries/work-items.ts"
Cohesion: 0.11
Nodes (22): instant, parseFilters(), toArray(), WorkItemsPage(), instant, TagsPage(), TagsTable(), WorkItemFilters() (+14 more)

### Community 48 - "allowBuilds"
Cohesion: 0.33
Nodes (5): allowBuilds, esbuild, sharp, unrs-resolver, minimumReleaseAgeExclude

### Community 49 - "Leave and holidays: functionality"
Cohesion: 0.25
Nodes (8): Acceptance criteria, Edge cases, Holidays and working days, Inputs, Leave, Leave and holidays: functionality, No retraction, Who can record or remove leave

### Community 50 - "Dinacharya"
Cohesion: 0.50
Nodes (3): Commands, Dinacharya, Local setup

### Community 52 - "notifications/screens.md"
Cohesion: 0.40
Nodes (5): `/admin`: Workspaces section (Super Admin only), App header (every page), `/w/[ws]/settings`: Projects tab (workspace admins), `/w/[ws]/settings`: Schedule tab (workspace admins), Workspaces and projects: screens

### Community 53 - "next"
Cohesion: 0.19
Nodes (8): nextConfig, next, ErrorAlert(), RaiseBlockerDialog(), handleSubmit(), useActionRunner(), run(), raiseBlockerAction

### Community 54 - "Error handling"
Cohesion: 0.40
Nodes (5): Concurrency, Error handling, Outputs by case, Server action results, Unexpected errors

### Community 55 - "Blockers: functionality"
Cohesion: 0.15
Nodes (10): Acceptance criteria, Across days, Blockers: functionality, Inputs, Raising a blocker, Resolving a blocker, Blockers: screens, On the project board (+2 more)

### Community 56 - "Implementation sprints"
Cohesion: 0.20
Nodes (10): Definition of done (every sprint), Demo data, Execution mode, How a sprint runs, Implementation sprints, Project layout, Shared conventions, Sources (checked 2026-12-02) (+2 more)

### Community 57 - "better-auth"
Cohesion: 0.25
Nodes (5): better-auth@1.6.35, better-auth, GET, POST, config

### Community 58 - "tags-tab.tsx"
Cohesion: 0.33
Nodes (9): ErrorAlert(), TagRow, TagRowView(), handleRename(), useActionRunner(), run(), deleteTagAction, recolorTagAction (+1 more)

### Community 59 - "actions/users.ts"
Cohesion: 0.11
Nodes (32): AdminRow(), handleResetPassword(), run(), WorkspaceAdminsForm(), handleSubmit(), WsAdminRow, AddExistingUserForm(), handleSubmit() (+24 more)

### Community 60 - "Data model"
Cohesion: 0.29
Nodes (7): Calculated values, Common columns, Data model, Feature docs that own each table, Relationships, Soft delete and soft remove, Tables

### Community 61 - "overview.md"
Cohesion: 0.26
Nodes (3): Header bell (every page), Notifications: screens, Features

### Community 62 - "queries/projects.ts"
Cohesion: 0.16
Nodes (19): CreateWorkspaceForm(), handleSubmit(), AddMemberForm(), handleSubmit(), ErrorAlert(), MemberRow(), useActionRunner(), run() (+11 more)

### Community 63 - "Authentication and permissions"
Cohesion: 0.33
Nodes (6): Authentication, Authentication and permissions, Authorization, Notes, Permission matrix, Roles

### Community 64 - "Sprint 6: EOD, day lock and blockers"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 6: EOD, day lock and blockers, Task 6.2: Day lock on read, Task 6.3: Yesterday section, Task 6.4: Blockers (+3 more)

### Community 65 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^10, eslint-config-next@16.5.0, eslint, eslint-config-next

### Community 66 - "Sprint 9: Scheduler and bell"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 9: Scheduler and bell, Task 9.1: Bell, Task 9.2: Eligible members and digest builder, Task 9.4: Tick route and scripts (+3 more)

### Community 67 - "states.ts"
Cohesion: 0.29
Nodes (8): DayPlanSnapshot, EodState, eodState(), EodStateInput, LeavePart, PlanState, planState(), PlanStateInput

### Community 68 - "app/layout.tsx"
Cohesion: 0.33
Nodes (3): geistMono, geistSans, metadata

### Community 69 - "Notifications: functionality"
Cohesion: 0.22
Nodes (9): Acceptance criteria, Bell endpoint, Edge cases, Empty alerts are not sent (agent's call), EOD digest contents, Notification types, Notifications: functionality, State at send time (agent's call) (+1 more)

### Community 70 - "schema/work-items.ts"
Cohesion: 0.25
Nodes (7): tags, workItemNoteKindEnum, workItemNotes, workItemPriorityEnum, workItemStatusEnum, workItemTags, workItemTypeEnum

### Community 71 - "Work items: screens"
Cohesion: 0.40
Nodes (5): Create and edit form, `/w/[ws]/p/[key]/work-items/[number]`: work item detail, `/w/[ws]/p/[key]/work-items`: work item list, `/w/[ws]/settings`: Tags tab (workspace admins), Work items: screens

### Community 72 - "Testing"
Cohesion: 0.50
Nodes (4): Acceptance criteria, Build verification (future work), Test levels, Testing

### Community 73 - "queries/projects.ts"
Cohesion: 0.21
Nodes (13): instant, ProjectLayout(), instant, ProjectPage(), MembersTable(), instant, ProjectMembersPage(), assertProjectManage() (+5 more)

### Community 74 - "ScheduleForm"
Cohesion: 0.67
Nodes (3): ScheduleForm(), handleSubmit(), updateWorkspaceAction

### Community 75 - "Sprint 8: Leave and holidays"
Cohesion: 0.18
Nodes (11): Coverage, Done when, Manual test script, Review focus, Sprint 8: Leave and holidays, Task 8.1: Leave service, Task 8.2: Holidays service, Task 8.3: Screens (+3 more)

### Community 76 - "eod-form.tsx"
Cohesion: 0.29
Nodes (9): EodForm(), EodRow(), EodStatus, initialRows(), initialStatus(), RowState, STATUS_OPTIONS, submitEodAction (+1 more)

### Community 77 - "server/auth.ts"
Cohesion: 0.15
Nodes (11): Task 1.2: Environment and logging, LOCAL_HOSTNAMES, main(), register(), account, session, verification, Env (+3 more)

### Community 78 - "queries/workspaces.ts"
Cohesion: 0.43
Nodes (6): AdminPage(), instant, WorkspaceAdminsRoster(), Db, listWorkspaceAdmins(), listWorkspaces()

### Community 79 - "blocker-list.tsx"
Cohesion: 0.19
Nodes (10): DAYS, SUPPORTED_TIMEZONES, BlockerList(), BlockerRowView(), ErrorAlert(), useActionRunner(), run(), withCurrentTimezone() (+2 more)

### Community 80 - "change-password/form.tsx"
Cohesion: 0.48
Nodes (5): ChangePasswordForm(), handleSubmit(), ChangePasswordPage(), instant, changePassword

### Community 81 - "projects/page.tsx"
Cohesion: 0.60
Nodes (4): instant, ProjectsPage(), ProjectsTable(), listProjects()

### Community 82 - "Users and auth: screens"
Cohesion: 0.40
Nodes (5): `/admin`: Workspace admins section (Super Admin only), `/change-password`, `/login`, Users and auth: screens, `/w/[ws]/settings`: Users tab (workspace admins)

### Community 83 - "[number]/page.tsx"
Cohesion: 0.67
Nodes (3): instant, WorkItemDetailPage(), listActiveProjectMembers()

### Community 84 - "project-board/functionality.md"
Cohesion: 0.29
Nodes (4): Leave and holidays: screens, `/leave`: my leave days, Project board: record or remove leave for a member, `/w/[ws]/settings`: Holidays tab (workspace admins)

### Community 86 - "dotenv"
Cohesion: 0.19
Nodes (6): dotenv@18.0.10, drizzle-kit@0.31.11, dotenv, drizzle-kit, root, root

## Knowledge Gaps
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `AppError` connect `assertCan` to `services/day-plans.ts`, `db/index.ts`, `Tasks`, `work-item-notes.ts`, `queries/projects.ts`, `authz.test.ts`, `queries/workspaces.ts`, `queries/work-items.ts`, `result.ts`, `projects/page.tsx`, `[number]/page.tsx`, `services/tags.ts`, `next`, `actions/projects.ts`, `actions/users.ts`, `today.ts`, `server/seed-demo.ts`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `AppError` (e.g. with `Shared names` and `Task 2.2: Actor, session and actions`) actually correct?**
  _`AppError` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Should `db/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10335018963337547 - nodes in this community are weakly interconnected._
- **Why does `Shared conventions` connect `Implementation sprints` to `today.ts`, `schema.test.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `Tasks` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `Implementation sprints` connect `Implementation sprints` to `overview.md`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._
- **Should `work-item-notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10782241014799154 - nodes in this community are weakly interconnected._