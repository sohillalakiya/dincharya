# AI assistant access (MCP): functionality

Screens: [screens.md](screens.md). Shared rules: [auth-permissions.md](../../architecture/auth-permissions.md), [data-model.md](../../architecture/data-model.md).

Status (2026-12-10): personal access tokens, the MCP server at `/api/mcp` and its read tools are built. The write tools (planning, EOD, blockers) come next.

## Purpose (user's call, 2026-12-09)

A member can run the daily cycle from an AI assistant (Claude Code, Claude Desktop, Cursor or any other MCP client): see their day, plan, post the EOD and raise blockers. Dinacharya is the MCP **server**; it does not call other MCP servers. The assistant signs in with a **personal access token** the member makes on `/profile`, and acts as that member with exactly their rights. There is no OAuth sign-in yet.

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

## What a token can do

- Exactly what its owner can do in the app, through the same server code and permission checks (`can()`, `visibleWorkItem`, `canSeeWholeBoard`). A plain member's assistant sees only that member's own board row and work items. A token never adds rights.
- Admin actions (users, projects, schedule, tags, holidays), leave, deleting and cancelling items are left out of MCP.

## The MCP server (`/api/mcp`)

- Streamable HTTP at `<site>/api/mcp`, with `Authorization: Bearer dct_…`. It serves the 2026-07-28 MCP revision and, for older clients, the 2025 stateless handshake (`initialize`). It is stateless: every request builds a fresh server for the token's owner, so it runs on serverless functions and keeps nothing between requests.
- A missing, unknown, revoked or expired token, a deactivated owner or one due a password change gets `401` with `WWW-Authenticate: Bearer` and no detail.
- On connecting, the assistant is told the vocabulary (workspace, project, work item, plan, EOD, blocker, day lock) and to start with `whoami`, then `get_today`.
- **References:** a project is its key (`WEB`), or `workspace-slug/WEB` when the person has that key in more than one workspace; the error then lists the choices. A work item is `WEB-12` or `web-team/WEB-12`. Keys and slugs are case-insensitive. Dates are `yyyy-MM-dd` in the workspace's calendar, and times are shown in the workspace's timezone.
- **Errors:** a refused call comes back as a tool error with the app's code and message (for example `NOT_FOUND: Not found`, or `VALIDATION: …` with field errors), so the assistant can explain or retry. Anything unexpected is logged and returned as `INTERNAL` with a reference id.
- **Logs:** each call writes one `mcp tool call` log line with the tool, user, token id, duration and outcome. Inputs are not logged, since they may hold notes.

### Read tools (built)

All are marked read-only.

| Tool | Input | What it returns | Backed by |
|---|---|---|---|
| `whoami` | none | name, email, Super Admin flag, workspaces (role, timezone, today's date, due times) and projects (key, role) | `listSwitcher` |
| `get_today` | `date?` (a past day, read-only) | per workspace and project: the plan's state (`not_started`, `draft`, `plan_submitted`, `plan_submitted_late`, `no_work`, `eod_submitted`), `dayPlanId`, entries (`entryId`, `WEB-12`, status, notes, estimate, days worked, over estimate, blocked, tags), suggestions, open items not yet planned, a pending EOD for the previous working day | `getTodayView` |
| `list_work_items` | `project`, `status[]?` (default open and in progress), `assignee?` (`me`, `unassigned`, `me_and_unassigned`), `type[]?`, `priority[]?`, `overEstimateOnly?`, `limit?` (default 50, at most 200) | the items with total and shown counts | `listWorkItems` |
| `search_plannable_items` | `project`, `query` | up to 20 items the person can plan today (theirs or unassigned, open or in progress, not already planned), matched by `WEB-12`, number, title word or tag | `searchPlannableItems` |
| `get_work_item` | `item` (`WEB-12`) | the item in full: description, status, estimates, tags, blockers, the last 30 daily-log rows and notes (with totals) | `getWorkItemDetail` |
| `get_board_day` | `project`, `date?` (default today), `member?` (name contains) | the board's Day tab: counts, each member's plan and EOD state and entries, items over estimate, open blockers; a member gets only their own row | `getBoardDay` |

### Write tools (next)

Create work items and notes; add, remove and note plan entries; submit the plan; mark no work; submit the EOD (final, as in the app); raise and resolve blockers.

## Connecting an assistant

Make a token on `/profile`; the dialog shows the setup. For Claude Code:

```sh
claude mcp add --transport http dinacharya https://my-dincharya.vercel.app/api/mcp --header "Authorization: Bearer dct_…"
```

Other clients take a JSON config with `"type": "http"`, the URL and the `Authorization` header.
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
| A project key in two of the person's workspaces | `VALIDATION`, listing `slug/KEY` for each |
| A project or item the person can't see | `NOT_FOUND`, as in the app |
| A malformed item reference | `VALIDATION`, "… is not a work item reference like WEB-12" |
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
- [ ] Write tools follow the same rules as the app (next).
