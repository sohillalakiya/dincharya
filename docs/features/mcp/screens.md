# AI assistant access (MCP): screens

Rules: [functionality.md](functionality.md).

## `/profile`: AI assistant access section (2026-12-10)

- Below **Your details**. Titled "AI assistant access", with the line "Tokens let an AI assistant such as Claude read and post your plans and EODs as you. Only you can see them."
- **New token** (at the section's rule) opens a dialog:
  - **Name** (placeholder "Claude Code on my laptop") and **Expires** (30 days, 90 days, 1 year, Never expires; 90 days preselected), then **Create token**, with a spinner while it saves and a "Token created" toast.
  - The dialog then shows "Your new token" and says it is shown only once. Three blocks, each with a copy button ("Token copied" and so on):
    - **Token**: the `dct_…` token.
    - **Claude Code**: `claude mcp add --transport http dinacharya <this site>/api/mcp --header "Authorization: Bearer <token>"`.
    - **Other MCP clients (JSON config)**: an `mcpServers` block with the URL and the `Authorization` header.
  - **Done** closes it. Closing it any way forgets the token.
- **The list:** one line per active token, newest first: its name in bold, then its prefix (`dct_Ab3x…`), "Created …", "last used …" or "never used", and "expires …" or "never expires". Dates are in the person's first workspace's timezone.
- **Revoke** at the right of each line asks "Revoke "<name>"?" ("Any AI assistant using this token loses access straight away. This cannot be undone."), then shows a "Token revoked" toast and drops the line.
- With no tokens: "No tokens. Make a token to connect an AI assistant to Dinacharya."
- **Recent activity** (2026-12-11, `ISSUES.md` M3), under the list: the person's last 20 changes made through an assistant, newest first. Each line has the time (in the first workspace's timezone), the tool in mono (`add_plan_entry`), what it acted on in bold (`WEB-12`), a red "failed · VALIDATION" when it was refused, and the token's name at the right. Read calls are not listed. Hidden when there are none; it stays after a token is revoked.

## Connected apps (`/profile`, 2026-12-11, `ISSUES.md` M2)

- A ruled section under AI assistant access: "Connected apps", "Apps you allowed by signing in from them, such as a Claude connector. They act as you, with your rights."
- One line per app the person allowed: its name in bold, "Connected 11 Dec 2026 · last active 11 Dec 2026" (or "not used yet") muted below, and **Disconnect** at the right. Disconnect asks first ("Disconnect "Claude"?", "It loses access straight away. To use it again, connect it again from the app."), then toasts "App disconnected".
- Empty: "No connected apps", with how to add the custom connector and the MCP URL in mono.

## Consent (`/oauth/consent`, 2026-12-11)

- In the sign-in layout (the calendar leaf beside the form). Heading "Connect Claude?", then "Claude wants to work in Dinacharya as you, Asha (asha@…).", then "Allowing sends you back to **claude.ai**. The name is the one the app gave itself: allow it only if you started connecting from that site." The host is the one this request returns to.
- Three bullets: it can read your plans, EODs, work items and boards you can see; make the changes you ask for; and do only what you can, with Disconnect on your Profile.
- **Allow Claude** (primary) and **Deny** (outline); the chosen button shows a spinner until the app's page loads. A failure shows a form error: "Something went wrong. Start connecting again from the app."
- An unknown or missing app, or no return address: "This link has expired or is broken. Start connecting again from the app."
- `/login` reached from an app's sign-in link that is over 10 minutes old (or altered): the form error says "This sign-in link has expired. Start connecting again from the app." rather than "Email or password is wrong".
