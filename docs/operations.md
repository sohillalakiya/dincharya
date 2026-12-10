# Operations (pilot)

How to run Dinacharya on the pilot: Vercel Hobby, Neon Free and the GitHub Actions tick. Set-up steps are in [configuration.md](architecture/configuration.md#pilot-deploy).

The pilot:
- **App:** https://my-dincharya.vercel.app, on Vercel Hobby with functions in `sin1` (Singapore), next to the database. `vercel.json` pins the region: without it Vercel runs functions in its default, Washington (`iad1`), and every query crosses the world (it did until 2026-12-05). The `x-vercel-id` response header shows the region serving a request, for example `bom1::sin1::…`. `main` deploys to production.
- **Database:** Neon Free, Singapore, Postgres 17.
- **Tick:** the **tick** workflow in GitHub Actions, at minute 45 UTC of every odd hour. Its secrets are `CRON_SECRET` and `TICK_URL`.

Run every local command below from the repository root. Every script reads `.env.local`, but a variable set in the shell takes precedence over it. Keep `.env.local`'s `DATABASE_URL` on the local database, and set it to the Neon string in the shell only for the command that needs the pilot. If `.env.local` points at Neon, every local command (`pnpm dev`, `pnpm tick`, `pnpm db:migrate`, `pnpm user:reset-password`) works on the pilot. Tests are not affected: they use `TEST_DATABASE_URL`, and `pnpm db:seed:demo` refuses any non-local database.

## Rotate `CRON_SECRET`

Vercel and GitHub must hold the same value. Change both together, between two scheduled runs.

Never copy `CRON_SECRET` from `.env.local` into GitHub. That file's value is for the local app only and differs from production's, so the tick gets a 401. The tick runs at minute 45 UTC of every odd hour, so the safest time is about minute 0 of an even hour.

1. Make a new value: `openssl rand -base64 32`.
2. In Vercel, go to **Project > Settings > Environment Variables** and edit `CRON_SECRET` for **Production**.
3. Redeploy production, because Vercel applies a variable change only to new deployments. Use **Deployments > latest production > Redeploy**.
4. In GitHub, go to **Settings > Secrets and variables > Actions** and update `CRON_SECRET`.
5. Run **tick** by hand: **Actions > tick > Run workflow**. Expected: a green run whose log shows the JSON summary.

A run between steps 3 and 4 fails with a 401 and shows red. That is expected. The next run catches up on anything the failed run missed ([scheduler.md](architecture/scheduler.md#idempotency)).

## Re-enable a disabled tick workflow

GitHub stops a scheduled workflow when:
- someone disables it in the Actions tab;
- the repository is public and has had no activity for 60 days (the pilot repository stays private for this reason);
- the account that last changed the workflow's schedule is suspended or removed.

To re-enable it:
1. Go to **Actions > tick**. If a banner says the workflow is disabled, click **Enable workflow**, or run `gh workflow enable tick.yml`.
2. If the account that last changed the schedule is gone, someone with write access commits any change to `.github/workflows/tick.yml`, for example a comment.
3. Run **tick** by hand and check for a green run. Missed checks catch up on that run.

## Run a migration before a deploy

A schema change must reach Neon before the code that needs it goes live.

1. Merge nothing yet. Generate the migration locally (`pnpm db:generate`) and commit it with the change.
2. From a local shell, apply it to Neon:
   ```sh
   DATABASE_URL='<Neon direct connection string>' pnpm db:migrate
   ```
   Use Neon's **direct** connection string. The pooled one has `-pooler` in its host name, and migrations can fail through the pooler.
3. Merge to `main`. Vercel deploys it.

Migrations so far: `0000` (the schema), `0001_work_item_shared_at`, `0002_api_tokens` (2026-12-10, adds the `api_tokens` table for AI assistant tokens; it only adds, so it is safe to run before the merge).

Migrations add before they remove, so the running version keeps working between steps 2 and 3. To drop a column, first deploy code that no longer uses it, then migrate in a later change.

## Read Vercel runtime logs

The app writes structured log lines to standard output. Vercel keeps them as runtime logs.
- Dashboard: open the project, then **Logs**. Filter by the route (for example `/api/cron/tick`) or by level.
- CLI: `vercel logs <deployment URL>` follows a deployment's logs live.
- A failed tick also shows as a red run in **Actions > tick**. Its log has curl's error, for example `The requested URL returned error: 500`.

Vercel Hobby keeps runtime logs for a short time only. Check the current retention on Vercel's pricing page, and copy what you need while it is there.

## Reset a password

| Whose password | How |
|---|---|
| A member | A workspace admin of every workspace they belong to, or a Super Admin: **Settings > Users > Reset password** |
| A workspace admin | A Super Admin: **Admin > Workspace admins > Reset password** |
| A Super Admin | Another Super Admin: **Admin > Super Admins > Reset password** (from 2026-12-08) |
| A Super Admin, when no other Super Admin can log in | The operator script below |

```sh
DATABASE_URL='<Neon connection string>' USER_EMAIL='<their email>' NEW_PASSWORD='<temporary password>' \
  pnpm user:reset-password
```

- Expected output: `{"userId":"..."}`. The user's sessions are revoked, and they must change the password at the next login.
- The password must be at least 10 characters. Send it to the user over a private channel.
- An unknown email prints `No user with that email` and changes nothing.
- The script has no permission check, so anyone who holds the Neon connection string can run it. Keep that string out of chat and tickets.

## AI assistant tokens

People make and revoke their own tokens on `/profile` ([mcp](features/mcp/functionality.md)). Nobody else can see them in the app. If a token leaks (for example, pasted into a chat or committed to a repository):
- The owner revokes it on `/profile`. It stops working at once.
- If the owner can't, an admin resets their password: a reset revokes all their tokens. Deactivating them blocks the tokens too.
- Tokens start with `dct_`, so a secret scanner or a search for `dct_` finds leaked ones.

## If Vercel suspends the Hobby project

Vercel's Hobby plan is for personal, non-commercial use. Vercel can pause or suspend a Hobby project. The data stays safe in Neon either way, so the app only needs a new host. The code has no Vercel-specific parts.

**Option A: Vercel Pro.** Upgrade the team to Pro and redeploy. Nothing else changes.

**Option B: a company server** (the Node.js version in `.nvmrc`, behind HTTPS):
1. Clone the repository, then run `pnpm install --frozen-lockfile` and `pnpm build`.
2. Set `DATABASE_URL` (Neon, or a new Postgres restored from a Neon backup), `BETTER_AUTH_SECRET` (keep the old value so nobody is logged out), `BETTER_AUTH_URL` (the new public URL, exactly) and `CRON_SECRET`.
3. Run `pnpm start` under a process manager (systemd, pm2 or Docker), behind a reverse proxy that serves HTTPS.
4. Update the tick, choosing one of these:
   - Keep GitHub Actions: change the `TICK_URL` secret to `https://<new host>/api/cron/tick`.
   - Run `pnpm tick:loop` on the server as a second long-running process, and disable the **tick** workflow.
5. Run the smoke test: `BASE_URL=https://<new host> pnpm test:smoke`.

## Checks after any change

```sh
BASE_URL=https://my-dincharya.vercel.app pnpm test:smoke                         # read-only, safe on the pilot
curl -i -X POST https://my-dincharya.vercel.app/api/cron/tick                      # expect 401
curl -X POST -H "Authorization: Bearer $CRON_SECRET" https://my-dincharya.vercel.app/api/cron/tick   # expect a JSON summary
```

In the last command, `$CRON_SECRET` must hold production's value, not the one in `.env.local`. It runs the real scheduled checks, the same as a tick. It is safe to repeat, because the checks are idempotent.
