# Decisions and sources

Design approved by the user on 2026-12-02.

## Decided by the user

- MVP first.
- Internal tool for one company now, ready for many companies later (`org_id` on every table).
- The Super Admin creates workspaces and workspace admins. Workspace admins create users and projects, and assign users to projects.
- Next.js and Postgres.
- In-app bell notifications only.
- Work items first (changed on 2026-12-02):
  - Every activity must exist as a work item before it can be planned. The daily plan only picks work items.
  - A work item has a type, a description and an estimate.
  - Types are fixed: Task, Bug, Feature, Improvement, Research, Support.
  - The estimate is in working days, in 0.5 steps.
  - There is no time tracking.
  - Days worked are the days the item appeared in anyone's plan. Going past the estimate flags the item, and the next EOD update on it asks for a reason and a new estimate, recorded in the item.
  - Routine work (meetings, reviews) is not tracked in the plan.
  - Work items are a flat list, with no parent and child items in the MVP.
- Tags on work items (added on 2026-12-02): free-form and shared per workspace. Typing a new name creates the tag. WS admins manage tags in settings.
- The scheduled check runs every 2 hours (changed on 2026-12-02 from every 5 minutes). Scheduled alerts can arrive up to 2 hours after a due time.
- A 30-day member summary on the project board (added on 2026-12-02).
- A separate Project Lead role in each project receives the alerts.
- Cutoff times are set per workspace.
- Unfinished work is suggested the next morning, and the member picks.
- Email and password login.
- Leave and holidays are supported.
- **Pilot hosting: stay on free tiers** (decided on 2026-12-02). The pilot runs on Vercel Hobby with Neon Free. The user accepts that Vercel Hobby is non-commercial only and can be suspended without notice, and that company work data is stored on Neon. The code stays portable, so a move to Vercel Pro or a company server stays possible.
- **Repository and CI: GitHub with GitHub Actions** (decided on 2026-12-02). CI runs lint, typecheck and tests on every push and pull request.
- **Who did what on which date: the project board is enough** (decided on 2026-12-02). Leads and WS admins use the board's Day tab with a date and a member filter. No new view.
- **Ten implementation sprints** (decided on 2026-12-02), each with implementation, tests and a manual test script. See [sprints](../sprints/README.md).
- Scheduled checks use a tick function.
- Project name: Dinacharya.
- Docs split into architecture and features, one folder per feature.

## Agent's calls

- Yesterday's EOD section and day lock.
- Tasks with no EOD count as `not_done`.
- Blockers stay open across days.
- `/today` groups projects by workspace.
- Any project member can change work item status and assignee.
- Leads and workspace admins can record leave for others.
- Limit on who workspace admins can reset or deactivate.
- Better Auth for login.
- Drizzle 0.45 stable, not the v1 release candidate.
- shadcn/ui components.
- Bell polling every 30 seconds.
- Members can read teammates' plans (replaced 2026-12-07: on the board a member sees only their own plans and items; leads and admins see everyone's).
- Edit windows for plan and EOD (for the EOD, replaced 2026-12-08: a submitted EOD is final).
- "No work today" option.
- Alerts go to workspace admins when a project has no lead.
- Default timezone Asia/Kolkata.
- Minimum password length 10.
- Project path `~/code/dev/dinacharya`.

Added while splitting the docs into features (agent's calls):
- Name fields (user, workspace, project, holiday) are 1-100 characters.
- Blocker description is 1-1 000 characters.
- Change password is also reachable from the user menu.
- A "Generate" button for temporary passwords, which are shown to the admin once.
- A password reset revokes the user's open sessions.
- The app header has a workspace and project switcher, the bell and a user menu.
- Archived projects are hidden from `/today` and skipped by checks; their boards and work items stay readable.
- The comment author, leads and admins can delete a comment.
- A work item keeps its assignee when that person leaves the project.
- The bell endpoint returns the latest 20 notifications.

Added with the "work items first" change (agent's calls):
- "+ New work item" on `/today` opens the same create form as a pop-up. The item is still created before it is planned, and it is assigned to its creator. (Changed 2026-12-07: once the plan is submitted, the pop-up only creates the item and asks. See below.)
- Planning an unassigned item assigns it to the planner. The first planning moves the item to `in_progress`.
- Members can plan only items assigned to them or unassigned.
- Over estimate means days worked > the estimate rounded up, because days worked are whole days.
- A new estimate must be greater than days worked. Marking the item complete at the same EOD needs only the reason (from 2026-12-09, choosing Done is what marks it complete).
- Overrun and re-estimate notes cannot be deleted.
- An item with any plan entry cannot be deleted, only cancelled (replaced 2026-12-07: any item can be deleted, planned or not. See below).
- Blockers attach to the work item, not to one day's entry.
- Going over estimate is shown in the EOD digest and on the board, with no instant alert.

Added with tags (agent's calls):
- Any project member can add or remove tags on a work item.
- Tag name: 1-30 characters; letters, digits, spaces, `-` and `_`. A case-insensitive match reuses the existing tag.
- At most 10 tags per work item.
- 8 preset colours; a new tag gets a default colour (changed 2026-12-08: the workspace's least-used preset).
- Unused tags stay until an admin deletes them.
- No notifications for tag changes.
- A tag filter shows items that have any of the selected tags.

Added with the 2-hour check and the member summary (agent's calls):
- The check runs at minute 15 of every odd hour, Asia/Kolkata time, so default due times get alerts at 11:15 and 19:15.
- Each run also catches up the previous working day, so a late EOD-due never loses its digest. No `plan_reminder` is sent for a past day.
- The summary covers a fixed range of the last 30 calendar days.
- A member sees only their own summary row. Leads and admins see every row.
- `work_items.completed_at` is set on `done` and cleared on reopen.

Added with the readiness review on 2026-12-02 (agent's calls):
- **Build order:** phase 1 creates the whole database schema. Users and workspaces are built together in phase 2. The user starts each phase and accepts it.
- **One delete rule:** a work item can be deleted only if no `plan_entries` row points to it (replaced 2026-12-07: any item can be deleted, planned or not. See below).
- **Status `open` means not started.** Reopening or un-cancelling an item sets `in_progress` if it has plan entries, otherwise `open`.
- **"Missing EOD" has one meaning:** a submitted plan with no EOD update after EOD-due. Members with no plan are listed separately.
- **Common columns:** the `org_id` rule covers app tables. Better Auth tables keep their own shape, plus `user.org_id`. `work_item_tags` and `check_runs` have no `updated_at`.
- **Leads are participants:** they post plans and EOD updates and are checked like members.
- **Workspace slug:** used in `/w/[ws]`; lower-case letters, digits and `-`, 2-40 characters, unique per organisation; filled from the name and editable at creation; fixed afterwards so stored links stay valid. Project keys are fixed after creation for the same reason.
- **Membership history:** `joined_at` and `removed_at` on workspace and project memberships. Removal is soft. Adding the person again starts a new period. The board also shows a member on any date they have a plan.
- **EOD storage:** `plan_entries.item_completed` (from 2026-12-09 it is written as status Done). An overrun note has no new estimate when the item was completed. Days worked count only submitted plans. "No work today" is never late.
- **Day lock is calculated when read.** Nothing is written when a day locks. Notifications show the state at send time and are not re-sent. A missing EOD for yesterday can be sent until plan-due (a submitted one is final from 2026-12-08).
- **New actions:** reactivate a user, rename and un-archive a project, un-cancel a work item, demote or remove a WS admin (Super Admin), remove a plain user from a workspace (WS admin), and remove leave.
- **Super Admin navigation:** the switcher lists every workspace for the Super Admin, and `/admin` workspace rows link to their settings.
- **Configuration:** `pnpm db:seed` (idempotent) replaces seeding on first start. Seed-only variables are not stored in Vercel. App variables are set for Production only.
- **Board parameters:** `?date=YYYY-MM-DD&member=<userId>`. A member's open blockers are blockers on items assigned to them. `blockers.raised_on` is the workspace-local date.
- **Smaller rules:** no empty digest or empty `plan_missing`; a re-estimate cannot go below days worked; after creation the estimate changes only through Re-estimate or the overrun prompt; the summary counts today only after EOD-due; logs go to the host's runtime logs only; pnpm is the package manager.
- **Cron for the pilot:** a GitHub Actions scheduled workflow (`45 1-23/2 * * *` UTC) calls the tick URL, with `CRON_SECRET` as an Actions secret. The repository stays private, because GitHub disables schedules in inactive public repositories. Fallback: cron-job.org.
- **Leave removal:** users remove their own future leave. Leads and admins can remove any leave they can record, including past leave, to fix mistakes.
- **Workspace admins** cannot be removed from a workspace by a WS admin. The Super Admin demotes or removes them.

Added after the pilot went live, on 2026-12-05 (asked for by the user; the details are agent's calls):
- **Workspace admins can promote.** A WS admin can make a plain member of their own workspace an admin, from the row menu or with Role: Admin when creating or adding a user. Making an admin a member stays Super Admin only, as removing one does, so workspace admins cannot demote each other. A WS admin therefore cannot undo a promotion; the confirmation says so.
- **Add existing user suggests accounts.** Typing two or more characters lists org accounts not already active in the workspace. A WS admin so sees the names and emails of everyone in the organisation outside their workspace; accepted, since the form already accepts any email in the organisation.
- **Full page loads where client navigation went stale.** Log out and a successful password change load the next page afresh instead of navigating in the browser. Next.js keeps visited pages and redirects in the browser (Cache Components), which kept a stale "submitting" form and, after a forced password change, replayed the old redirect back to `/change-password`. Forms that stay mounted (login, change password) also reset when the page is set aside.
- **Function region pinned in `vercel.json`** to `sin1`, next to the Neon database. The pilot had been running in Vercel's default `iad1`, so every query crossed the world.
- **One progress line for saves and page loads** along the bottom of the app bar, instead of a spinner on every control. Buttons also keep their spinner until the refreshed page shows the change. Searches (`useAction` with `read: true`) do not count as saves.
- **Back button with a fallback.** Back returns to the previous in-app page, or goes up a level when the page was opened directly, so it never leaves the app.
- **A visible Settings link** in the app bar for workspaces you manage, besides the switcher's Settings item.

Added on 2026-12-06:
- **Nothing is late or missing on a non-working day.** Submitting a plan or EOD update on a weekend or holiday never sets `late_plan` or `late_eod`, and the board ignores a saved late flag on such a day.
- **Full-day leave is not late on Today,** as on the board (from 2026-12-05). Half-day leave still counts as a working day.
- **"+ New work item" on Today has Priority and Tags,** like the Work items form. Tags given on create are saved with the item in one step.
- **Summary tab filters:** member and tag filters, shared with the Day tab and kept across tabs.

Added on 2026-12-07 (user's calls):
- **Delete planned work items.** The reporter, project leads, WS admins and the Super Admin can delete any work item, planned or not. Its entries leave every day plan whose EOD update is not submitted. Entries in EOD-submitted plans stay in the database, but the board, the summary and Today skip deleted items. Cancel instead to keep the history visible. Replaces "an item with any plan entry cannot be deleted" and the one delete rule.
- **A member's board shows only their own things.** On both board tabs a plain member sees only their own row, over-estimate items assigned to them and open blockers on their items or raised by them, with no member filter. Leads, WS admins and the Super Admin see everyone. Replaces "members can read teammates' plans".
- **An emptied plan is not submitted.** If today's submitted plan loses its last entry (removed, or its work item deleted), it goes back to "not submitted" and the member submits it again; that is marked late after plan-due. A past day's plan stays submitted.
- **Today items are private until submitted.** An item created from Today is seen only by its creator until it is first in a submitted plan (or gets a blocker, or is assigned to someone else), then stays visible. Items made on the Work items screen are visible at once. Stored as `work_items.shared_at`.
- **Adding after submitting is the member's choice.** Once the plan is submitted, "+ New work item" only creates the item, then asks "Add to plan & submit" or "Not now". Keep and Add in suggestions and search read "Add & submit", because adding to a submitted plan sends it at once.

Also on 2026-12-07 (asked for by the user; the details are agent's calls):
- **Today's search suggests as you type,** 250 ms after the last keystroke (Enter searches at once); the Search button is gone.
- **Edit and Edit tags in the Work items row menu,** besides Delete, so a lead can fix a member's item from the list. Edit (title, description, type, priority) is for the reporter, leads, WS admins and the Super Admin; Edit tags for any project member.
- **Tags in the Edit form.** Tag changes wait for Save and are saved with the other fields in one transaction. The separate Edit tags stays for members who can tag but not edit.

Added on 2026-12-08 (user's calls):
- **A submitted EOD is final and leaves Today.** A day's EOD update is submitted once; a second submit fails with `VALIDATION` "This EOD is already submitted". The project then shows only a "Day closed" line on Today, with a link to the member's row on the board, which is the record for the member and for leads and admins. Yesterday's section appears only while that EOD is missing. "No work today" is not closed this way, so it can still be undone. Replaces "the EOD can be edited until the next working day's plan-due".
- **A member sees only their own work items.** *(Replaced on 2026-12-10: every project member sees every work item; see `FUTURE_TASKS.md` F2.)* On the Work items tab, the item page and everywhere items are read or acted on, a plain member sees items assigned to them, reported by them, or unassigned; someone else's item gives `NOT_FOUND`. Leads, WS admins and the Super Admin see every item, as on the board. The Work items assignee filter is hidden for members (changed later that day: see assignee filter tokens below). A member also stops seeing a blocker they raised on an item now assigned to someone else.
- **More than one Super Admin.** A Super Admin can add another on `/admin` (an existing account by email, or a new one with a temporary password) and remove one, but never themselves and never the last active one. A Super Admin can also reset another's password there. The seed still creates only the first. Replaces the "2 or more Super Admins" item under "Considered, not taken".
- **Tags are required on create.** A work item created on the Work items page or from Today needs at least one tag; edits may still remove them. A tag typed but not entered is kept when the box loses focus, since clicking Create straight after typing used to drop it.
- **Suggestions show tags,** like the search results.
- **Today's project name opens the board,** not the Work items list.
- **Drop asks first.** Dropping a suggestion opens a confirmation; it still only hides the row until reload, with nothing saved.
- **Work items: created-date filter and pages.** From / To on the created day, in the workspace's timezone; 25 items a page, the tally counting all matches (changed later that day: see paged lists below).
- **Create without planning.** Today's **+ New work item** offers **Create only** next to **Create & add to plan**. A created-only item is assigned to the member and private to them until it is in a submitted plan. Today lists the member's own open items not in the plan under **Your open items**, with one-click Add.
- **Past days on Today.** The calendar leaf opens earlier days at `/today?date=…`, read-only, showing only the member's own plans, entries and EOD states.
- **Paged lists.** The Work items list and Settings > Users show 10 rows a page by default, with a 10 / 25 / 50 "Rows per page" picker (`?size=`), through one shared Pager. Replaces 25 items a page.
- **Assignee filter tokens.** The Work items assignee filter also offers "Me and unassigned" (`mine`) and "Unassigned" (`none`); a plain member gets those and All, but no one else's name. Today links each project to its Work items list filtered to `mine`.
- **Anyone can change their own name** on `/profile`. The email stays read-only.
- **EOD rows are an accordion:** one row open at a time, the first by default; a failed submit opens the first row with an error.
- **A small live clock** beside Today's date, in the workspace's timezone.
- **New tags rotate colours.** A tag created by name takes the workspace's least-used preset colour, instead of always the first.

Added on 2026-12-09 (user's call):
- **The EOD status alone decides completion.** Done at EOD closes the work item (`done`, `completed_at`, and `item_completed` on the entry); Partial and Not done leave it open and still need a note. The "Work item complete" toggle is gone. A row starts at Done only if the entry was ticked "Goal done" during the day; otherwise the form asks "Pick a status". An over-estimate item marked Done needs only the reason; a new estimate sent with it is ignored.

Added on 2026-12-09 and 2026-12-10 (user's call):
- **AI assistant access through MCP.** Dinacharya becomes an MCP server so a member can plan, post EODs and raise blockers from an AI assistant. It signs in with a **personal access token** made on `/profile` (OAuth can come later on the same tools; it came on 2026-12-11, below). The first version covers reads and the daily cycle, not admin actions. Tokens are stored as SHA-256 hashes, shown once, capped at 10 active per person, and revoked by an admin password reset (agent's calls). See [mcp](../features/mcp/functionality.md).
- **Migrations run on the production build** (2026-12-10). `pnpm build` applies pending migrations on Vercel production builds only, using `DATABASE_URL` switched to Neon's direct host, so merging a schema change no longer needs a manual `pnpm db:migrate` first. Not at app start: Vercel never runs `pnpm start`, and a migration on every cold start would race and slow requests.
- **Server rules before MCP.** Rules that only Today's screen enforced now hold on the server too, since an assistant calls the server directly: a locked day can't be changed, an EOD needs a submitted plan, and a cancelled item must be un-cancelled before it is started or marked done (`ISSUES.md` B2, B9, B10).

Added on 2026-12-11 (user's calls, `ISSUES.md` M1 to M5):
- **Rate limit for assistants.** 60 requests a clock minute per personal token, or per OAuth app and person, counted in Postgres so every serverless instance shares it; past that `429` with `Retry-After`.
- **What an assistant did is visible.** Each person sees their own assistant's changes on `/profile` (Recent activity, kept 90 days), and leads see "Plan via assistant" / "EOD via assistant" on the Board. Reads are not recorded, and no other input is kept.
- **Confirm a final EOD where the app can.** `submit_eod` shows the person the rows and a confirm box when the app supports forms (the 2026-07-28 protocol); other apps rely on the assistant asking first, as before.
- **Leave through an assistant follows the app's rules:** your own, or a lead or WS admin for people in their projects. Reordering the plan, status, assignee, edits and re-estimates were added too.
- **OAuth for apps that can't take a token,** such as claude.ai custom connectors, through Better Auth's `@better-auth/oauth-provider` (pinned with `better-auth`): open dynamic registration, public clients with PKCE, a consent page, and opaque, hashed `dca_` / `dcr_` tokens rather than JWTs, so a token can be revoked at once. A review the same day tightened it: the consent page names the host the code goes to, a token works only with the person's live consent and the `mcp` scope, Disconnect also kills unexchanged codes, and the plugin's unused client and consent endpoints are off.

## Considered, not taken (2026-12-02 review)

The user did not take these. The reasons are kept for a later look.
- **Email alerts** for the plan reminder, EOD digest and blockers, plus password reset by email. Without them, reminders reach only people who already open the app, and leads see digests only when they log in.
- **Tick heartbeat:** a warning on `/admin` when scheduled checks stop. Without it, a stopped cron service fails silently. A failed GitHub Actions run shows as failed in GitHub, which covers part of this.
- **"Daily updates expected" flag per project membership.** Without it, members in several projects must post for each one every day, or leads get "missing" alerts.
- **Super Admin recovery and backups:** a reset through server settings, and a backup and restore decision before real use. (2 or more Super Admins was taken on 2026-12-08.)
- **Phone-friendly layout** as a stated requirement.
- **Change history:** an activity log on work items and an "edited after digest" marker on EOD updates. (EOD updates can no longer be edited from 2026-12-08.)
- **Employee timeline:** one page per member listing what they did across dates and projects. The board's member filter covers one project at a time.
- **Workspace day view:** one page per workspace and date covering every project. Leads and admins open each project's board instead.

## Superseded

Replaced by "work items first" on 2026-12-02:
- Free-text daily tasks with an optional link to an issue.
- The separate Issues module, with types bug, task and question. It is now Work items.
- Per-task daily priority and time estimate in minutes. Priority and estimate now live on the work item.
- Carry-over by copying tasks (`carried_from_task_id`, `carry_count`) and the "carried 3+ days" digest line. These are replaced by open work items, days worked and over-estimate items.

Replaced by the readiness review on 2026-12-02:
- "Build on Vercel Hobby, and decide production hosting before real use." Replaced by the pilot-on-free-tiers decision.
- Seeding the organisation and Super Admin on the app's first start. Replaced by `pnpm db:seed`.
- An external free cron service as the default trigger. Replaced by a GitHub Actions scheduled workflow, with cron-job.org as the fallback.
- Separate build phases for "auth and admin" and "workspaces and projects". Merged into one phase.
- The 8 build phases. Replaced by the 10 sprints on 2026-12-02.

Replaced on 2026-12-07:
- Members can read teammates' plans on the board. Replaced by the member-only board.
- A work item with any plan entry cannot be deleted, only cancelled. Replaced by deleting planned work items.
- "+ New work item" always adds the new item to today's plan. Once the plan is submitted, it now only creates the item and asks.

Replaced on 2026-12-08:
- The EOD can be edited until the next working day's plan-due. Replaced by the final EOD.
- One Super Admin per organisation. Replaced by adding and removing Super Admins on `/admin`.
- 25 work items a page. Replaced by paged lists, 10 a page by default.

Replaced on 2026-12-09:
- The "Work item complete" toggle on each EOD row. Replaced by Done closing the work item.

## Rejected options

- **Full build in one go:** higher risk of building parts nobody uses. MVP first instead.
- **Existing tools** (Geekbot, Standuply or Status Hero for standups, plus Jira or Linear for issues): no custom workspace -> project structure.
- **pg-boss worker and BullMQ with Redis:** both need a long-running process, which rules out Vercel.

## Sources (checked 2026-12-02)

- Drizzle v1 is still a release candidate: https://orm.drizzle.team/docs/upgrade-v1
- Better Auth releases (stable 1.6.x): https://better-auth.com/changelogs
- pg-boss (rejected) needs Node >= 22.12: https://github.com/timgit/pg-boss/releases
- Vercel Hobby cron limits (once per day, ±59 minutes): https://vercel.com/docs/cron-jobs/usage-and-pricing
- Vercel Hobby is non-commercial only: https://vercel.com/docs/limits/fair-use-guidelines and https://vercel.com/terms
- Neon Free limits (1 GB storage, 100 CU-hours per project per month): https://neon.com/docs/introduction/plans
- GitHub Actions `schedule` event (delays under load, 60-day disable in public repositories): https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows
