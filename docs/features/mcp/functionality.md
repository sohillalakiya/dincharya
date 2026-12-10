# AI assistant access (MCP): functionality

Screens: [screens.md](screens.md). Shared rules: [auth-permissions.md](../../architecture/auth-permissions.md), [data-model.md](../../architecture/data-model.md).

Status (2026-12-10): personal access tokens are built. The MCP server (`/api/mcp`) and its tools come next; the tool list below is the plan, not yet built.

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
- Planned tools (not yet built): read your day, your work items, a work item and a board day; create work items and notes; add, remove and note plan entries; submit the plan; mark no work; submit the EOD (final, as in the app); raise and resolve blockers. Admin actions (users, projects, schedule, tags, holidays), leave, deleting and cancelling items are left out.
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
| A request with a revoked, expired or unknown token, or none | Refused; the server says nothing about why |
| Owner deactivated, or must change their password | Refused until reactivated, or until the password is changed |
| Admin resets the owner's password | All the owner's tokens are revoked |

## Acceptance criteria

- [x] Creating a token shows it once, with a copy button, the `claude mcp add` command and a JSON config; the list then shows only its name and prefix.
- [x] Only the token's hash is stored; the list shows the owner's active tokens only, newest first.
- [x] A person can hold at most 10 active tokens; revoking one frees a slot.
- [x] Revoke asks first, then the token stops working at once.
- [x] A revoked, expired or unknown token, a deactivated owner, or an owner who must change their password gives no access.
- [x] An admin password reset revokes all of the person's tokens.
- [ ] `/api/mcp` answers MCP requests with a valid token and refuses (401) without one.
- [ ] A member's assistant sees only what that member sees in the app.
