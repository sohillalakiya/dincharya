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
