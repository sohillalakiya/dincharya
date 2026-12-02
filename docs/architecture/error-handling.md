# Error handling

## Server action results

Every server action validates its input with Zod and returns:

```ts
{ ok: true, data } | { ok: false, code, message, fieldErrors? }
```

Error codes: `VALIDATION`, `UNAUTHENTICATED`, `NOT_FOUND`, `CONFLICT`, `INTERNAL`.

## Outputs by case

| Case | Result |
|---|---|
| Success | `{ ok: true, data }`, page revalidated |
| Invalid input | `{ ok: false, code: VALIDATION, fieldErrors }` |
| Not logged in | redirect to `/login` |
| Must change password | redirect to `/change-password` |
| Resource outside the actor's scope | `NOT_FOUND` (never `FORBIDDEN`, so existence does not leak) |
| Duplicate (unique clash), for example a workspace slug or project key already used | `CONFLICT` with a message |
| Tick without the secret | HTTP 401 |

## Concurrency

- Unique constraints protect day plans, check runs and memberships. See [data-model.md](data-model.md).
- Adding a removed member again updates the existing membership row (clears `removed_at`), so the unique constraint never blocks a re-add.
- Work item numbers come from `projects.next_item_number`, updated with `UPDATE ... RETURNING` inside the work-item-create transaction. Concurrent creates therefore get unique numbers with no gaps.
- `plan_entries` is unique on (day_plan_id, work_item_id), so one work item appears only once in a day plan.
- Scheduled checks use `check_runs` for idempotency. See [scheduler.md](scheduler.md#idempotency).

## Unexpected errors

Unexpected errors are logged with a request id to the host's runtime logs. The user sees a generic message, never a stack trace or SQL error. There is no external monitoring in the MVP. See [configuration.md](configuration.md#logs).
