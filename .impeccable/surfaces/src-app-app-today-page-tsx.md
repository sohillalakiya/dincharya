---
version: 1
slug: "src-app-app-today-page-tsx"
primary_target: "src/app/(app)/today/page.tsx"
related_targets: ["src/app/globals.css","src/components/app-header.tsx"]
---

# Today (`/today`)

**Mode:** Operate. **Scope of this build:** global theme (light + dark tokens, fonts, theme switch), app header, and the Today page. Other screens inherit the theme now and get their own passes later (Board, Work items, Settings/Admin, Login).

**Audience and job:** members of mixed teams at a laptop, around 10:30 AM (plan) and before 7:00 PM (EOD). Post a plan or EOD in under a minute and see at a glance what is still owed. Leads use the same page for their own day.

**Success:** one look tells the day (working, holiday, leave), what is due when, and which project is late, blocked or over estimate; each project has one obvious next action (Submit plan / Submit EOD); posting is never slower than before.

**Untouched:** every feature, flow, copy string, server action and the shared UI foundation (useAction toasts, Button loading, ConfirmAction, PasswordInput, DropdownMenu). E2E selectors stay valid: project link named "Name (KEY)", workspace and project headings, "Plan submitted" exact text, sub-section headings, `ul > li` entries.

**Anti-goals:** playful or gamified touches, anything slower to post, surveillance feel, filled red tiles, gradients, nested cards, sunburst rays.

**Open decisions resolved:** Hindi weekday line kept. Multiple workspaces: the leaf takes the first workspace's date and lists each workspace's due times as rows when they differ.

## Direction contract

THESIS: Each day is a leaf of the office wall calendar. Today owns the printed day (the big date, its due times, red off-days) and refuses the grey card dashboard of stacked white boxes and stat tiles.

OWN-WORLD: Pure white paper and near-black ink; calendar red as ink only (holidays, leave, Late, Blocked, Over estimate) in text and hairline outlines, never filled tiles; saffron for morning, plan and the sunrise mark; indigo for evening, EOD, primary buttons and the app bar. Archivo throughout, its condensed heavy cut for numerals and project keys; Hind for Devanagari. Hairline and 2px ink rules, tables not cards, small radii. Dark: night-ink ground, paper ink, the same three inks lifted for contrast.

STORY: The member opens Today, reads the day off the leaf (date, plan due, EOD due, now, the week with off-days in red, each project's plan and EOD state), then works down the project tables: keep or drop suggestions, pick or create items, note today's goal, submit the plan; in the evening, the same table becomes the EOD.

FIRST VIEWPORT: Indigo app bar (logo, Today, workspace switcher, bell, account). Left, a ~300px sticky calendar leaf: month and year, a ~180px condensed day numeral, weekday in English and Hindi, printed times (Plan due, EOD due, Now), week strip, per-project Plan and EOD lines. Right: "Today" with the date, then each project headed by its key in heavy condensed type and its name, a 2px ink rule, and the entries table. The primary action (Submit plan or Submit EOD, indigo) closes each project section at right.

FORM: Calendar Leaf, position 1 on the grounded list (chosen as IMPECCABLE'S PICK over the rolled direction). seed:44f4268dbe5564ab

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

**Signature interaction:** when a plan or EOD is submitted, that project's line on the leaf ticks over to its stamped time and "on time" or "late" with one short ink-stamp settle; nothing else animates.

**Chosen sketch:** `.impeccable/mocks/decision/model-pick.html` (the composition the build matches).
