# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Members:** people on Infopercept's pilot teams. The pilot covers mixed teams: engineering (developers, QA) and non-engineering teams such as security operations, support and research, all using the same workspace and project setup. Each working morning a member picks the work items they will work on. At the end of the day they post an update on each one. They do this from a work laptop or desktop at their desk during office hours. Phones are rarely used.
- **Project leads:** also participants (a lead posts plans and EODs and is checked like any member). Their extra job is to act on blockers the same day and to see, on the project board, who did what on any date, without asking in chat.
- **Workspace admins:** set up projects, memberships, the workspace schedule, tags and holidays, and create user accounts.
- **Super Admin:** one or more people for the whole organisation. Creates workspaces, workspace admins and other Super Admins at `/admin`.

Roles belong to a membership, so one person can be a workspace admin in one workspace, a lead in one project and a member in another.

## Product Purpose

Dinacharya (दिनचर्या, "daily routine") is an internal web portal for daily work tracking. Project leads cannot see, each day, what each member planned, finished and is blocked on, so missed work goes unnoticed. Dinacharya makes every activity a work item with a type, a description and an estimate in days. Members plan against work items each morning and post an end-of-day (EOD) update on each one. Blockers reach the lead at once, and leads get a digest when something is missing or overrunning.

**Success:** every member of a pilot team posts a plan and an EOD update on working days, and leads act on blockers the same day without asking in chat.

## Positioning

The daily cycle is built on work items. A plan entry must point to a real work item with an estimate, so a day's work shows up as days worked against that estimate. Overrun is noticed and explained at EOD, not found later. Leads and admins see the whole team on the board and every work item. A member sees only their own row, items and blockers there (user's call, 2026-12-07), so the tool reports work and does not feel like surveillance. On the Work items tab every member sees every item in their projects (user's call, 2026-12-10, replacing the 2026-12-08 own-items-only rule), and may comment on any of them, but only the reporter, the assignee and leads change one.

## Operating Context

- **Daily cycle per workspace:** the morning plan is due at the workspace's plan-due time. The EOD is due at EOD-due and is submitted once: it is final, recorded on the board, and the project leaves Today (user's call, 2026-12-08). A missing EOD can still be sent until the next working day's plan-due, when the day locks. Each workspace has its own timezone, working days and holidays.
- **Home screen:** `/today`, grouped by workspace and then by project. It shows a missing EOD for yesterday (until plan-due), the morning plan with suggestions, today's entries, and the EOD form; after the EOD, only a "Day closed" line with a link to the board. Earlier days open read-only from the calendar leaf (`/today?date=…`).
- **Leads:** the project board (`/w/[ws]/p/[key]/board`) has a Day tab (who did what on a date, over-estimate items) and a 30-day member Summary tab, both with member and tag filters. Members see only their own row on both tabs.
- **Alerts:** in-app only. The header bell polls every 30 s. Blocker alerts go to the lead straight away. Digests are sent by a scheduled check every 2 hours, with one digest per project per check and none when there is nothing to report.
- **Accounts:** admins create every account (no self sign-up, no email). New and reset accounts get a temporary password and must change it before using the app.
- **Pilot:** runs at https://my-dincharya.vercel.app for the organisation "Infopercept".

## Capabilities and Constraints

- **Built:** login and forced password change; editing your own name at `/profile`; an MCP server for AI assistants at `/api/mcp`, signed in with personal access tokens made on `/profile` or through OAuth (claude.ai custom connectors, listed as Connected apps on `/profile`), with tools to read your day, work items, leave and the board, and to plan and reorder, submit the plan and EOD (with a confirm box where the app supports it), create, edit, re-estimate, reassign and move items, add notes, raise and resolve blockers, and record leave (no admin tools; user's calls 2026-12-09 and 2026-12-11), a 60-a-minute limit per token or app, and each change listed under Recent activity on `/profile`; Super Admin console, with several Super Admins; workspace settings (Users with Member and Admin roles, Projects, Schedule, Tags, Holidays); work items (Task, Bug, Feature, Improvement, Research, Support) with priority, estimates, days worked, overrun, notes and tags, deletable even once planned, editable from the list's row menu; paged lists (10, 25 or 50 rows); morning plan, with a new-item pop-up on Today (type, priority, tags, "Create only") and "Add to plan & submit" after submitting; Today-created items private until submitted; EOD with Done / Partial / Not done, where Done closes the work item; a final EOD; read-only past days on Today; day lock; nothing late on non-working days, holidays or full-day leave; blockers; project board and 30-day summary with member and tag filters; personal and lead-recorded leave; the notification bell and scheduled digests.
- **Stack (existing):** Next.js 16 App Router, React 19, TypeScript, Drizzle ORM on PostgreSQL (Neon), Better Auth, Tailwind 4 with shadcn/ui (Base UI), lucide icons, sonner toasts. Server Actions handle all forms.
- **Hosting:** Vercel Hobby and Neon Free for the pilot. The code avoids Vercel-only APIs so it can move hosts.
- **Themes:** light and dark, both shipped, with a switch in the user menu (decided 2026-12-05 for the visual redesign).
- **Out of scope (MVP):** email, Slack/Teams, browser push, SSO, self sign-up, multi-organisation UI, billing, reports beyond the 30-day summary, attachments, realtime, mobile app, i18n, audit log, data export.
- **Terms:** work item, plan, EOD (update), blocker, digest, over estimate / overrun, day lock, late, workspace (slug `[ws]`), project (key `[key]`), lead, workspace admin, Super Admin.
- **Interaction bar (user's stated expectations):** every change confirms itself with a toast; actions show a loading state; menus are real menus that close on outside click; destructive actions ask for confirmation; password fields can be shown; the logo always leads home. New UI uses the shared pieces: `useAction`, `Button loading`, `ConfirmAction`, `PasswordInput`, `PageContainer` / `PageHeader`.

## Brand Commitments

- **Name:** Dinacharya, with the meaning दिनचर्या, "daily routine". Binding.
- **Mark:** a sunrise. It is part of the identity and the motif carries forward (currently lucide's `SunriseIcon` in a rounded tile, `src/components/logo.tsx`). Its exact drawing may be refined, but the sunrise stays.

## Evidence on Hand

- Product and feature specs: `docs/architecture/` and `docs/features/*/screens.md` / `functionality.md`.
- Demo data: `pnpm db:seed:demo` loads a demo organisation with workspaces, projects, users and plans (local only).
- There are no user testimonials, usage metrics or pilot results yet. Do not invent any.

## Product Principles

1. **The daily cycle is the product.** Posting a plan and an EOD must be fast and frictionless at the desk. Every other screen supports that ritual.
2. **Nothing missed goes unnoticed, and nothing noisy gets sent.** Blockers and overruns surface straight away. Digests are batched and skipped when empty.
3. **Visibility fits the role.** Leads and admins see the team's daily record; a member sees their own record, and every work item in their projects (user's calls, 2026-12-07 and 2026-12-10). The tool reports work and never feels like surveillance.
4. **One vocabulary for every team.** Engineering and non-engineering teams share the same work item types, words and flows. Nothing should assume a developer is using it.
5. **It should feel finished.** The user judges the app by how smooth it is, not only by whether it works: feedback, loading and confirmation on every action.
