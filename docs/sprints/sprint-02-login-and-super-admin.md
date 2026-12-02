# Sprint 2: Login and Super Admin

**Goal:** the Super Admin can be seeded, log in, change the temporary password, create workspaces with slugs, edit their schedule, and manage workspace admins. Every page and action goes through one permission check.
**Depends on:** sprint 1.
**Design:** [users-and-auth](../features/users-and-auth/functionality.md), [workspaces-and-projects](../features/workspaces-and-projects/functionality.md), [auth-permissions.md](../architecture/auth-permissions.md).

## Coverage

| Criterion | Feature doc |
|---|---|
| `pnpm db:seed` twice leaves one organisation and one Super Admin, flagged to change the password | users-and-auth #1 |
| A user created by an admin must change the temporary password first | users-and-auth #2 |
| A deactivated user cannot log in, and their sessions stop working | users-and-auth #5 |
| A reactivated user logs in with their old password and keeps memberships | users-and-auth #6 |
| `Web Team` gets slug `web-team`, pages load at `/w/web-team/...`, the slug never changes | workspaces-and-projects #2 |
| The Super Admin demotes a WS admin, who loses settings access but keeps project memberships | workspaces-and-projects #5 |

## Review focus

- A page opened while `must_change_password` is set, including a direct URL or a server action call, must redirect to `/change-password`.
- A workspace name that produces an empty or one-letter slug (`!!`, `A`) must give `VALIDATION`, with the slug field editable.
- A wrong email and a wrong password must show the same message.
- An email typed in a different case (`Wendy@Demo.test`) must find the existing account.
- The Super Admin must not be able to demote or deactivate themselves (agent's call: `VALIDATION`, "You cannot change your own access").

## Tasks

### Task 2.1: Seed command

**Files:** `src/server/seed.ts`, `scripts/seed.ts`, `tests/integration/seed.test.ts`
**Produces:** `seed(db, input: { orgName?: string; superAdminEmail?: string; superAdminPassword?: string }): Promise<{ orgCreated: boolean; superAdminCreated: boolean }>`

- Rules from [configuration.md](../architecture/configuration.md#pnpm-dbseed-rules). `scripts/seed.ts` reads `ORG_NAME`, `SUPERADMIN_EMAIL` and `SUPERADMIN_PASSWORD` and prints the result.
- **Tests:**
  - first run returns `{ orgCreated: true, superAdminCreated: true }`; the user has `isSuperAdmin` and `mustChangePassword` true
  - second run returns `{ orgCreated: false, superAdminCreated: false }`; there is 1 organisation and 1 Super Admin
  - with no Super Admin and no `superAdminEmail`, it throws "SUPERADMIN_EMAIL is required"
- **Commit:** `feat: add idempotent seed for organisation and Super Admin`

### Task 2.2: Actor, session and actions

**Files:** `src/server/session.ts`, `src/server/action.ts`, `src/proxy.ts`, `tests/helpers/actors.ts`, `tests/unit/action.test.ts`, `tests/integration/session.test.ts`
**Produces:**
- `type Actor = { userId: string; orgId: string; isSuperAdmin: boolean; mustChangePassword: boolean; workspaceRoles: Record<string, 'admin' | 'member'>; projectRoles: Record<string, 'lead' | 'member'> }` (active memberships only, `removed_at` null)
- `loadActor(db, userId): Promise<Actor | null>` (null when the user is banned)
- `requireActor(): Promise<Actor>`: no session redirects to `/login`; `mustChangePassword` redirects to `/change-password`
- `defineAction<I, O>(schema: ZodType<I>, handler: (actor: Actor, input: I) => Promise<ActionResult<O>>, opts?: { allowMustChangePassword?: boolean })`: parses input (`fromZodError` on failure), loads the actor, maps `AppError` to `fail(code)`, logs anything else with a request id and returns `fail('INTERNAL', 'Something went wrong')`
- `actorFor(db, userId)` test helper

- `src/proxy.ts` only redirects to `/login` when there is no session cookie. The real checks are in `requireActor` and `defineAction`.
- **Tests:**
  - unit: `defineAction` returns `VALIDATION` with `fieldErrors` for bad input, `NOT_FOUND` when the handler throws `AppError('NOT_FOUND')`, and `INTERNAL` (no stack trace in the message) for a plain `Error`
  - integration: `loadActor` leaves out memberships with `removed_at` set, and returns null for a banned user
- **Commit:** `feat: add actor loading, requireActor and defineAction`

### Task 2.3: Permission module

**Files:** `src/server/authz.ts`, `tests/unit/authz.test.ts`
**Produces:** `type Action`, `type Resource`, `can(actor: Actor, action: Action, resource: Resource): boolean`, `assertCan(actor, action, resource): void` (throws `AppError('NOT_FOUND')`)

- Actions this sprint: `workspace.create`, `workspace.view`, `workspace.manage`, `wsAdmin.manage`, `user.manage` (reset, deactivate, reactivate).
- `user.manage` resource carries the target's `isSuperAdmin` and `workspaceRoles`. Rule: Super Admin yes; WS admin only when the target is not a Super Admin, is admin nowhere, and every one of the target's workspaces is one the actor administers.
- `tests/unit/authz.test.ts` is one table of `[actor, action, resource, expected]` rows, copied from the matrix in [auth-permissions.md](../architecture/auth-permissions.md#permission-matrix). Every later sprint adds rows to this table.
- **Tests (rows):** Super Admin can `workspace.create`, WS admin cannot; WS admin of A can `workspace.manage` A, not B; WS admin of A can `user.manage` a plain member of A only, cannot for a member of A and B, cannot for another admin, cannot for the Super Admin.
- **Commit:** `feat: add can() permission module with matrix tests`

### Task 2.4: Login and change password

**Files:** `src/app/(auth)/login/page.tsx`, `src/app/(auth)/change-password/page.tsx`, `src/server/actions/auth.ts`, `tests/integration/change-password.test.ts`, `tests/e2e/auth.spec.ts`
**Produces:** `changePassword` action (`allowMustChangePassword: true`): `{ currentPassword, newPassword, confirm }`; new must differ from current and be 10+ characters; clears `mustChangePassword`; redirects to `/today`.

- Login errors show "Email or password is wrong". Too many attempts show "Too many attempts. Try again later."
- **Tests:**
  - integration: a new password equal to the current one fails with `VALIDATION`; success clears `mustChangePassword`
  - e2e: the seeded Super Admin logs in, lands on `/change-password`; opening `/today` by URL goes back to `/change-password`; after changing, lands on `/today`; a wrong password shows the generic message
- **Commit:** `feat: add login and forced password change`

### Task 2.5: App shell

**Files:** `src/app/(app)/layout.tsx`, `src/app/(app)/today/page.tsx`, `src/app/page.tsx`, `src/components/app-header.tsx`, `src/server/queries/switcher.ts`, `tests/integration/switcher.test.ts`
**Produces:** `listSwitcher(db, actor): Promise<Array<{ workspace: { id, name, slug }; projects: Array<{ id, name, key }> }>>`

- `/` redirects to `/today`. The layout calls `requireActor()`. The header has the switcher, a user menu (change password, my leave, log out) and a slot for the bell (sprint 9).
- `/today` shows the empty state "You have not been added to any project yet." Sprint 5 replaces it.
- **Tests:** the Super Admin sees every workspace; a user sees only workspaces with an active membership; archived projects are listed with an "archived" mark.
- **Commit:** `feat: add app shell with header and switcher`

### Task 2.6: Workspaces

**Files:** `src/lib/slug.ts`, `src/lib/validation/workspaces.ts`, `src/server/services/workspaces.ts`, `src/server/queries/workspaces.ts`, `src/server/actions/workspaces.ts`, `src/app/(app)/admin/page.tsx`, `src/app/(app)/w/[ws]/layout.tsx`, `src/app/(app)/w/[ws]/settings/layout.tsx`, `src/app/(app)/w/[ws]/settings/schedule/page.tsx`, `tests/unit/slug.test.ts`, `tests/integration/workspaces.test.ts`
**Produces:** `slugify(name: string): string`, `isValidSlug(s: string): boolean`, `createWorkspace(db, actor, input)`, `updateWorkspace(db, actor, input)` (name and schedule; no slug field), `getWorkspaceBySlug(db, actor, slug)` (throws `NOT_FOUND` when not visible)

- Defaults: timezone Asia/Kolkata, Mon-Fri, plan 10:30, EOD 19:00. Plan-due must be before EOD-due.
- `/w/[ws]/settings` is a tab layout guarded by `workspace.manage`. This sprint adds the **Schedule** tab (name, timezone from `Intl.supportedValuesOf('timeZone')`, working days, due times, slug read-only). Sprint 3 adds Users and Projects, sprint 4 Tags, sprint 8 Holidays.
- **Tests:**
  - unit: `slugify('Web Team')` is `web-team`; `slugify('  Ops & Infra!! ')` is `ops-infra`; a 60-character name gives 40 characters with no trailing `-`; `isValidSlug('a')` and `isValidSlug('Web')` are false
  - integration: a second workspace with slug `web-team` fails with `CONFLICT`; `updateWorkspace` with a `slug` key leaves the slug unchanged; plan-due 19:00 with EOD-due 10:30 fails with `VALIDATION`; a WS admin calling `createWorkspace` gets `NOT_FOUND`; `getWorkspaceBySlug` for a workspace the user is not in throws `NOT_FOUND`
- **Commit:** `feat: add workspaces with immutable slugs`

### Task 2.7: Memberships and workspace admins

**Files:** `src/server/services/memberships.ts`, `src/server/services/users.ts`, `src/server/actions/users.ts`, `src/app/(app)/admin/workspace-admins.tsx`, `tests/integration/ws-admins.test.ts`, `tests/integration/user-access.test.ts`
**Produces:**
- `addWorkspaceMember(tx, { workspaceId, userId, role }): Promise<void>` (insert, or restore a removed row: `removed_at` null, new `joined_at`)
- `removeWorkspaceMember(tx, { workspaceId, userId }): Promise<void>` (sets `removed_at` on the workspace membership and on every project membership in that workspace)
- `createWsAdmin(db, actor, { workspaceId, name, email, tempPassword })` (an existing email gets the admin role instead)
- `setWorkspaceRole(db, actor, { workspaceId, userId, role })` (demote)
- `resetPassword`, `deactivateUser`, `reactivateUser` (db, actor, { userId, ... }); they use the Better Auth admin API (verify the 1.6 server calls for `createUser`, `setUserPassword`, `banUser`, `unbanUser`, `revokeUserSessions`)

- Emails are stored lower-case.
- **Tests:**
  - `createWsAdmin` makes a user with `mustChangePassword` true and role admin; repeating it with `Wendy@Demo.test` links the same user (1 user with that email)
  - demoting sets role member; the user keeps project memberships; `can(actor, 'workspace.manage', ws)` is now false
  - `deactivateUser`: sign-in fails and an existing session no longer loads an actor
  - `reactivateUser`: sign-in with the old password works; workspace and project memberships are unchanged
  - `resetPassword`: `mustChangePassword` true and old sessions revoked
  - removing then adding a member again keeps one row, with `removed_at` null and a newer `joined_at`
- **Commit:** `feat: manage workspace admins, reset, deactivate and reactivate`

### Task 2.8: Demo seed, first version

**Files:** `scripts/seed-demo.ts`, `tests/integration/seed-demo.test.ts`
- Creates the organisation "Demo Co", the people in [README.md](README.md#demo-data), and the workspaces Web Team (`web-team`) and Ops (`ops`), with Wendy as admin of Web Team.
- **Tests:** running it twice on an empty database does not fail and does not duplicate users.
- **Commit:** `chore: add demo seed with Super Admin and workspaces`

## Test plan

| Level | Files | Command |
|---|---|---|
| Unit | `authz`, `action`, `slug` tests | `pnpm test:unit` |
| Integration | `seed`, `session`, `change-password`, `switcher`, `workspaces`, `ws-admins`, `user-access`, `seed-demo` tests | `pnpm test:integration` |
| E2E | `auth.spec.ts` | `pnpm test:e2e` |

## Manual test script

Setup: `pnpm db:migrate`, then `ORG_NAME="Test Co" SUPERADMIN_EMAIL=you@example.test SUPERADMIN_PASSWORD=Temp-pass-123 pnpm db:seed`, then `pnpm dev`.

1. Run the seed command again. Expected: it prints that nothing was created.
2. Open http://localhost:3000. Expected: redirect to `/login`.
3. Log in with a wrong password. Expected: "Email or password is wrong".
4. Log in with `Temp-pass-123`. Expected: `/change-password`.
5. Open http://localhost:3000/today directly. Expected: back to `/change-password`.
6. Change the password to a new 10+ character password. Expected: `/today` with the empty state.
7. Open `/admin` and create a workspace named "Web Team". Expected: the slug field shows `web-team`. Save. Expected: the row shows slug `web-team` and links to `/w/web-team/settings`.
8. Try to create a second workspace with slug `web-team`. Expected: "already used" error.
9. Create a WS admin for Web Team with a generated password. Log out and log in as that admin. Expected: forced password change, then `/today`.
10. As the Super Admin, deactivate the WS admin. Expected: their open session is logged out on the next page load, and login fails.
11. Reactivate them. Expected: they log in with their last password.
12. Demote them to member. Expected: opening `/w/web-team/settings` as them shows "Not found".

## Done when

- [ ] All six criteria in the coverage table pass their tests and the manual script.
- [ ] Definition of done in [README.md](README.md#definition-of-done-every-sprint) is met.
