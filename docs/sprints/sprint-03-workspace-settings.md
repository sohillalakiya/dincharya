# Sprint 3: Workspace settings and memberships

**Goal:** workspace admins manage their own users and projects: create users, reset, deactivate, reactivate and remove them; create, rename, archive and un-archive projects; add members and leads, and remove them without losing history.
**Depends on:** sprint 2.
**Design:** [users-and-auth](../features/users-and-auth/functionality.md), [workspaces-and-projects](../features/workspaces-and-projects/functionality.md), [data-model.md](../architecture/data-model.md#soft-delete-and-soft-remove).

## Coverage

| Criterion | Feature doc | Finished in |
|---|---|---|
| A WS admin creates a user, who appears in the workspace; an existing email is linked, not duplicated | users-and-auth #3 | this sprint |
| A WS admin cannot reset or deactivate an admin, the Super Admin, or a user also in another workspace | users-and-auth #4 | this sprint |
| A user removed from a workspace loses it from the switcher and gets `NOT_FOUND`; past plans stay | users-and-auth #7 | board part in sprint 7, checks part in sprint 9 |
| A WS admin creates a project and assigns a lead; a member gets `NOT_FOUND` | workspaces-and-projects #1 | this sprint |
| A member removed from a project is excluded after `removed_at`; re-adding restores the membership | workspaces-and-projects #3 | board part in sprint 7, checks part in sprint 9 |
| A WS admin renames and un-archives a project; it shows on `/today` again | workspaces-and-projects #4 | `/today` part in sprint 5, checks part in sprint 9 |

## Review focus

- A WS admin of A must not be able to act on a user by sending that user's id in a request for workspace A when the user is in A and B (`NOT_FOUND`).
- Removing the last lead of a project is allowed; alerts then go to the workspace admins (sprint 9).
- A project key typed in lower case (`web`) must be rejected with `VALIDATION`, not upper-cased silently (agent's call: the form upper-cases while typing, the server validates).
- Adding a user to a project when their workspace membership was removed must restore the workspace membership too.
- A WS admin removing themselves from the workspace: rejected with `VALIDATION`, "Ask the Super Admin" (agent's call).

## Tasks

### Task 3.1: Users tab

**Files:** `src/app/(app)/w/[ws]/settings/users/page.tsx`, `src/server/queries/workspace-members.ts`, `src/server/services/users.ts` (extend), `src/server/actions/users.ts` (extend), `src/lib/password.ts`, `tests/unit/password.test.ts`, `tests/integration/ws-users.test.ts`
**Consumes:** `addWorkspaceMember`, `removeWorkspaceMember`, `resetPassword`, `deactivateUser`, `reactivateUser` (sprint 2)
**Produces:**
- `generateTempPassword(): string` (16 characters, letters and digits, from `crypto.getRandomValues`)
- `createUser(db, actor, { workspaceId, name, email, tempPassword })`
- `addExistingUser(db, actor, { workspaceId, email })` (links or restores; unknown email gives `NOT_FOUND` "No account with this email")
- `removeFromWorkspace(db, actor, { workspaceId, userId })`
- `listWorkspaceMembers(db, actor, workspaceId)`: active members with name, email, role, projects, status

- Add `can` rows: `user.create` and `user.removeFromWorkspace` (Super Admin; WS admin for plain users in their workspace).
- Buttons appear only where `can(actor, 'user.manage', target)` is true.
- **Tests:**
  - unit: `generateTempPassword()` is 16 characters and two calls differ
  - WS admin creates a user: user exists with `mustChangePassword` true and an active `member` row
  - `addExistingUser` with an email from another workspace links it (1 user with that email, 2 memberships)
  - the 5 rows from users-and-auth #4: reset or deactivate of another WS admin, the Super Admin, and a user in A and B all give `NOT_FOUND`; a plain user only in A works
  - `removeFromWorkspace` sets `removed_at` on the workspace row and on each project row in that workspace, not in other workspaces; `listSwitcher` no longer shows the workspace; `getWorkspaceBySlug` throws `NOT_FOUND`
  - a WS admin removing themselves gives `VALIDATION`
- **Commit:** `feat: add workspace Users tab with create, reset, deactivate, remove`

### Task 3.2: Projects

**Files:** `src/lib/validation/projects.ts`, `src/server/services/projects.ts`, `src/server/queries/projects.ts`, `src/server/actions/projects.ts`, `src/app/(app)/w/[ws]/settings/projects/page.tsx`, `src/app/(app)/w/[ws]/p/[key]/layout.tsx`, `tests/integration/projects.test.ts`
**Produces:** `createProject(db, actor, { workspaceId, name, key })`, `renameProject(db, actor, { projectId, name })`, `archiveProject`, `unarchiveProject` (db, actor, { projectId }), `getProjectByKey(db, actor, wsSlug, key)` (throws `NOT_FOUND`)

- Key `^[A-Z]{2,6}$`, unique per workspace, cannot change. `next_item_number` starts at 1.
- Project pages are visible to project members, WS admins and the Super Admin. Add `can` rows: `project.manage`, `project.view`.
- **Tests:**
  - create `WEB` works; a second `WEB` in the same workspace gives `CONFLICT`; `WEB` in another workspace works; key `web` gives `VALIDATION`
  - a member calling `createProject` gets `NOT_FOUND`
  - `renameProject` changes the name, the key stays `WEB`
  - `archiveProject` sets `archived_at`, `unarchiveProject` clears it
  - `getProjectByKey` for a user who is not a member, and not a WS admin, throws `NOT_FOUND`
- **Commit:** `feat: add projects with create, rename, archive and un-archive`

### Task 3.3: Project members and leads

**Files:** `src/server/services/memberships.ts` (extend), `src/server/actions/projects.ts` (extend), `src/app/(app)/w/[ws]/settings/projects/[key]/members.tsx`, `src/lib/membership.ts`, `tests/unit/membership.test.ts`, `tests/integration/project-members.test.ts`
**Produces:**
- `addProjectMember(tx, { projectId, userId, role })`: insert or restore; also calls `addWorkspaceMember` with role member when the workspace membership is missing or removed
- `setProjectRole(db, actor, { projectId, userId, role })`, `removeProjectMember(db, actor, { projectId, userId })`
- `isMemberOn(m: { joinedAt: Date; removedAt: Date | null }, date: string, ws: WsClock): boolean` (local date of `joinedAt` ≤ date, and date < local date of `removedAt`)

- The member picker lists active workspace members only.
- **Tests:**
  - unit: joined `2026-11-10T04:00Z`, removed `2026-11-20T10:00Z`, Asia/Kolkata: `isMemberOn` is false for `2026-11-09`, true for `2026-11-10` and `2026-11-19`, false for `2026-11-20`
  - a user added as lead gets `projectRoles[projectId] = 'lead'` in `loadActor`
  - adding a user whose workspace membership was removed restores it
  - removing then re-adding a project member: 1 row, `removed_at` null, newer `joined_at`
  - a member calling `addProjectMember` gets `NOT_FOUND`
- **Commit:** `feat: add project members and leads with soft remove`

### Task 3.4: Demo seed, second version

**Files:** `scripts/seed-demo.ts` (extend)
- Project WEB in Web Team (Leo lead; Asha, Ravi, Nina members) and project OPS in Ops (Ravi lead). One archived project `OLD` in Web Team.
- **Commit:** `chore: add projects and members to demo seed`

### Task 3.5: End-to-end flow

**Files:** `tests/e2e/workspace-admin.spec.ts`
- Wendy logs in, creates user "Mira" with **Generate**, copies the shown password, adds Mira to WEB as member, and logs out. Mira logs in, is forced to change the password, and lands on `/today`. Wendy removes Mira from Web Team. Mira reloads and the WEB link in the switcher is gone.
- **Commit:** `test: e2e for workspace admin user and project flow`

## Test plan

| Level | Files | Command |
|---|---|---|
| Unit | `password`, `membership`, new `authz` rows | `pnpm test:unit` |
| Integration | `ws-users`, `projects`, `project-members` | `pnpm test:integration` |
| E2E | `workspace-admin.spec.ts` | `pnpm test:e2e` |

## Manual test script

Setup: `pnpm db:seed:demo`, `pnpm dev`. Log in as `wsadmin@demo.test`.

1. Open **Settings > Users**. Expected: Leo, Asha, Ravi and Nina listed; no buttons on your own row.
2. Create user "Mira" with **Generate**. Expected: the password is shown once; Mira appears in the list.
3. Try **Reset password** on Ravi. Expected: no button, because Ravi is also in Ops.
4. Open **Settings > Projects**. Type `web` in the Key field. Expected: the field shows `WEB` as you type; submitting gives "A project with this key already exists in this workspace" (`WEB` already exists). The server-side rejection of a lower-case key is covered by `tests/integration/projects.test.ts`, not reachable through this form by design. Create `QA`. Expected: listed.
5. Rename `QA` to "Quality". Expected: name changes, key stays `QA`.
6. Un-archive `OLD` (seeded archived), then archive it again. Expected: the archived mark goes away, then returns.
7. Open WEB members. Add Mira as member, make Asha a lead, then make her a member again. Expected: roles update.
8. Remove Mira from WEB, then add her again. Expected: she is listed again.
9. Log in as `asha@demo.test` and open `/w/web-team/settings/users`. Expected: "Not found".
10. As Wendy, remove Mira from the workspace. Log in as Mira. Expected: Web Team is not in the switcher.

## Done when

- [ ] The criteria marked "this sprint" pass, and the parts for later sprints are noted in those sprints.
- [ ] Definition of done in [README.md](README.md#definition-of-done-every-sprint) is met.
