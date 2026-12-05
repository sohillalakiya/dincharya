# Surface brief: Workspace settings, Admin and My leave (`/w/[ws]/settings/*`, `/admin`, `/leave`)

Mode: Operate. Inherits the Calendar Leaf world in DESIGN.md; this brief only holds what is true of the
three screens that share the register + create-form pattern.

- **Who and when:** a workspace admin setting up or tidying a workspace (users, projects, schedule, tags,
  holidays), a few times a month; the Super Admin creating workspaces and naming their admins, rarely;
  any member recording their own leave, ahead of time.
- **Job:** find a row and act on it, or add one, without hunting. Each tab is one register (who, what,
  which days) and the form that adds to it.
- **Proof:** the real members, projects, tags, holidays, workspaces, admins and leave rows the existing
  queries return; no invented counts or metrics.
- **Untouched:** every action, dialog, confirmation text, permission and query; tab URLs; field names
  and labels; the one-time password flow; the pre-hydration schedule form.
- **Anti-goals:** a stack of white cards, a pill tab bar, three outline buttons per row, filled status
  chips, red fills, a dashboard feel.

## Direction contract

THESIS: Settings are the workspace's registers: each tab is a ruled register with the form that adds to
it printed below on the same paper, a heading on a 2px ink rule over each, and every row's occasional
actions folded into one row menu. It refuses the stack of boxed forms and the row of outline buttons.

OWN-WORLD: Calendar Leaf. White paper (night ink in dark), near-black ink, 2px ink rules under every
section heading, hairlines between rows; printed text tabs on a hairline with the current one on a 2px
indigo underline; calendar red only as ink (off-days in the working-week strip, holiday dates, full-day
leave, Deactivated, destructive menu items); indigo for the one primary action that closes each form;
outlined InkTags for status; project keys in the heavy condensed cut.

STORY: The admin lands on a tab, reads the register under its rule, opens a row's menu to reset,
deactivate or remove, or drops to the form below, fills it on paper and closes it with the indigo action
at right. The Super Admin reads /admin top to bottom: the workspaces register and its New workspace
form, then the admins grouped by workspace and the Add a workspace admin form.

FIRST VIEWPORT: The workspace name as the page headline with "Workspace settings" and its slug beside
it; the printed tabs (Users, Projects, Schedule, Tags, Holidays) on a hairline, the current one on a
2px indigo underline; then the tab's register under its heading and 2px rule, each row ending in a
single "Actions for <name>" menu (or its one main inline action).

FORM: Ruled registers with ruled create forms (no cards): heading and one-line description over a 2px
ink rule, fields on paper in a grid that reads across at desktop and stacks on a phone, the primary
action closing the section at right; seed: none (pinned) "spwn multiple agent for this and finish these alll"

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Signature: the working-week strip. In the Schedule and New workspace forms the seven days print like the
leaf's week strip, and a day left unticked turns calendar red, an off-day, exactly as it would read on
the wall calendar.
