# Implementation sprints

Ten sprints build Dinacharya from an empty folder to a pilot on Vercel. Each sprint delivers a working slice of the app, the tests that prove it, and a manual test script you can follow by hand.

Status on 2026-12-09: sprints 1 to 10 are built and merged. Sprint 10 deployed the pilot on 2026-12-05 and the tick runs on GitHub. At its last progress record (2026-12-05), the pilot set-up, a few tick and Vercel checks and the owner's acceptance remained (see [sprint 10](sprint-10-pilot-deploy.md#progress)). Changes after the deploy (PRs #11 to #27) were made outside the sprint plan and are recorded in the feature docs. The sprint files are a historical record of the plan and are not updated for those changes. The user starts each sprint with an explicit request and accepts it at the end.

## Sprints

| # | Sprint | Goal | Depends on | Criteria |
|---|---|---|---|---|
| 1 | [Foundation](sprint-01-foundation.md) | Repository, tooling, full database schema, test harness, CI | none | foundation checks |
| 2 | [Login and Super Admin](sprint-02-login-and-super-admin.md) | Seed, login, forced password change, `can()`, workspaces, workspace admins, app shell | 1 | 6 |
| 3 | [Workspace settings and memberships](sprint-03-workspace-settings.md) | Users, Projects and Schedule tabs, leads, soft remove | 2 | 6 |
| 4 | [Work items and tags](sprint-04-work-items-and-tags.md) | Work items, estimates, days worked, notes, re-estimate, tags | 3 | 12 |
| 5 | [Daily plan](sprint-05-daily-plan.md) | `/today` morning plan, picker, suggestions, late flag, "no work" | 4 | 5 |
| 6 | [EOD, day lock and blockers](sprint-06-eod-and-blockers.md) | EOD form, item completion, overrun prompt, day lock, blockers | 5 | 5 |
| 7 | [Project board and summary](sprint-07-project-board.md) | Day tab with date and member filters, 30-day summary | 6 | 7 |
| 8 | [Leave and holidays](sprint-08-leave-and-holidays.md) | `/leave`, Holidays tab, record and remove leave on the board | 7 | 1 |
| 9 | [Scheduler and bell](sprint-09-scheduler-and-bell.md) | `runDueChecks`, tick route, digest, catch-up, notification bell | 8 | 10 |
| 10 | [Pilot deploy](sprint-10-pilot-deploy.md) | Vercel, Neon, GitHub Actions tick, production checks | 9 | deploy checks |

All 52 acceptance criteria that the feature docs and [scheduler.md](../architecture/scheduler.md) held when the sprints were planned are covered. Criteria added after the pilot deploy belong to no sprint and are ticked in the feature docs. Some criteria have a part that needs a later sprint (for example "left out of scheduled checks" needs the scheduler). The sprint that finishes such a criterion says so in its coverage table.

## How a sprint runs

1. The user asks to start sprint N.
2. Create a branch `sprint-NN-<name>` from `main`.
3. Work through the tasks in order. Each task is test-first:
   1. Write the tests listed in the task.
   2. Run them and confirm they fail for the expected reason.
   3. Write the code.
   4. Run them and confirm they pass.
   5. Commit with the message given in the task.
4. Run the full checks: `pnpm lint && pnpm typecheck && pnpm test && pnpm test:e2e`.
5. Push and open a pull request. GitHub Actions CI must pass.
6. Run the sprint's manual test script, or hand it to the user.
7. The user checks the acceptance criteria, accepts the sprint and merges the pull request.

## Definition of done (every sprint)

- Every task is committed, and every test listed in the sprint exists and passes.
- `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm test:e2e` pass locally and in CI.
- The manual test script was run, and every step gave the expected result.
- Every acceptance criterion in the sprint's coverage table is ticked in its feature doc.
- If the build changed a rule, the feature doc was updated in the same pull request.
- `pnpm db:seed:demo` still loads, and includes data for the sprint's features.
- No secrets in the repository.

## Shared conventions

Every sprint follows these. A task that adds a name lists it under **Produces**. A task that uses a name from an earlier sprint lists it under **Consumes**.

### Project layout

```
dinacharya/
├── .github/workflows/        ci.yml (sprint 1), tick.yml (sprint 10)
├── docker-compose.yml        Postgres 17 with dinacharya and dinacharya_test databases
├── drizzle/                  generated SQL migrations
├── drizzle.config.ts
├── scripts/                  seed.ts, seed-demo.ts, tick.ts, tick-loop.ts, reset-password.ts
├── src/
│   ├── app/
│   │   ├── (auth)/           /login, /change-password
│   │   ├── (app)/            /today, /leave, /admin, /w/[ws]/...
│   │   └── api/              auth/[...all], notifications, cron/tick
│   ├── components/           shared UI; components/ui is shadcn/ui
│   ├── lib/                  pure code with no database access: validation/, slug.ts, estimate.ts, tags.ts, links.ts
│   ├── proxy.ts              Next.js 16 request proxy (cheap "no session cookie" redirect only)
│   └── server/
│       ├── db/               index.ts (db client), schema/*.ts
│       ├── services/         one file per feature; functions (db, actor, input) -> ActionResult
│       ├── queries/          read models for pages
│       ├── actions/          'use server' wrappers built with defineAction
│       ├── board/            board and summary calculations
│       ├── scheduler/        runDueChecks, digest
│       ├── auth.ts  authz.ts  session.ts  action.ts  result.ts  notify.ts  time.ts  env.ts  log.ts
└── tests/
    ├── unit/                 pure functions, no database
    ├── integration/          services and queries against the real test database
    ├── e2e/                  Playwright
    └── helpers/              db.ts (resetDb), factories.ts, actors.ts
```

### Shared names

| Name | File | Sprint | Purpose |
|---|---|---|---|
| `ActionResult<T>`, `ok()`, `fail()` | `src/server/result.ts` | 1 | `{ ok: true, data } \| { ok: false, code, message, fieldErrors? }` |
| `AppError` | `src/server/result.ts` | 1 | thrown inside services; `defineAction` turns it into `fail(code)` |
| `env` | `src/server/env.ts` | 1 | Zod-checked environment variables; the app fails at start-up if one is missing |
| `localDate`, `dueAt`, `isPastDue`, `isWorkingDay`, `previousWorkingDay`, `nextWorkingDay`, `isLocked` | `src/server/time.ts` | 1 | all timezone logic |
| `Actor`, `loadActor`, `requireActor` | `src/server/session.ts` | 2 | the logged-in user with their active memberships |
| `defineAction` | `src/server/action.ts` | 2 | validates input, loads the actor, maps errors |
| `can`, `assertCan`, `Action`, `Resource` | `src/server/authz.ts` | 2 | the one permission check; each sprint adds its actions |
| `addWorkspaceMember`, `removeWorkspaceMember`, `addProjectMember`, `removeProjectMember` | `src/server/services/memberships.ts` | 2, 3 | memberships with soft remove and restore |
| `notify` | `src/server/notify.ts` | 4 | writes notification rows inside a transaction |
| `getDaysWorked`, `isOverEstimate` | `src/server/queries/work-items.ts`, `src/lib/estimate.ts` | 4 | days worked and the over-estimate rule |
| `leadRecipients` | `src/server/notify.ts` | 6 | a project's active leads, or its workspace admins when it has no lead |
| `effectiveEntryStatus` | `src/lib/day-lock.ts` | 6 | an entry still `planned` on a locked day reads as `not_done` |
| `boardLink`, `workItemLink` | `src/lib/links.ts` | 4, 7 | the stored notification links |
| `runDueChecks` | `src/server/scheduler/run-due-checks.ts` | 9 | the scheduled check |

### Testing

| Level | Tool | Location | Command |
|---|---|---|---|
| Unit | Vitest | `tests/unit/**/*.test.ts` | `pnpm test:unit` |
| Integration | Vitest against `TEST_DATABASE_URL` | `tests/integration/**/*.test.ts` | `pnpm test:integration` |
| Both | Vitest | | `pnpm test` |
| End to end | Playwright (Chromium) | `tests/e2e/**/*.spec.ts` | `pnpm test:e2e` |

- Integration test files run one at a time (`fileParallelism: false`), and each test starts with `resetDb()`, which empties every table.
- `tests/helpers/factories.ts` creates rows directly: `makeOrg`, `makeUser`, `makeWorkspace`, `makeProject`, `makeMember`, `makeWorkItem`, `makeDayPlan`, `makeEntry`, `makeBlocker`, `makeLeave`, `makeHoliday`. Each sprint adds the factories it needs.
- `tests/helpers/actors.ts` has `actorFor(db, userId)`, which wraps `loadActor`, so tests call services as a given user.
- Services take `now` where time matters, so tests never need a fake clock.
- The E2E database is reset and loaded by `tests/e2e/global-setup.ts` before each Playwright run.

### Demo data

`pnpm db:seed:demo` loads the same people in every sprint. Each sprint adds data for its features. All demo passwords are `Demo-pass-123`, and demo users do not have to change them, except `new@demo.test`.

| Person | Email | Role |
|---|---|---|
| Super Admin | `admin@demo.test` | Super Admin |
| Wendy | `wsadmin@demo.test` | admin of workspace Web Team (`web-team`) |
| Leo | `lead@demo.test` | lead of project WEB |
| Asha | `asha@demo.test` | member of WEB |
| Ravi | `ravi@demo.test` | member of WEB, and lead of OPS in workspace Ops (`ops`) |
| Nina | `new@demo.test` | member of Web Team, must change password |

Demo dates are relative to the day the seed runs (today, the previous working day and so on), so the demo always looks current.

### Testing time-based features by hand

The app uses the real clock. To see a late plan, a day lock or a digest without waiting, change the workspace's due times in **Settings > Schedule**:
- To make plan-due pass, set it to a time a few minutes ago.
- To run the scheduler, use `pnpm tick` (now) or `pnpm tick --at <ISO time>`.

## Execution mode

- Sprints 1, 8 and 10: inline execution (small, sequential tasks).
- Sprints 2 to 7 and 9: delegated execution, one subagent per task with a review between tasks, because the tasks are many and touch many files.

## Sources (checked 2026-12-02)

- Next.js 16 renames `middleware.ts` to `proxy.ts`: https://nextjs.org/docs/app/api-reference/file-conventions/proxy
- Better Auth 1.6 admin plugin (createUser, setUserPassword, banUser, unbanUser, revokeUserSessions): https://better-auth.com/docs/1.6/plugins/admin
- Other versions and limits: [decisions.md](../architecture/decisions.md#sources-checked-2026-12-02)
