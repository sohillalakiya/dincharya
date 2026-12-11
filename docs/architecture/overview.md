# Architecture overview

## Intent

Dinacharya is a new, standalone internal web portal. It does not reuse the existing Invinsense services in `~/code/dev`.

- **Problem:** project leads cannot see, each day, what each member planned, finished and is blocked on, so missed work goes unnoticed.
- **Outcome:** every activity starts as a work item with a type, a description and an estimate in days. Members pick work items for their morning plan and post an end-of-day (EOD) update on each. Blockers reach the lead at once. Leads get a digest when plans or EOD updates are missing, work is not done, or a work item runs over its estimate. Leads and workspace admins can open the project board for any date and see who did what.
- **Success:** every member of a pilot team posts a plan and an EOD update on working days, and leads act on blockers the same day without asking in chat.

## Goals, non-goals, anti-goals

- **Goals:** workspace -> project hierarchy; per-project roles; work items with estimates and overrun tracking; morning plan; EOD update; blockers; in-app alerts; leave and holidays.
- **Non-goals (MVP):** see [Out of scope](#out-of-scope).
- **Anti-goals:**
  - Alert spam: one digest per project per check, never one alert per task, and no digest when there is nothing to report.
  - Surveillance feel: kept small by showing members their own board only (user's call, 2026-12-07) and only their own work items (user's call, 2026-12-08); leads and admins see the team.
  - Data leaking between projects or organisations.

## Constraints

- **Stack:** Next.js 16 App Router, TypeScript, PostgreSQL. Pinned in `package.json`: Next 16.5, React 19.3, Drizzle ORM 0.45.4 (drizzle-kit 0.31), Better Auth 1.6.35, Zod 4.6, Tailwind 4.3, Vitest 4.1, Playwright 1.65, date-fns 4 with `@date-fns/tz`.
- **Package manager:** pnpm (agent's call).
- **Repository and CI:** GitHub, with GitHub Actions running lint, typecheck, unit and integration tests, and the Playwright tests on every push and pull request (user's decision). See [configuration.md](configuration.md#github-actions).
- **Hosting (user's decision, risk accepted):** the pilot runs on Vercel Hobby with Neon Free.
  - Vercel Hobby is for non-commercial use only, and Vercel can suspend a Hobby project without notice. The user accepts this risk for the pilot.
  - Company work data is stored on Neon, a third party.
  - The code stays portable (no Vercel-only APIs), so a move to Vercel Pro or a company server stays possible.
- **Cron:** the scheduled check runs every 2 hours. Vercel Hobby cron runs at most once per day, so a GitHub Actions scheduled workflow calls the tick URL instead (agent's call; fallback cron-job.org). See [scheduler.md](scheduler.md).
- **No email in the MVP:** login cannot use email invites or email password resets.
- **Logs:** the host's runtime logs only. No external monitoring in the MVP (agent's call).

## Approach

Chosen: one Next.js app plus a tick function, `runDueChecks(now)`, called every 2 hours through a secret-protected URL. A unique database row per project, date and check type makes each check idempotent. This works on any host.

Rejected:
- **pg-boss worker:** needs a long-running process, which rules out Vercel.
- **BullMQ with Redis:** adds a service and has the same long-running-process problem.

## System shape

```
Browser ──────────────> Next.js 16 app (Vercel) ──────> PostgreSQL (Neon)
  bell polls every 30 s   Server Actions for forms
                          GET  /api/notifications
GitHub Actions cron ───>  POST /api/cron/tick  (every 2 h, bearer secret)
```

- **App:** one Next.js 16 App Router app, with Cache Components on (`next.config.ts`). Server Actions handle all forms. Route handlers exist only for Better Auth (`/api/auth/[...all]`), `GET /api/notifications` (the bell) and `POST /api/cron/tick`. A proxy (`src/proxy.ts`) sends a visitor with no session cookie to `/login`; pages and actions still check the session themselves.
- **Database:** PostgreSQL, on Neon in the cloud and in Docker Compose locally. Drizzle ORM 0.45 with drizzle-kit migrations. See [data-model.md](data-model.md).
- **Auth and permissions:** Better Auth 1.6.x with email and password, plus one `can()` module for every permission check. See [auth-permissions.md](auth-permissions.md).
- **Time:** IANA timezones through a tested helper, `src/server/time.ts`. See [scheduler.md](scheduler.md#time-helper).
- **UI:** Tailwind 4 with shadcn/ui components on Base UI, sonner toasts, and light and dark themes. The look ("Calendar Leaf") is described in [DESIGN.md](../../DESIGN.md).
- **Configuration:** environment variables, seed and deploy steps are in [configuration.md](configuration.md).
- **Project location** (agent's call): `/home/sohil/code/dev/dinacharya`.

## Route map

`[ws]` is the workspace slug and `[key]` is the project key. Neither can change after creation, so stored notification links stay valid.

| Route | Who | Feature doc |
|---|---|---|
| `/login`, `/change-password` | everyone | [users-and-auth](../features/users-and-auth/screens.md) |
| `/oauth/consent?client_id=…&redirect_uri=…&sig=…` | a signed-in person an AI app sent to sign in: Allow or Deny the app | [mcp](../features/mcp/screens.md) |
| `/` | everyone | redirects to `/today` |
| `/admin` | Super Admin | [users-and-auth](../features/users-and-auth/screens.md), [workspaces-and-projects](../features/workspaces-and-projects/screens.md) |
| `/today`, `/today?date=YYYY-MM-DD` (an earlier day, read-only) | every member | [daily-plan-and-eod](../features/daily-plan-and-eod/screens.md), [blockers](../features/blockers/screens.md) |
| `/w/[ws]/p/[key]` | project members, WS admins, Super Admin | project home: links to the board and work items |
| `/w/[ws]/p/[key]/board?date=YYYY-MM-DD&member=<userId>&tagIds=<ids>`, `?tab=summary` | project members (only their own row), leads, WS admins, Super Admin | [project-board](../features/project-board/screens.md) |
| `/w/[ws]/p/[key]/work-items?type=&status=&priority=&tagIds=&assigneeId=<userId\|mine\|none>&createdFrom=&createdTo=&overEstimateOnly=1&page=&size=10\|25\|50`, `/w/[ws]/p/[key]/work-items/[number]` | project members (every item in their projects, user's call 2026-12-10), WS admins, Super Admin | [work-items](../features/work-items/screens.md) |
| `/w/[ws]/settings/{users,projects,schedule,tags,holidays}` (`users` takes `?page=&size=`) and `/w/[ws]/settings/projects/[key]` (one project's members and leads); bare `/w/[ws]/settings` redirects to `users` | WS admins, Super Admin | tabs split across [users-and-auth](../features/users-and-auth/screens.md), [workspaces-and-projects](../features/workspaces-and-projects/screens.md), [work-items](../features/work-items/screens.md) (Tags), [leave-and-holidays](../features/leave-and-holidays/screens.md) |
| `/leave` | every member | [leave-and-holidays](../features/leave-and-holidays/screens.md) |
| `/profile` | every user: change your own name (the email is read-only); make and revoke AI assistant tokens, see Recent activity, disconnect connected apps | [users-and-auth](../features/users-and-auth/screens.md), [mcp](../features/mcp/screens.md) |
| header bell | every member | [notifications](../features/notifications/screens.md) |
| `/api/auth/*` | Better Auth (login, logout, sessions), and its OAuth server for AI apps under `/api/auth/oauth2/*` (register, authorize, consent, token, revoke, introspect, userinfo; the client and consent management endpoints are switched off) | [users-and-auth](../features/users-and-auth/functionality.md), [mcp](../features/mcp/functionality.md#signing-in-with-oauth-2026-12-11-issuesmd-m2) |
| `GET /.well-known/oauth-protected-resource[/api/mcp]`, `GET /.well-known/oauth-authorization-server[/api/auth]` | anyone (public, any origin): OAuth discovery | [mcp](../features/mcp/functionality.md#signing-in-with-oauth-2026-12-11-issuesmd-m2) |
| `GET /api/notifications` | logged-in users | [notifications](../features/notifications/functionality.md) |
| `POST /api/cron/tick` (also `GET`, for Vercel Cron) | GitHub Actions with the secret | [scheduler](scheduler.md) |
| `POST /api/mcp` (also `GET`, `DELETE`) | AI assistants with a personal access token (`Authorization: Bearer dct_…`) or an OAuth app's access token (`Bearer dca_…`); stateless Streamable HTTP MCP server, 60 requests a minute per token or app and person | [mcp](../features/mcp/functionality.md) |

## Out of scope

Email, Slack and Teams, browser push, SSO, self sign-up, multi-organisation UI and billing, reports and analytics beyond the 30-day member summary, attachments, realtime (websockets), mobile app, i18n, audit log (apart from the MCP write log, shown to each person on `/profile`), data export, external monitoring.

## Related docs

[data-model.md](data-model.md) · [auth-permissions.md](auth-permissions.md) · [scheduler.md](scheduler.md) · [error-handling.md](error-handling.md) · [testing.md](testing.md) · [configuration.md](configuration.md) · [decisions.md](decisions.md)
