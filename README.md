<div align="center">

# Dinacharya

**दिनचर्या · "daily routine"**

Daily plans, end-of-day updates and a project board for teams, built on work items.

[![CI](https://github.com/sohillalakiya/dincharya/actions/workflows/ci.yml/badge.svg)](https://github.com/sohillalakiya/dincharya/actions/workflows/ci.yml)
![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![PostgreSQL 17](https://img.shields.io/badge/PostgreSQL-17-4169E1?logo=postgresql&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-package%20manager-F69220?logo=pnpm&logoColor=white)

</div>

---

Dinacharya is an internal web portal for daily work tracking. Without it, project leads cannot see each day what each member planned, finished and is stuck on, so missed work goes unnoticed.

Dinacharya turns every activity into a **work item** with a type, a description and an estimate in days. Each morning, members pick the work items they will work on. At the end of the day, they post an update on each one. Blockers reach the lead at once. Leads get a digest when a plan or update is missing, work is not done, or a work item runs over its estimate. On the **project board**, leads see who did what on any date, and members see their own days.

It works the same for engineering teams (developers, QA) and for non-engineering teams such as operations, support and research. Leads and admins see the whole team on the board and every work item. A member sees only their own row on the board and only their own work items (plus unassigned ones they could pick up), which keeps the tool from feeling like surveillance.

## Contents

- [Features](#features)
- [How it works](#how-it-works)
- [Roles and permissions](#roles-and-permissions)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Testing](#testing)
- [Commands](#commands)
- [Project structure](#project-structure)
- [Documentation](#documentation)
- [Deployment](#deployment)
- [Contributing](#contributing)

## Features

### For every member

- **Today** (`/today`): one home screen, grouped by workspace and then project. It shows a missing EOD for yesterday until plan-due, the morning plan with suggestions, today's entries and the EOD form, with a live clock beside the date. Each project's name opens its board, and **All work items** opens its Work items list filtered to you and unassigned items. **Previous day** and the week days on the calendar open an earlier day (`/today?date=…`), read-only, with what you planned and reported.
- **Morning plan:** pick work items assigned to you or unassigned; the search suggests items as you type. Items still in progress from the previous working day are suggested, with their tags. Tick **Goal done** on an entry when you finish it during the day.
- **New work item from Today:** the **+ New work item** pop-up takes a type, priority, title, description, estimate and at least one tag. Before the plan is submitted, choose **Create & add to plan** or **Create only**; a created-only item waits under **Your open items** on Today until you add it. Once the plan is submitted, the new item joins it only if you choose **Add to plan & submit**. An item made on Today is visible only to you, marked "Not submitted", until it is in a submitted plan (or you raise a blocker on it or assign it to someone else).
- **EOD update:** one collapsible row per entry. Mark each Done, Partial or Not done and add a note (Partial and Not done need one). Done closes the work item; Partial and Not done leave it open. A row starts at Done only if you ticked Goal done; otherwise you must pick a status. Submitting is final: the project then shows "Day closed" on Today, with a link to your record on the board, where your lead sees it too.
- **Overrun prompt:** when an item passes its estimate, the EOD form asks for a reason and, unless the entry is Done, a new estimate.
- **Work items list:** filter by status, type, priority, assignee (including "Me and unassigned" and "Unassigned"), tags, over estimate and created date; 10, 25 or 50 rows a page (10 by default). Each row's ⋯ menu has Edit, Edit tags and Delete, as the viewer's rights allow.
- **Work items:** six types (Task, Bug, Feature, Improvement, Research, Support), with priority, estimate, days worked, an over-estimate badge, a daily log, comments, progress notes and tags (at least one when creating; tags can also be changed in the Edit form). A member sees items assigned to them, items they reported and unassigned ones. The reporter, the project's leads and admins can edit or delete an item, even one already planned.
- **Blockers:** raise a blocker on a work item. It stays open until resolved, however many days pass.
- **Leave** (`/leave`): record full-day or half-day leave, so you are not flagged for missing work.
- **Profile** (`/profile`, from the user menu): change your own name. The email cannot be changed.
- **AI assistant access** (on `/profile`): make a personal token to connect an AI assistant such as Claude Code, with the command to paste shown once, and revoke it at any time. Apps that sign in with OAuth, such as a Claude custom connector on claude.ai, need only the URL: you log in and allow them, and they are listed under **Connected apps** with Disconnect. Either way the assistant connects to the MCP server at `/api/mcp` and acts as you, with your rights: it can read your day, your work items, your leave and the project board, plan and reorder your day, submit the plan and the EOD (asking you to confirm the EOD where the app supports it), add, edit, re-estimate and reassign work items, change their status, add notes, raise or resolve blockers, and record leave. Each change it makes is listed under **Recent activity** on `/profile`, the Board marks a plan or EOD sent "via assistant", and each token or app may make 60 requests a minute. Admin tasks stay in the app.
- **Notification bell:** in-app alerts for blockers, assignments, notes and reminders.
- **Light and dark themes**, switched from the user menu.

### For project leads

Leads post plans and EOD updates like any member. They also get:

- **Project board, Day tab:** who planned, who posted an EOD, who is late or on leave, every entry with its status and notes, open blockers and over-estimate items, for any date and any member.
- **Every work item** in their projects, whoever it is assigned to, except items a member has created on Today and not yet submitted.
- **Project board, Summary tab:** a sortable 30-day table per member, with on-time plans, late and missing plans and EODs, entry outcomes, completed items, overruns and blockers raised. It has the same member and tag filters as the Day tab.
- **Instant blocker alerts**, and the right to resolve blockers in their project.
- **Digests** when plans or EOD updates are missing, work is not done, or items run over.
- **Leave on behalf** of a project member who cannot log in.

### For workspace admins

Workspace settings (`/w/[ws]/settings`, linked from the app bar) with five tabs:

| Tab | What it does |
|---|---|
| Users | Create accounts with a temporary password and a role, add existing users (suggested as you type), make admins, reset passwords, deactivate, reactivate, remove; 10, 25 or 50 rows a page |
| Projects | Create, rename, archive and un-archive projects; add members and set leads |
| Schedule | Timezone, working days, plan-due and EOD-due times |
| Tags | Rename, recolour or delete the workspace's tags |
| Holidays | The workspace holiday list, on which no checks run |

### For the Super Admin

- **Admin console** (`/admin`): create workspaces; create, reset, demote or remove workspace admins; and add, reset or remove other Super Admins (never yourself, never the last one).
- Sees every workspace in the organisation. There can be several Super Admins; each has the same rights.

> **No self sign-up and no email.** Admins create every account. New and reset accounts get a temporary password that must be changed at the first login.

## How it works

### A typical day

Each workspace has its own timezone, working days, holidays and two due times: **plan-due** (default 10:30) and **EOD-due** (default 19:00).

1. **Morning, before plan-due.** The member opens Today, picks work items for each project and submits the plan. A plan submitted after plan-due is marked late. "No work on this project today" covers days with nothing to do.
2. **During the day.** The member adds or removes entries and creates new work items from Today when needed. If a submitted plan loses its last entry, it goes back to not submitted and must be submitted again. A blocker can be raised on any item, and the project's leads are alerted at once.
3. **End of day, before EOD-due.** The member sets each entry to Done, Partial or Not done. Done closes the work item. Partial and Not done need a note. An over-estimate item needs an overrun reason and, unless it is Done, a new estimate. Submitting is final: the update is recorded on the board and the project leaves Today, which shows only a "Day closed" line and a link to the board.
4. **Next morning.** A missing EOD for yesterday can still be posted until plan-due. Then the day **locks**: entries left without an update count as Not done ("no EOD").

Nothing is late or missing on a non-working day or a holiday, and full-day leave excuses the day.

Every plan entry points to a real work item, so each planned day adds to that item's days worked. An overrun is noticed and explained at EOD, not found weeks later.

### What leads see

- On the Board's **Day** tab, a lead picks a date and optionally one member. The tab shows counts (plans, missing plans, EODs, missing EODs, leave, open blockers, over-estimate items), one row per member with their entries, and panels for over-estimate items and open blockers.
- On the Board's **Summary** tab, a lead sees the last 30 days per member, filtered by member or tag if needed. Clicking a name opens that member's most recent day on the Day tab.
- A member sees a read-only board with only their own row, the over-estimate items assigned to them and the blockers on their items. Their Summary tab shows only their own row.
- On the **Work items** tab, leads, workspace admins and the Super Admin see every item except another member's unsubmitted Today items. A member sees only items assigned to them, items they reported and unassigned items; someone else's item gives "Not found", even by link.

### Tags

Tags are free-form labels on work items, such as `frontend` or `client-x`. They belong to the workspace and are shared by its projects. Anyone in a project can add a tag by typing its name or picking a suggestion; a typed name is kept even if you click away without pressing Enter. A new tag takes the workspace's least-used preset colour. Every new work item needs at least one tag, whether it is created on the Work items page or from Today. They filter the **Work items** list and both Board tabs: the Day tab narrows each person's entries, and the Summary tab narrows its per-item columns, so a lead can focus on one stream of work.

### Alerts

All alerts are in-app. The header bell checks for new ones every 30 seconds.

- **Instant:** blocker raised (to leads), blocker resolved (to the person who raised it), work item assigned, note added.
- **Scheduled:** a check runs every 2 hours and sends plan reminders, "no plan" alerts to leads and the EOD digest. There is one digest per project per check, and none when there is nothing to report. Nothing is sent on holidays, non-working days or for members on full-day leave.

## Roles and permissions

Roles belong to a membership, so one person can be a workspace admin in one workspace, a lead in one project and a member in another.

| Action | Super Admin | Workspace admin | Project lead | Member |
|---|:-:|:-:|:-:|:-:|
| Create workspaces and workspace admins | ✓ | | | |
| Add or remove Super Admins | ✓ | | | |
| Create users, manage projects, schedule, tags and holidays | ✓ | own workspace | | |
| View the project board | ✓ | own workspace | own project | own project, own row only, read-only |
| View the 30-day summary | all rows | all rows | all rows | own row |
| Post own plan, EOD (once, final) and leave | ✓ | ✓ | ✓ | ✓ |
| View work items | ✓ | own workspace | own project | own project: assigned to them, reported by them, or unassigned |
| Create work items, add notes and tags | ✓ | own workspace | own project | own project |
| Edit or delete work items | ✓ | own workspace | any in own project | items they reported |
| Re-estimate work items | ✓ | own workspace | any in own project | items they reported or are assigned |
| Resolve a blocker | ✓ | own workspace | own project | own blockers |
| Record leave for someone else | ✓ | workspace members | project members | |

The full matrix is in [docs/architecture/auth-permissions.md](docs/architecture/auth-permissions.md). Every check goes through one `can()` function in `src/server/authz.ts`. A resource outside your scope returns "not found", so its existence does not leak.

## Tech stack

| Area | Choice |
|---|---|
| Framework | [Next.js](https://nextjs.org) 16 (App Router), React 19, TypeScript. Server Actions handle every form. |
| Auth | [Better Auth](https://www.better-auth.com) with email and password, sessions in Postgres, and its admin plugin |
| Database | PostgreSQL 17 with [Drizzle ORM](https://orm.drizzle.team) and drizzle-kit migrations |
| UI | Tailwind CSS 4, shadcn/ui on [Base UI](https://base-ui.com), lucide icons, sonner toasts, next-themes |
| Validation and time | Zod 4, date-fns with `@date-fns/tz` for per-workspace timezones |
| Testing | Vitest 4 (unit and integration), Playwright (end-to-end) |
| Tooling | pnpm, ESLint, tsx scripts, Docker Compose for local Postgres |
| CI and scheduling | GitHub Actions: `ci.yml` for checks, `tick.yml` for the 2-hour scheduled check |

The app has only two custom route handlers: `GET /api/notifications` for the bell and `POST /api/cron/tick` for the scheduler. The code avoids host-specific APIs, so it can run on any Node.js host.

## Getting started

### Prerequisites

- **Node.js** at the version in [`.nvmrc`](.nvmrc)
- **pnpm** (the version is pinned in `package.json`'s `packageManager` field; `corepack enable` picks it up)
- **Docker** with Docker Compose, for the local database

### 1. Install dependencies

```sh
pnpm install
```

### 2. Start Postgres

```sh
docker compose up -d
```

This starts PostgreSQL 17 with two databases: `dinacharya` for the app and `dinacharya_test` for tests. The test database is created by `docker/init.sql` the first time the volume is set up. The port is `5432`, or `DB_PORT` if you set it.

### 3. Configure the environment

```sh
cp .env.example .env.local
```

Fill in `.env.local`. The user and password for the local database are in `docker-compose.yml`.

| Variable | Used by | Local value |
|---|---|---|
| `DATABASE_URL` | app, migrations, seeds | `postgres://<user>:<password>@localhost:5432/dinacharya` |
| `TEST_DATABASE_URL` | tests | the same, ending in `/dinacharya_test`. Never a shared or production database. |
| `BETTER_AUTH_SECRET` | app | at least 32 characters, for example from `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | app | `http://localhost:3000` |
| `CRON_SECRET` | app, scheduler | at least 32 characters |
| `ORG_NAME` | `pnpm db:seed`, tests | your organisation's name |
| `SUPERADMIN_EMAIL` | `pnpm db:seed`, tests | the first Super Admin's email |
| `SUPERADMIN_PASSWORD` | `pnpm db:seed`, tests | a temporary password of at least 10 characters |

The app checks the first four at start-up and refuses to run if any is missing or too short. The full reference is in [docs/architecture/configuration.md](docs/architecture/configuration.md).

### 4. Create the schema

```sh
pnpm db:migrate
```

### 5. Seed data

Pick one:

```sh
pnpm db:seed        # the organisation and the first Super Admin, from ORG_NAME / SUPERADMIN_* (add more on /admin)
pnpm db:seed:demo   # a demo organisation with workspaces, projects, users, work items and 30 days of history
```

Both are safe to run twice. `db:seed:demo` refuses to run unless `DATABASE_URL` points at `localhost`, so demo data can never reach a real database.

### 6. Run the app

```sh
pnpm dev
```

Open <http://localhost:3000> and log in. With `db:seed`, use the Super Admin from your `.env.local`; you will be asked to change the password first.

### Demo accounts

`pnpm db:seed:demo` creates the organisation "Demo Co" with two workspaces, **Web Team** (`web-team`) and **Ops** (`ops`), and these accounts. All share one demo password, defined as `DEMO_PASSWORD` in [`src/server/seed-demo.ts`](src/server/seed-demo.ts).

| Email | Name | Role |
|---|---|---|
| `admin@demo.test` | | Super Admin |
| `wsadmin@demo.test` | Wendy | Workspace admin, Web Team |
| `lead@demo.test` | Leo | Lead of project `WEB` (Website) |
| `asha@demo.test` | Asha | Member of `WEB` |
| `ravi@demo.test` | Ravi | Member of `WEB` and lead of `OPS` (Operations) |
| `new@demo.test` | Nina | Member of `WEB`; must change the password at first login |

The demo data includes an over-estimate work item, an open blocker, a pending EOD from yesterday, a holiday, leave days and 30 days of board history, so the Board and Summary tabs have something to show. Web Team also has an archived project, `OLD`.

### Running the scheduler locally

Scheduled alerts come from `runDueChecks`. Locally there is no cron, so run it by hand:

```sh
pnpm tick                                       # run the checks once, now
pnpm tick --at "2026-12-03T19:05:00+05:30"      # run them as if it were that time
pnpm tick:loop                                  # run now, then every 2 hours (minute 45 UTC of odd hours), until stopped
```

Each prints a JSON summary of what it did. The checks are idempotent, so running them again is safe.

## Testing

Integration and end-to-end tests use the `dinacharya_test` database from Docker Compose, through `TEST_DATABASE_URL` in `.env.local`. They never touch `DATABASE_URL`.

- Integration tests apply migrations to the test database on their own.
- End-to-end tests reset and seed it but do not migrate it. Run `pnpm test:integration` once first, or run `pnpm db:migrate` with `DATABASE_URL` set to the test database in that shell.

| Command | What it runs |
|---|---|
| `pnpm test` | Every Vitest project: unit and integration |
| `pnpm test:unit` | Unit tests in `tests/unit` (permission matrix, time and working days, digests, estimates, day lock, tags, …). No database. |
| `pnpm test:integration` | Integration tests in `tests/integration` against real Postgres: server actions, seeds, the scheduler, board and summary queries, cross-project access |
| `pnpm test:e2e` | Playwright tests in `tests/e2e`. Starts its own dev server on port 3100, resets and seeds the test database, and runs in Chromium. |
| `pnpm test:smoke` | A read-only Playwright smoke test against a deployed app at `BASE_URL` |
| `pnpm lint`, `pnpm typecheck` | ESLint, and Next.js type generation plus `tsc --noEmit` |

Before the first end-to-end run, install the browser:

```sh
pnpm exec playwright install chromium
```

CI runs `lint`, `typecheck` and `test` in one job and `test:e2e` in another, each against a Postgres 17 service container. More in [docs/architecture/testing.md](docs/architecture/testing.md).

## Commands

| Command | What it does |
|---|---|
| `pnpm dev` | Starts the dev server at `http://localhost:3000` |
| `pnpm build`, `pnpm start` | Production build, and serving it. On a Vercel production build (or with `MIGRATE_ON_BUILD=1`), `pnpm build` first applies pending migrations |
| `pnpm db:generate` | Generates a SQL migration in `drizzle/` from schema changes |
| `pnpm db:migrate` | Applies migrations to `DATABASE_URL` |
| `pnpm db:seed` | Creates the organisation and the first Super Admin |
| `pnpm db:seed:demo` | Loads the demo organisation (local databases only) |
| `pnpm tick`, `pnpm tick:loop` | Runs the scheduled checks once, or now and then every 2 hours |
| `pnpm user:reset-password` | Operator script: sets a temporary password for `USER_EMAIL` to `NEW_PASSWORD`. It has no permission check; see [docs/operations.md](docs/operations.md#reset-a-password). |

## Project structure

```
.
├── src/
│   ├── app/                Next.js App Router
│   │   ├── (auth)/         login, change-password and the OAuth consent page (oauth/consent)
│   │   ├── .well-known/    OAuth discovery for AI apps (protected resource and authorization server metadata)
│   │   ├── (app)/          today, leave, profile, admin, and w/[ws]/… (project, board, work items, settings)
│   │   └── api/            Better Auth, the notification bell, the cron tick and the MCP server (mcp/)
│   ├── components/         feature UI (today, board, work-items, blockers, bell), register/ layout pieces, ui/ primitives
│   ├── lib/                shared helpers: validation, tags, day lock, formatting, paging, useAction
│   └── server/             server-only code
│       ├── actions/        Server Actions called by forms
│       ├── services/       business rules behind the actions
│       ├── queries/        read models for pages
│       ├── board/          Day and Summary tab data
│       ├── scheduler/      runDueChecks and the digests
│       ├── db/             Drizzle client and schema
│       ├── authz.ts        the can() permission module
│       ├── api-token-auth.ts  personal `dct_` token -> actor, for AI assistants
│       ├── oauth-token-auth.ts  OAuth `dca_` access token -> actor, for connected apps
│       ├── mcp/            the MCP server: tools wrapping the queries and services
│       ├── work-item-visibility.ts  who sees which work items
│       └── time.ts         timezone and working-day helpers
├── drizzle/                generated SQL migrations
├── scripts/                seed, demo seed, tick, tick loop, password reset
├── tests/                  unit/, integration/, e2e/ and shared helpers/
├── docs/                   architecture, feature specs, sprint plans, operations
├── docker/                 init.sql that creates the test database
└── .github/workflows/      ci.yml and tick.yml
```

## Documentation

| Topic | Where |
|---|---|
| Product purpose, users and principles | [PRODUCT.md](PRODUCT.md) |
| Visual identity: the calendar-leaf look, saffron and indigo ink | [DESIGN.md](DESIGN.md) |
| Architecture overview, route map | [docs/architecture/overview.md](docs/architecture/overview.md) |
| Data model | [docs/architecture/data-model.md](docs/architecture/data-model.md) |
| Auth, roles and the permission matrix | [docs/architecture/auth-permissions.md](docs/architecture/auth-permissions.md) |
| Scheduler and the 2-hour tick | [docs/architecture/scheduler.md](docs/architecture/scheduler.md) |
| Error handling | [docs/architecture/error-handling.md](docs/architecture/error-handling.md) |
| Testing | [docs/architecture/testing.md](docs/architecture/testing.md) |
| Configuration and deploy | [docs/architecture/configuration.md](docs/architecture/configuration.md) |
| Decisions and their reasons | [docs/architecture/decisions.md](docs/architecture/decisions.md) |
| Running the pilot: secrets, migrations, logs, password resets | [docs/operations.md](docs/operations.md) |
| Build plan, sprint by sprint | [docs/sprints/README.md](docs/sprints/README.md) |

Feature specs live in [docs/features/](docs/features/README.md). Each folder has `screens.md` (what the user sees) and `functionality.md` (rules, edge cases and acceptance criteria):

[users-and-auth](docs/features/users-and-auth/functionality.md) ·
[workspaces-and-projects](docs/features/workspaces-and-projects/functionality.md) ·
[work-items](docs/features/work-items/functionality.md) ·
[daily-plan-and-eod](docs/features/daily-plan-and-eod/functionality.md) ·
[blockers](docs/features/blockers/functionality.md) ·
[project-board](docs/features/project-board/functionality.md) ·
[notifications](docs/features/notifications/functionality.md) ·
[leave-and-holidays](docs/features/leave-and-holidays/functionality.md)

## Deployment

The pilot runs on **Vercel** with a **managed PostgreSQL 17** database. The function region is pinned in [`vercel.json`](vercel.json) so it sits next to the database; without it, Vercel uses its default region and every query travels much further.

- Pushing to `main` deploys to production.
- Set `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` and `CRON_SECRET` in Vercel for Production. The seed-only variables stay in the shell that runs `pnpm db:seed`.
- Run `pnpm db:migrate` against the production database **before** merging code that needs a schema change. Migrations add before they remove, so the running version keeps working in between.
- Vercel's free cron runs only once a day, so the **tick** GitHub Actions workflow calls `POST /api/cron/tick` every 2 hours with `Authorization: Bearer $CRON_SECRET`. It needs the repository secrets `CRON_SECRET` and `TICK_URL`.

The app has no Vercel-only code. It can also run on any server with `pnpm build && pnpm start` behind HTTPS, with `pnpm tick:loop` as a second process instead of the workflow. Step-by-step instructions are in [docs/architecture/configuration.md](docs/architecture/configuration.md#pilot-deploy) and [docs/operations.md](docs/operations.md).

## Contributing

- **Read the specs first.** Behaviour is defined in `docs/features/*/functionality.md`. Each acceptance criterion there becomes at least one test.
- **Run the checks** before you push: `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm test:e2e`. CI runs the same.
- **Schema changes** go through `pnpm db:generate`, and the generated migration is committed with the change.
- **This is a new Next.js.** Version 16 has breaking changes from older releases. Check the guides in `node_modules/next/dist/docs/` before relying on older patterns (see [AGENTS.md](AGENTS.md)).
- **UI changes** reuse the shared pieces so every action confirms itself with a toast, shows a loading state and asks before destroying anything: `useAction`, `Button` with `loading`, `ConfirmAction`, `PasswordInput`, `PageContainer` and `PageHeader`. Product and design rules are in [PRODUCT.md](PRODUCT.md) and [DESIGN.md](DESIGN.md).
- **Knowledge graph.** The repository keeps a code graph in `graphify-out/`. After changing code, refresh it with `graphify update .` (see [CLAUDE.md](CLAUDE.md)).
