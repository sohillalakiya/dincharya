# AI assistant access (MCP): functionality

Screens: [screens.md](screens.md). Shared rules: [auth-permissions.md](../../architecture/auth-permissions.md), [data-model.md](../../architecture/data-model.md).

Status (2026-12-10): built. Personal access tokens, the MCP server at `/api/mcp`, its read tools and its write tools for the daily cycle (plan, EOD, work items, notes, blockers).

## Purpose (user's call, 2026-12-09)

A member can run the daily cycle from an AI assistant (Claude Code, Claude Desktop, Cursor, Claude on claude.ai or any other MCP client): see their day, plan, post the EOD and raise blockers, and since 2026-12-11 reorder the plan, change an item's status, assignee, details or estimate, and record leave. Admin settings stay in the app. Dinacharya is the MCP **server**; it does not call other MCP servers. The assistant signs in with a **personal access token** the member makes on `/profile`, or, for apps that can't take a token such as claude.ai custom connectors, through **OAuth** (since 2026-12-11, see below), and acts as that member with exactly their rights.

## Personal access tokens

- Anyone can make tokens for themselves on `/profile`. Nobody can make, see or revoke anyone else's tokens, the Super Admin included.
- **Name:** 1–60 characters, trimmed, so the owner can tell their tokens apart ("Claude Code on my laptop").
- **Lifetime:** 30 days, 90 days (the default), 1 year or never expires.
- **Format:** `dct_` followed by 43 base64url characters (32 random bytes). The `dct_` prefix makes a leaked token easy to recognise.
- **Shown once.** The token appears only in the dialog that made it. The database keeps its SHA-256 hash and its first 8 characters (for example `dct_Ab3x`), never the token itself, so a lost token cannot be shown again: revoke it and make a new one.
- **At most 10 active tokens** per person. An 11th gives `CONFLICT` "You already have 10 active tokens. Revoke one first." Revoked and expired tokens do not count.
- **Revoking** takes effect at once and cannot be undone. Revoked and expired tokens leave the list.
- **Last used** is recorded when an assistant uses the token, at most once every 5 minutes.

## When a token stops working

A request with the token is refused (as if it had no token) when:
- it was revoked, or its expiry has passed;
- its owner is deactivated (a reactivated owner's tokens work again, unless they expired in between);
- its owner must change a temporary password (it works again once they have changed it);
- an admin reset the owner's password: a reset revokes **every** token the person holds, since the account may have been in someone else's hands (agent's call). Changing your own password keeps your tokens.

The same holds for an app connected through OAuth (below), with two differences: an admin password reset **and** a deactivation disconnect every connected app (its tokens and consent are deleted, so reactivating doesn't quietly reconnect it), and an access token lasts an hour, after which the app uses its refresh token.

## Signing in with OAuth (2026-12-11, `ISSUES.md` M2)

Apps that can't take a pasted token, such as a custom connector on claude.ai, sign in with OAuth 2.1 instead, through Better Auth's `@better-auth/oauth-provider` plugin (`src/server/auth.ts`):
- **Discovery:** a request to `/api/mcp` without a valid token gets `401` with `WWW-Authenticate: Bearer realm="dinacharya", resource_metadata="<site>/.well-known/oauth-protected-resource/api/mcp"`. That document (RFC 9728) names the authorization server, `<site>/api/auth`, whose metadata (RFC 8414) is at `/.well-known/oauth-authorization-server/api/auth`. Both are also served at the bare root paths, are public, allow any origin, and are skipped by the sign-in redirect (`src/proxy.ts`).
- **Registration:** any app may register itself (dynamic client registration, public clients, PKCE with S256 required). Nothing is granted until a person allows it. Apps nobody allowed are deleted by the tick a day after registering; an app someone disconnected is kept (`oauth_client.disconnected_at`), so it can reconnect with the client id it holds. The plugin's own client and consent management endpoints (create, update, delete, rotate secret, list clients, update or delete consent, end session) are switched off (`disabledPaths`): apps only register, and people disconnect on `/profile`.
- **Sign-in:** the app sends the person to `/api/auth/oauth2/authorize`; signed out, they go to `/login`, which then carries on with the sign-in instead of opening Today. The first time, `/oauth/consent` asks "Connect Claude?", with the app's name, "Allowing sends you back to <host>" (the host of this request's `redirect_uri`, which is signed, not just the app's first registered one) and a reminder that the name is the one the app gave itself, what it will be able to do, and **Allow** / **Deny**. Deny sends them back to the app with `access_denied`. A sign-in link is signed and lasts 10 minutes; logging in from an old or altered one says "This sign-in link has expired. Start connecting again from the app."
- **Tokens:** opaque access tokens `dca_…` (an hour) and, with the `offline_access` scope, refresh tokens `dcr_…`. Both are stored only as the SHA-256 of the part after the prefix, as personal tokens are. Scopes are `mcp` and `offline_access`; an app gets exactly what its owner can do, like a personal token.
- **On `/api/mcp`:** `dct_` tokens go to `resolveTokenActor`, anything else to `resolveOAuthActor` (`src/server/oauth-token-auth.ts`). It refuses an unknown or expired token, one without the `mcp` scope, a disabled app, a token whose owner no longer allows the app (no consent), a deactivated owner and an owner due a password change. The rate limit and the write log count per app and person (`oauth:<client id>:<user id>`), so people sharing one registered app don't share a limit, and the write log shows the app's name as the token.
- **Connected apps** on `/profile` lists the apps a person allowed, with when they connected and were last active, and **Disconnect** (asks first). Disconnecting deletes the app's tokens for them, any sign-in codes it hasn't exchanged yet (the plugin's code exchange checks only the session, not the consent) and their consent, so connecting again asks again.

To connect Claude on the web: Settings → Connectors → Add custom connector, with the URL `https://my-dincharya.vercel.app/api/mcp`, then sign in and allow it when asked.

## What a token can do

- Exactly what its owner can do in the app, through the same server code and permission checks (`can()`, `visibleWorkItem`, `canSeeWholeBoard`). A plain member's assistant sees only that member's own board row and work items. A token never adds rights.
- Admin actions (users, projects, schedule, tags, holidays), deleting and cancelling items are left out of MCP. Leave was added on 2026-12-11 (`ISSUES.md` M5), with the app's rules.

## The MCP server (`/api/mcp`)

- Streamable HTTP at `<site>/api/mcp`, with `Authorization: Bearer dct_…` (a personal token) or `Bearer dca_…` (an OAuth app's access token). It serves the 2026-07-28 MCP revision and, for older clients, the 2025 stateless handshake (`initialize`). It is stateless: every request builds a fresh server for the token's owner, so it runs on serverless functions and keeps nothing between requests.
- A missing, unknown, revoked or expired token, a deactivated owner or one due a password change gets `401` with `WWW-Authenticate: Bearer` and the `resource_metadata` link for OAuth sign-in, and no detail.
- **Rate limit** (2026-12-11, `ISSUES.md` M1): each token may make 60 requests a clock minute, every MCP request counting (`initialize` and `tools/list` too). Past that the route answers `429` with `Retry-After` (seconds to the next minute) and `RATE_LIMITED`, "Too many requests: 60 a minute per token. Try again in Ns.", before any tool runs. The count is kept in Postgres (`mcp_rate_limits`), so every serverless instance shares it; the tick deletes windows older than an hour.
- On connecting, the assistant is told the vocabulary (workspace, project, work item, plan, EOD, blocker, day lock) and to start with `whoami`, then `get_today`.
- **References:** a project is its key (`WEB`), or `workspace-slug/WEB` when the person has that key in more than one workspace; the error then lists the choices. A work item is `WEB-12` or `web-team/WEB-12`. Keys and slugs are case-insensitive. Dates are `yyyy-MM-dd` in the workspace's calendar, and times are shown in the workspace's timezone.
- **Errors:** a refused call comes back as a tool error with the app's code and message (for example `NOT_FOUND: Not found`, or `VALIDATION: …` with field errors), so the assistant can explain or retry. Anything unexpected is logged and returned as `INTERNAL` with a reference id.
- **Logs:** each call writes one `mcp tool call` log line with the tool, user, token key, duration and outcome. Inputs are not logged, since they may hold notes.
- **Write log** (2026-12-11, `ISSUES.md` M3): every call to a write tool (any tool not marked read-only) is also kept in `mcp_write_log`, whether it worked or was refused: the user, the token and its name at the time, the tool, what it acted on (the item it created, else the item or project it was given, e.g. `WEB-12`), and the error code if refused. No other input is kept. Rows are kept 90 days (the tick deletes older ones). The owner sees them on `/profile` as Recent activity.
- **Confirming an EOD** (2026-12-11, owner's call, `ISSUES.md` M4): `submit_eod` first runs every check the EOD would (`checkEod`), so a refused EOD is refused before anyone is asked. Then, when the client can show confirmation forms, it asks the person: "Submit your EOD for WEB on Thu, 11 Dec 2026? It's final.", one line per row (item, title, status, note and overrun reason cut to 80 characters, and a new estimate), and one **confirm** tick box. Only an accepted form with the box ticked saves; declining (or leaving it unticked) gives `NOT_CONFIRMED` "The person declined. Nothing was saved: ask them what to change.", and dismissing it "The confirmation was dismissed. Nothing was saved." This works on the 2026-07-28 protocol, where each request carries the client's capabilities and the form travels as an `input_required` result the client answers on its retry. 2025-era clients, and 2026 clients without forms, submit as before: the server's instructions and the tool's description tell the assistant to confirm with the person first. The answer comes from the client, so a client that fakes it can still submit without asking, as one could before.
- **Via assistant** (2026-12-11, owner's call): a plan sent with `submit_plan`, an EOD sent with `submit_eod`, and a day marked with `mark_no_work` are flagged (`day_plans.plan_by_assistant`, `eod_by_assistant`). The Board's member sheet then says "Plan via assistant", "EOD via assistant" or "Plan & EOD via assistant", so leads can tell. Only the MCP tools set the flags; the app's own actions can't. Undoing no work, or a plan going back to draft, clears them.

### Read tools (built)

All are marked read-only.

| Tool | Input | What it returns | Backed by |
|---|---|---|---|
| `whoami` | none | name, email, Super Admin flag, workspaces (role, timezone, today's date, due times) and projects (key, role) | `listSwitcher` |
| `get_today` | `date?` (a past day, read-only) | per workspace and project: the plan's state (`not_started`, `draft`, `plan_submitted`, `plan_submitted_late`, `no_work`, `eod_submitted`), `dayPlanId`, entries (`entryId`, `WEB-12`, status, notes, estimate, days worked, over estimate, blocked, tags), suggestions, open items not yet planned, a pending EOD for the previous working day | `getTodayView` |
| `list_work_items` | `project`, `status[]?` (default open and in progress), `assignee?` (`me`, `unassigned`, `me_and_unassigned`), `type[]?`, `priority[]?`, `overEstimateOnly?`, `limit?` (default 50, at most 200) | the items with total and shown counts | `listWorkItems` |
| `search_plannable_items` | `project`, `query` | up to 20 items the person can plan today (theirs or unassigned, open or in progress, not already planned), matched by `WEB-12`, number, title word or tag | `searchPlannableItems` |
| `get_work_item` | `item` (`WEB-12`) | the item in full: description, status, estimates, tags, blockers, the last 30 daily-log rows and notes (with totals) | `getWorkItemDetail` |
| `list_leave` | `person?` (`me` by default, or the email or name of someone whose leave you manage), `from?`, `to?` | the person's leave dates, each `full`, `am` or `pm`, latest first | `listLeaveFor` (2026-12-11) |
| `get_board_day` | `project`, `date?` (default today), `member?` (name contains) | the board's Day tab: counts, each member's plan and EOD state and entries, items over estimate, open blockers; a member gets only their own row | `getBoardDay` |

### Write tools (built)

Each calls the service the matching Server Action calls, with the server's clock, so the app's rules apply unchanged: permissions, visibility, which items can be planned, the day lock, late flags, notifications and a final EOD. Tools that act on a plan entry take the work item (`WEB-12`) and find it in today's plan for its project; "not in today's plan" is a `VALIDATION` error. `submit_eod`, `remove_plan_entry` and `remove_leave` are marked destructive, and the server's instructions tell the assistant to confirm an EOD, or any change the person didn't spell out, before calling.

| Tool | Input | Does | Backed by |
|---|---|---|---|
| `create_work_item` | `project`, `type`, `title`, `description`, `estimateDays`, `priority?`, `tags` (at least one), `assignee?`, `assignToMe?` | creates an item, as the Work items page does: visible to the project at once, unassigned unless `assignee` (`me`, or an active project member's email or name: an exact name wins, a partial one must be unique) or `assignToMe` is given. Someone else is notified and offered it on their Today (2026-12-10) | `createWorkItem` (`source: "list"`) |
| `create_and_plan_work_item` | as above, without `assignToMe` | creates an item assigned to you and plans it today, as Today's pop-up does; private until in a submitted plan | `createAndPlanWorkItem` |
| `add_work_item_note` | `item`, `kind` (`comment`, `progress`), `body` | adds a note; the reporter and assignee are notified | `addNote` |
| `add_plan_entry` | `item`, `todayNote?` | plans an item today (yours or unassigned, open or in progress); joins a submitted plan straight away | `addEntry` |
| `remove_plan_entry` | `item` | takes it out of today's plan (the item stays) | `removeEntry` |
| `set_today_note` | `item`, `note` (blank clears it) | sets today's note on a planned item | `setTodayNote` |
| `set_goal_done` | `item`, `done` | ticks Goal done; only pre-fills the EOD | `setEntryDone` |
| `submit_plan` | `project` | submits today's plan; returns whether it was late | `submitPlan` |
| `mark_no_work` | `project` | no work on that project today; closes the day | `markNoWork` |
| `undo_no_work` | `project` | reopens a no-work day so items can be planned | `undoNoWork` |
| `submit_eod` | `dayPlanId` (from `get_today`, today's or the pending previous day's), `rows[]`: `entry` (`WEB-12` or an `entryId`), `status` (`done`, `partial`, `not_done`), `note?`, `overrunReason?`, `newEstimateDays?` | submits the EOD; Done closes the item. Final | `submitEod` |
| `raise_blocker` | `item`, `description` | raises a blocker; the project's leads are alerted | `raiseBlocker` |
| `resolve_blocker` | `blockerId` (from `get_work_item` or `get_board_day`) | resolves it; the raiser, leads and admins can | `resolveBlocker` |
| `reorder_plan` | `project`, `items[]` (every planned item once, in the new order) | reorders today's plan; a list that misses, repeats or adds an item is refused | `reorderEntries` (2026-12-11) |
| `change_status` | `item`, `to` (`in_progress`, `done`, `reopen`) | starts, finishes or reopens an item; its reporter or assignee, anyone when it is unassigned, and leads | `changeStatus` (2026-12-11) |
| `change_assignee` | `item`, `assignee` (`me`, a member's email or name, or `null` to unassign) | changes the assignee, by the same rule; someone else is notified and offered it on Today | `changeAssignee` (2026-12-11) |
| `edit_work_item` | `item`, `title?`, `description?`, `type?`, `priority?`, `tags?` (replaces the list) | edits the item; its reporter and leads | `updateWorkItem` (2026-12-11) |
| `re_estimate` | `item`, `estimateDays`, `reason` | sets a new estimate, not below days worked, kept as a re-estimate note; its reporter or assignee, and leads | `reEstimate` (2026-12-11) |
| `record_leave` | `date`, `part` (`full`, `am`, `pm`), `person?` | records leave for you, or as a lead or WS admin for someone you manage, as the Board's leave actions do | `addLeave` (2026-12-11) |
| `remove_leave` | `date`, `person?` | removes that date's leave: your own from today on, or anyone's you manage, past dates included | `removeLeave` (2026-12-11) |

## Connecting an assistant

Make a token on `/profile`; the dialog shows the setup. For Claude Code:

```sh
claude mcp add --transport http dinacharya https://my-dincharya.vercel.app/api/mcp --header "Authorization: Bearer dct_…"
```

Other clients take a JSON config with `"type": "http"`, the URL and the `Authorization` header. Clients that sign in with OAuth, such as claude.ai, need only the URL (see "Signing in with OAuth" above).
- The server-side rules that Today relies on hold for the assistant too: a locked day can't be changed, an EOD needs a submitted plan, and a cancelled item must be un-cancelled before it is started or marked done (fixed 2026-12-09, `ISSUES.md` B2, B9, B10).

## Inputs

| Input | Type | Required | Constraints | Default |
|---|---|---|---|---|
| name | string | yes | 1-60 chars, trimmed | none |
| expiresInDays | 30, 90, 365 or null (never) | yes | one of those | 90 in the form |

## Edge cases

| Case | Expected behaviour |
|---|---|
| Blank name | `VALIDATION`, "Give the token a name" |
| 11th active token | `CONFLICT`, "You already have 10 active tokens. Revoke one first." |
| Revoking someone else's token, an unknown one or one already revoked | `NOT_FOUND`; nothing changes |
| A request with a revoked, expired or unknown token, or none | `401` with `WWW-Authenticate: Bearer`; the server says nothing about why |
| A 61st request from one token in the same minute | `429` with `Retry-After`, `RATE_LIMITED`; nothing runs |
| A project key in two of the person's workspaces | `VALIDATION`, listing `slug/KEY` for each |
| A project or item the person can't see | `NOT_FOUND`, as in the app |
| A malformed item reference | `VALIDATION`, "… is not a work item reference like WEB-12" |
| `remove_plan_entry`, `set_today_note` or `set_goal_done` on an item not in today's plan | `VALIDATION`, "WEB-12 is not in today's plan" |
| `add_plan_entry` on a no-work day | `VALIDATION`, "The plan is closed"; `undo_no_work` reopens it |
| `submit_eod` on someone else's plan | `NOT_FOUND`; nothing changes |
| `submit_eod` twice | `VALIDATION`, "This EOD is already submitted" |
| `reorder_plan` with an item missing, repeated or not in the plan | `VALIDATION`, listing today's plan |
| `submit_eod` declined in the confirmation form | `NOT_CONFIRMED`, "The person declined. Nothing was saved: ask them what to change." (dismissed: "The confirmation was dismissed. Nothing was saved.") |
| `record_leave`, `remove_leave` or `list_leave` naming someone you don't manage | `VALIDATION`, "No one whose leave you manage matches …"; their name is never confirmed |
| Owner deactivated, or must change their password | Refused until reactivated, or until the password is changed |
| Admin resets the owner's password | All the owner's tokens are revoked |

## Acceptance criteria

- [x] Creating a token shows it once, with a copy button, the `claude mcp add` command and a JSON config; the list then shows only its name and prefix.
- [x] Only the token's hash is stored; the list shows the owner's active tokens only, newest first.
- [x] A person can hold at most 10 active tokens; revoking one frees a slot.
- [x] Revoke asks first, then the token stops working at once.
- [x] A revoked, expired or unknown token, a deactivated owner, or an owner who must change their password gives no access.
- [x] An admin password reset revokes all of the person's tokens.
- [x] `/api/mcp` answers MCP requests with a valid token (modern and 2025 clients) and refuses (401) without one or with a revoked one.
- [x] A member's assistant sees only what that member sees in the app: their own items and board row; a lead's sees the whole project.
- [x] A project key in two of the person's workspaces asks for the slug.
- [x] Write tools follow the same rules as the app: a whole day (plan, submit, blocker raised and resolved by the lead, EOD closing a Done item) works through MCP, and the app's refusals come back as tool errors.
- [x] `submit_eod`, `remove_plan_entry` and `remove_leave` are marked destructive; the assistant is told to confirm an EOD first.
- [x] Reorder, status, assignee, edit, re-estimate and leave tools follow the app's rules, with the app's refusals as tool errors (M5).
- [x] A client that supports confirmation forms is shown the EOD's rows before `submit_eod` saves anything; declining or dismissing saves nothing (`NOT_CONFIRMED`); an EOD that would be refused is refused before asking; other clients submit as before (M4).
- [x] A token's 61st request in a clock minute gets `429` with `Retry-After`; another token, or the next minute, is not affected (M1).
- [x] Every write tool call is recorded with its target and outcome, read calls are not, and the owner sees their last 20 on `/profile` (M3).
- [x] A plan or EOD sent through an assistant is marked on the Board's member sheet; one sent in the app is not (M3).
