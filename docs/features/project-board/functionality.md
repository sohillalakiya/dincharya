# Project board: functionality

Screen: [screens.md](screens.md).

## Who can see it

| Role | Access |
|---|---|
| Super Admin | every board |
| Workspace admin | every board in their workspace |
| Project lead | their projects' boards; can resolve blockers and record or remove leave |
| Member | their projects' boards, with only their own things on them; read-only apart from resolving blockers they raised |

### What each role sees on a board (user's call, 2026-12-07)

| Role | Day tab | Summary tab |
|---|---|---|
| Super Admin, workspace admin, project lead | every member's row, every over-estimate item, every open blocker, the member filter | every row |
| Member | their own row only; over-estimate items assigned to them; open blockers on their own items: assigned to them, or raised by them on an item they reported or that is unassigned (`ownWorkItem`; unchanged when every member was let see every item on the Work items tab, user's call 2026-12-10); counts of these only; no member filter | their own row only |

A member who asks for someone else's row with `&member=` gets an empty list, not that row.

## Who did what on a date

The user decided that the board answers "who did what on which date" (2026-12-02). There is no separate view.
- The Day tab opens any date with `?date=YYYY-MM-DD`, and one member with `&member=<userId>` — including a future date, which shows "not yet due" states rather than an error.
- For each member and date it shows every entry: work item, today's note, today's status, EOD note, whether the item was completed (EOD status Done), and the member's open blockers.
- Leads see this for their projects. Workspace admins see it for every project in their workspace. The Super Admin sees every project. A member sees only their own row.
- Links with these parameters can be shared and bookmarked. The bell's digest links use them.
- To see one person across several projects, open each project's board. A cross-project timeline is not in the MVP. See [decisions.md](../../architecture/decisions.md#considered-not-taken-2026-12-02-review).

## Data shown

- The board reads `day_plans`, `plan_entries`, `work_items`, `blockers` and `leaves` for one project and one date, in the workspace's timezone.
- **Members shown for a date:** people who were members of the project on that date (see [data-model.md](../../architecture/data-model.md#calculated-values)), plus anyone who has a **submitted** day plan for that date (an unsubmitted draft doesn't count — it's private work-in-progress, not a submission). Leads are listed like any member.
- **Plan state** comes from `plan_submitted_at`, `late_plan`, `no_work` and leave. A member with no submitted plan after plan-due is "no plan", unless on full-day leave or the day is a holiday or non-working day. On a non-working day a submitted plan always shows as submitted, never late, even if it was saved as late.
- **EOD state** comes from `eod_submitted_at` and `late_eod`. Before EOD-due it shows "not yet due". After EOD-due, a member with a submitted plan (not "no work") and no EOD update is "missing EOD". A member with no plan has no EOD state. On a non-working day nothing is due: a submitted EOD update shows as submitted, never late, and a missing one shows no EOD state, not "missing EOD".
- **Locked days:** an entry still `planned` on a locked day shows as Not done, with "no EOD". See [daily-plan-and-eod](../daily-plan-and-eod/functionality.md#yesterdays-eod-and-day-lock-agents-call).
- **A member's open blockers** are open blockers on work items assigned to that member.
- Over-estimate items and open blockers follow the work item visibility rule: an item still private to its creator is left out. For a plain member the board also keeps to their own items (`ownWorkItem`), so one assigned to someone else that they did not report is left out, though they can open it from the Work items tab. See [work-items](../work-items/functionality.md#who-sees-which-items-users-call-2026-12-10).
- Over-estimate items are work items whose days worked are greater than the current estimate rounded up. See [work-items](../work-items/functionality.md#estimate-and-days-worked).
- The open blockers panel shows every open blocker in the project that the viewer may see (see the table above), whatever its date.
- **Counts** cover the members, blockers and over-estimate items the viewer sees for that date. The member filter does not change them. "Plans submitted" includes "no work today"; "on leave" includes half-day leave.
- **Deleted work items** are hidden: their entries, open blockers and over-estimate standing do not show. See [work-items](../work-items/functionality.md#delete-and-cancel).

## 30-day member summary

The Summary tab shows patterns over time, not just one day.

### Range

- The last 30 calendar days, ending today in the workspace's timezone (agent's call, fixed).
- One row per person who was a member of the project on any day in the range. Someone removed partway still has a row, covering only the days they were a member.
- Today enters every metric in this table — not just expected days and the plan/EOD metrics, but entries, work items completed, overruns and blockers raised too — only after its EOD-due time (agent's call). Before then, the whole summary covers the 29 earlier days only.

### Metrics per member (this project only)

| Metric | Definition |
|---|---|
| Expected days | Working days in the range on which the person was a member of the project, minus holidays and full-day leave |
| Plans on time | Expected days with a plan submitted before plan-due, or marked "no work today"; shown as a count and as % of expected days |
| Late plans | Expected days with `late_plan = true` |
| Missing plans | Expected days with no submitted plan |
| Late EODs | Expected days with `late_eod = true` |
| Missing EODs | Expected days with a submitted plan (not "no work") but no submitted EOD update |
| Entries done / partial / not done | Count of the member's `plan_entries` in submitted plans, by EOD status, in the range; entries left `planned` on a locked day count as not done, and entries still `planned` on a day not yet locked are not counted |
| Work items completed | Items assigned to the member whose `completed_at` falls in the range; shared items only, not one still private to its creator |
| Overruns | `overrun` notes written by the member in the range |
| Blockers raised | Blockers raised by the member with `raised_on` in the range |

Days with half-day leave count as expected days.

### Filters

- **Member:** only that member's row. A member who asks for someone else's row gets an empty table, not that row.
- **Tags:** entries done, partial and not done, work items completed, overruns and blockers raised count only work items with any of the chosen tags. Expected days and the plan and EOD metrics stay the same, because they describe whole days, not items.

### Visibility (agent's call)

| Role | Sees |
|---|---|
| Super Admin | every row |
| Workspace admin | every row, in their workspace |
| Project lead | every row, in their projects |
| Member | their own row only |

### Data

Calculated from existing tables when the tab is opened: `day_plans`, `plan_entries`, `work_items.completed_at`, `work_item_notes`, `blockers`, `leaves`, `holidays`, the membership dates and the workspace's working days. No summary table is stored.

A deleted work item's entries, completion, overruns and blockers are not counted. The day plans that held it still count towards the plan and EOD metrics.

## Access rule

A user who opens a board or a summary for a project they cannot see gets `NOT_FOUND`, never `FORBIDDEN`. A `member` parameter for someone who is not shown on that date gives an empty member list, not an error.

## Acceptance criteria

- [x] A user cannot open another project's board by URL (`NOT_FOUND`).
- [x] For a member over 30 days, expected days exclude non-working days, holidays, full-day leave and days outside their membership period, and on-time % = on-time plans / expected days.
- [x] A member sees only their own summary row, a lead and a WS admin see every member, and another project's summary returns `NOT_FOUND`.
- [x] A tag filter on the Summary tab narrows entries, work items completed and blockers raised to tagged items, and leaves expected days and the plan metrics unchanged.
- [x] A member filter on the Summary tab gives only that member's row; a member cannot see another member's row through it.
- [x] Work items completed counts items assigned to the member with `completed_at` in the range, and reopening an item clears `completed_at`.
- [x] A lead opens the board with a past `date` and one `member`, and sees exactly that member's entries for that date, with today's note, status, EOD note and item completion.
- [x] On a date after EOD-due, a member with a submitted plan and no EOD update shows as "missing EOD", and a member with no plan shows as "no plan", never as both.
- [x] A member removed from the project does not appear on dates after the removal, unless they have a day plan for that date.
- [x] On the Day tab a member sees only their own row, the over-estimate items assigned to them and the open blockers on their items or raised by them; a lead sees everything.
- [x] The Day tab's counts cover every member the viewer sees that day, not just the member filter.
- [x] A blocker on a deleted work item is not on the Day tab, and a deleted item's entries and blockers are not counted on the Summary tab, while that day's plan still is.
- [x] On a non-working day, a plan saved as late shows as submitted, with no missing EOD.
