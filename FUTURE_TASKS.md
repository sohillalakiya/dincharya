# Dinacharya: future tasks

Features the owner has asked for but that are not built yet. Bugs and open decisions live in `ISSUES.md`; this file is for new work. Each task says what the owner asked for, how the app behaves today, what has to change, and the questions to settle before building it. Update the Status column as tasks are picked up.

| # | Task | Asked on | Status |
| --- | --- | --- | --- |
| F1 | [Pick an assignee when creating a work item, and offer assigned items on the assignee's Today](#f1-assignee-on-create-and-assigned-to-you-on-today) | 2026-12-10 | Done (2026-12-10) |
| F2 | [Every project member sees every work item on the Work items page](#f2-every-member-sees-every-work-item) | 2026-12-10 | Done (2026-12-10) |

## F1. Assignee on create, and "assigned to you" on Today

**Done (2026-12-10).** The owner's answers:
- The creator follows items they handed out in an **Assigned by you** list on Today, under Your open items.
- **Not now** hides an offer from Assigned to you for good; the item stays in Your open items.
- Defaults, since nobody asked otherwise: any project member may pick any active member; the offer shows whatever the day; the board doesn't change.
- Built: `work_items.assigned_by` and `assignee_ack_at` (migration `0003`), `answerAssignment`, `listAssignedToMe` and `listAssignedByMe`, the Assignee select on both create forms, and an `assignee` input on the MCP `create_work_item` tool.

### What the owner asked for (2026-12-10)

- Every "new work item" form, Today's included, has an **Assignee** field.
- It starts with the creator's own name. The creator can change it to another project member.
- An item assigned to someone else shows on the creator's own page **and** on the assignee's Today.
- On the assignee's Today it asks whether to add it to their plan or not.

### How it works today

- **Today's "+ New work item"** (`src/components/today/new-item-dialog.tsx`) has no assignee field. `createWorkItem` with `source: "today"` and `createAndPlanWorkItem` always assign the item to the creator (`src/server/services/work-items.ts:72-74`).
- **The Work items screen's create form** (`src/components/work-items/work-items-list.tsx`, around line 264) has an optional assignee that starts empty, so the item is unassigned unless one is picked (`docs/features/work-items/functionality.md`, "Default assignee").
- **The MCP `create_work_item` tool** assigns the creator or nobody (`assignToMe`, `src/server/mcp/tools/write.ts:59`).
- An item made from Today is **private to its reporter** until it is in a submitted plan (`shared_at` is null). An item from the Work items screen is shared at once. Assigning an item to someone else shares it (`shareWorkItems`).
- Assigning to someone else sends them a `work_item_assigned` notification. Assigning to yourself sends nothing.
- Today's **Your open items** lists only items **assigned to** the viewer (`listMyOpenItems`, `src/server/queries/plannable.ts:227-241`). An item the viewer created and gave to someone else disappears from their Today.

### What to build

1. **Assignee field on every create form.**
   - Today's dialog and the Work items screen's form both get an Assignee select listing the project's active members, with the creator selected by default. The Work items form's "Unassigned" choice can stay, but it is no longer the default.
   - The server takes `assigneeId` for `source: "today"` too, and checks it is an active project member (R9), as the list form already does.
   - The MCP `create_work_item` tool can take an assignee (a member's email or name) as well as "me".
2. **Creating for someone else from Today.**
   - **Create & add to plan** only makes sense when the creator is the assignee. When another member is picked, the dialog offers **Create & assign** instead: the item is created, not planned by the creator, and offered to the assignee.
   - An item assigned to someone else must be shared when it is created (`shared_at = now`), because the assignee has to see it. That replaces "private until submitted" for this case.
   - The assignee gets the usual `work_item_assigned` notification.
3. **On the creator's page.** The creator keeps sight of what they handed out. Proposal: on Today, under Your open items, add a short read-only list **Assigned by you**, showing open items the viewer reported that are assigned to someone else, with each one's assignee and status, linking to the item. It can't be planned from there, since the item belongs to the assignee's plan. (See the open questions: "own page" may mean the Work items page instead.)
4. **On the assignee's Today.** A new section **Assigned to you**, above Your open items, lists items someone else assigned to the viewer that they haven't answered yet, each with who assigned it and two buttons:
   - **Add to plan**: adds it to today's plan for that project, the same as picking it from Your open items. If today's plan is already submitted, the button reads **Add to plan & submit**, since that shows on the lead's board straight away (same rule as the "+ New work item" flow, user's call 2026-12-07).
   - **Not now**: hides it from this section. The item stays assigned to them and still shows in Your open items, so it can be planned on a later day.
   - The section needs to remember the answer: a new column such as `work_items.assignee_ack_at` (set by either button, cleared when the assignee changes), or a small table keyed by item and user.
   - Reassigning an item from the Work items screen or the item page should land it in this section too, not only items created for someone else.
5. **Docs to update:** `docs/features/work-items/functionality.md` (Default assignee, Private until submitted, Notifications), `docs/features/work-items/screens.md`, `docs/features/daily-plan-and-eod/screens.md` (the new Today sections), `docs/architecture/data-model.md` (any new column) and `docs/features/mcp/functionality.md`.

### Questions to settle first

- **What is "the user's own page"?** Today (the "Assigned by you" list above), the Work items page with a "Created by me" filter, or both?
- **Can a plain member assign to anyone in the project,** or only leads? Today any project member can change an item's assignee, so the proposal keeps that.
- **What does "Not now" do on later days?** The proposal hides the item from Assigned to you for good, leaving it in Your open items. Alternatives: ask again each working day until it is planned, or until a set number of days.
- **What if the assignee is on leave** or the item is assigned on a non-working day? The section could wait until their next working day.
- **Does the lead's board need to show** that an item was handed to someone and not yet planned?

## F2. Every member sees every work item

**Done (2026-12-10).** The owner's answers:
- Members see every shared item in their projects on the Work items page and the item page. Today's search and planning still offer only their own and unassigned items.
- On a teammate's item a member may comment and raise blockers only. Status, assignee and tags stay with the reporter, the assignee, leads and admins, and with anyone while the item is unassigned.
- "Private until submitted" stays. The board doesn't change.

### What the owner asked for (2026-12-10)

All users see everyone's work items on the Work items page, not only the project lead and the Super Admin.

### How it works today

- `visibleWorkItem` (`src/server/work-item-visibility.ts`) lets a plain project member see only items assigned to them, items they reported and unassigned ones (user's call, 2026-12-08). Leads, workspace admins and the Super Admin see every item.
- The same rule covers the Work items list, search, the item page (an item outside it gives `NOT_FOUND`), the board (`src/server/board/day.ts`), Today's search, planning (`src/server/services/day-plans.ts`) and the MCP tools (`src/server/mcp/refs.ts`).
- On top of it, an item made from Today stays private to its reporter until it is in a submitted plan (user's call, 2026-12-07).

### What to build

1. Drop the member scope from `visibleWorkItem`, so every project member sees every **shared** item in their projects. Keep the "private until submitted" check: a draft item made from Today stays the reporter's own until it is planned and submitted, unless the owner says otherwise.
2. Make sure members can only see projects they belong to: the project check stays in each query, as it is now.
3. **The board stays as it is** (members see only their own row, PR #17) unless the owner decides otherwise. Since the board also reads `visibleWorkItem`, check that widening it doesn't widen the board.
4. With the scope gone, `ISSUES.md` B12 (a member who reassigns an item away ends on a 404) goes away; mark it fixed.
5. **Docs to update:** `PRODUCT.md` principle 3 ("Visibility fits the role"), `docs/features/work-items/functionality.md` ("Who sees which items"), `docs/architecture/auth-permissions.md` and the visibility tests in `tests/integration/work-item-visibility.test.ts`.

### Questions to settle first

- **Only the Work items page and the item page, or everywhere?** For example, can a member plan an item assigned to someone else? The proposal says no: they see it, but Today's search and planning still offer only their own and unassigned items.
- **Can a member act on items they can now see** (comment, change status, reassign)? Today's permissions let any project member change status and assignee on an item they can see. Seeing everyone's items would give them that on every item unless the permissions are narrowed.
- **Does "private until submitted" stay?** The request reads as yes, since it is about other people's planned work.
