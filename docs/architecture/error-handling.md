# Error handling

## Server action results

Every server action is wrapped by `defineAction` (`src/server/action.ts`). It loads the actor, validates the input with Zod, runs the handler and returns (`src/server/result.ts`):

```ts
{ ok: true, data } | { ok: false, code, message, fieldErrors? }
```

Error codes: `VALIDATION`, `UNAUTHENTICATED`, `NOT_FOUND`, `CONFLICT`, `INTERNAL`.

Services throw `AppError(code, message)`, and `defineAction` turns it into the result above. A Zod failure in the wrapper gives the message "Validation failed" with the reasons in `fieldErrors`; forms show those reasons instead (`errorMessage()` in `src/lib/action-errors.ts`). A service's own Zod check gives `VALIDATION` with the first reason as the message.

## Outputs by case

| Case | Result |
|---|---|
| Success | `{ ok: true, data }`, page revalidated |
| Invalid input | `{ ok: false, code: VALIDATION, fieldErrors }` |
| A rule refuses the change (for example "The plan is closed", "This EOD is already submitted", "The last Super Admin can't be removed", or an item already in today's plan) | `VALIDATION` with a message |
| Not logged in | pages redirect to `/login`; a server action returns `UNAUTHENTICATED` ("Your session has ended. Please log in again."); `GET /api/notifications` returns HTTP 401 |
| Must change password | redirect to `/change-password` (pages and server actions) |
| Resource outside the actor's scope, including a work item the actor may not see (someone else's, for a plain member, or one still private to its creator) | `NOT_FOUND` (never `FORBIDDEN`, so existence does not leak); a page shows the 404 page |
| Duplicate (unique clash): a workspace slug, project key, tag name, holiday date or leave date already used | `CONFLICT` with a message |
| Tick without the secret | HTTP 401 |

## Concurrency

- Unique constraints protect day plans, check runs and memberships. See [data-model.md](data-model.md).
- Adding a removed member again updates the existing membership row (clears `removed_at`), so the unique constraint never blocks a re-add.
- Work item numbers come from `projects.next_item_number`, updated with `UPDATE ... RETURNING` inside the work-item-create transaction. Concurrent creates therefore get unique numbers with no gaps.
- `plan_entries` is unique on (day_plan_id, work_item_id), so one work item appears only once in a day plan.
- A submitted EOD is final. The write that sets `eod_submitted_at` matches only a row where it is still empty, so of two racing submits one wins and the other rolls back with `VALIDATION` "This EOD is already submitted".
- Removing a Super Admin locks the organisation's Super Admin rows first (`SELECT ... FOR UPDATE`), so two Super Admins removing each other at once cannot leave none.
- Scheduled checks use `check_runs` for idempotency. See [scheduler.md](scheduler.md#idempotency).

## Unexpected errors

Unexpected errors are logged with a request id to the host's runtime logs, as one JSON line (`src/server/log.ts`). The user sees `INTERNAL` with "Something went wrong", never a stack trace or SQL error. `redirect()` and `notFound()` thrown by a handler still reach Next.js. There is no external monitoring in the MVP. See [configuration.md](configuration.md#logs).
