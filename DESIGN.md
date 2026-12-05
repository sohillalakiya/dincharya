---
name: Dinacharya
description: Each working day printed as a leaf of the office wall calendar, with the plan and EOD worked off ruled tables below it.
colors:
  background: "oklch(1 0 0)"
  foreground: "oklch(0.202 0.008 285.7)"
  primary: "oklch(0.351 0.125 276.1)"
  primary-foreground: "oklch(1 0 0)"
  indigo-ink: "oklch(0.351 0.125 276.1)"
  shell: "oklch(0.351 0.125 276.1)"
  shell-foreground: "oklch(1 0 0)"
  shell-muted: "oklch(0.84 0.04 276)"
  shell-hover: "oklch(1 0 0 / 12%)"
  shell-tile: "oklch(1 0 0)"
  saffron: "oklch(0.758 0.159 67.6)"
  saffron-ink: "oklch(0.52 0.13 60)"
  saffron-wash: "oklch(0.97 0.03 75)"
  saffron-foreground: "oklch(0.202 0.008 285.7)"
  destructive: "oklch(0.567 0.212 28.8)"
  success: "oklch(0.469 0.108 151.4)"
  muted-foreground: "oklch(0.48 0.016 285.7)"
  secondary: "oklch(0.965 0.004 286)"
  accent: "oklch(0.955 0.012 280)"
  border: "oklch(0.887 0.007 286.3)"
  rule-strong: "oklch(0.202 0.008 285.7)"
  ring: "oklch(0.55 0.12 276)"
  dark-background: "oklch(0.17 0.014 280)"
  dark-card: "oklch(0.205 0.016 280)"
  dark-popover: "oklch(0.225 0.018 280)"
  dark-secondary: "oklch(0.255 0.018 280)"
  dark-foreground: "oklch(0.955 0.005 285)"
  dark-muted-foreground: "oklch(0.72 0.015 285)"
  dark-primary: "oklch(0.74 0.1 277)"
  dark-shell: "oklch(0.27 0.085 277)"
  dark-shell-muted: "oklch(0.8 0.035 277)"
  dark-shell-tile: "oklch(0.17 0.014 280)"
  dark-saffron: "oklch(0.8 0.15 70)"
  dark-saffron-foreground: "oklch(0.17 0.014 280)"
  dark-destructive: "oklch(0.7 0.17 26)"
  dark-success: "oklch(0.74 0.13 150)"
  dark-border: "oklch(1 0 0 / 12%)"
  dark-rule-strong: "oklch(0.955 0.005 285 / 85%)"
typography:
  display:
    fontFamily: "Archivo, sans-serif"
    fontSize: "13.5rem"
    fontWeight: 900
    lineHeight: 0.82
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 62"
    fontFeature: "'tnum'"
  dateline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "5.5rem"
    fontWeight: 900
    lineHeight: 0.8
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 62"
    fontFeature: "'tnum'"
  weekday:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.02em"
    fontVariation: "'wdth' 75"
  project-key:
    fontFamily: "Archivo, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 900
    lineHeight: 0.9
    letterSpacing: "0.01em"
    fontVariation: "'wdth' 62"
  leaf-time:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 800
    fontVariation: "'wdth' 62"
    fontFeature: "'tnum'"
  headline:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 800
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Archivo, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.25
  row-title:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
  body:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
  body-small:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
  item-code:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    fontFeature: "'tnum'"
  label:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  label-small:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    letterSpacing: "0.12em"
  button:
    fontFamily: "Archivo, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
  devanagari:
    fontFamily: "Hind, Archivo, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
  mono:
    fontFamily: "Geist Mono, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
rounded:
  tag: "4px"
  leaf: "4px"
  box: "4.8px"
  control: "6px"
  popover: "8.4px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "oklch(0.351 0.125 276.1 / 80%)"
    textColor: "{colors.primary-foreground}"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "28px"
  button-outline-hover:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.foreground}"
  button-ghost-destructive:
    textColor: "{colors.destructive}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "28px"
  button-destructive:
    textColor: "{colors.destructive}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "0 10px"
    height: "32px"
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "4px 10px"
    height: "32px"
  ink-tag:
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.tag}"
    padding: "0 8px"
    height: "22px"
  ink-tag-red:
    textColor: "{colors.destructive}"
    rounded: "{rounded.tag}"
    padding: "0 8px"
    height: "22px"
  ink-tag-success:
    textColor: "{colors.success}"
    rounded: "{rounded.tag}"
    padding: "0 8px"
    height: "22px"
  ink-tag-indigo:
    textColor: "{colors.indigo-ink}"
    rounded: "{rounded.tag}"
    padding: "0 8px"
    height: "22px"
  ink-tag-saffron:
    textColor: "{colors.saffron-ink}"
    rounded: "{rounded.tag}"
    padding: "0 8px"
    height: "22px"
  app-bar:
    backgroundColor: "{colors.shell}"
    textColor: "{colors.shell-foreground}"
    height: "56px"
  nav-link:
    textColor: "{colors.shell-muted}"
    typography: "{typography.button}"
    padding: "0 12px"
    height: "56px"
  nav-link-active:
    textColor: "{colors.shell-foreground}"
  day-leaf:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.leaf}"
    padding: "16px 20px 20px"
    width: "300px"
  project-key:
    textColor: "{colors.foreground}"
    typography: "{typography.project-key}"
  item-code:
    textColor: "{colors.indigo-ink}"
    typography: "{typography.item-code}"
  board-dateline:
    textColor: "{colors.foreground}"
    typography: "{typography.dateline}"
  board-tab:
    textColor: "{colors.muted-foreground}"
    typography: "{typography.button}"
    height: "36px"
  board-tab-active:
    textColor: "{colors.foreground}"
  summary-head-sorted:
    textColor: "{colors.indigo-ink}"
    typography: "{typography.label-small}"
---

# Design System: Dinacharya

## Overview

**Creative North Star: "The Calendar Leaf"**

Each working day is a leaf of the office wall calendar. The day is printed, not displayed: a huge heavy condensed numeral, the weekday in English and Hindi, the times the plan and EOD are due, the week with its off-days in red. Below and beside it the work is done on ruled paper: project keys set in the same heavy condensed cut over a 2px ink rule, then hairline-ruled tables of entries. The project Board is the same paper read by a lead: the team's day sheet, a printed dateline and one tally line over a roster read top to bottom like a register, problems first. The system refuses the grey dashboard of stacked white cards and stat tiles.

The palette is pure white paper, near-black ink and three inks that each have a job. Saffron is the morning: the plan, its due time and the sunrise mark. Indigo is the evening: the EOD, primary actions and the app bar. Calendar red is the calendar's red: off-days, leave, late, blocked, over estimate. It is always ink (text and hairline outlines), never a filled tile. Dark mode is the same leaf at night: a night-ink ground, paper-coloured ink, the three inks lifted for contrast.

Density is that of a working tool used twice a day at a desk. Posting is never slowed by decoration; the only authored motion is a status line on the leaf settling like an ink stamp when a plan or EOD lands. Nothing is playful or gamified.

**Key Characteristics:**
- Pure white paper (no cream) in light; night-ink ground in dark.
- Three job-bound inks: saffron (morning, plan), indigo (evening, EOD, primary, app bar), red (off-days and trouble, ink only).
- Archivo throughout, its width axis giving a heavy condensed cut for numerals, times and project keys; Hind for Devanagari.
- Hairline and 2px ink rules; tables, not cards; small radii (4 to 6px).
- Status as outlined InkTags in five tones; counts as condensed numerals inline with their labels, never tiles.
- Flat paper: no shadows on content, no gradients.
- One motion: the leaf-stamp settle, guarded by reduced motion.

## Colors

White paper and near-black ink carry everything; three inks carry meaning, each tied to a time of day or a kind of trouble.

### Primary
- **Evening Indigo** (`primary`, also `indigo-ink` and `shell`): the app bar ground, primary buttons (Submit plan, Submit EOD), the EOD due time on the leaf and the Board's dateline, item codes (`WEB-1`), the `EOD:` lead-in on a member's EOD note, the active Board tab's underline, the Summary's sorted-column rule and head, checkbox and caret colour. In dark it lifts to `dark-primary` for ink and buttons, and the bar deepens to `dark-shell`. The logo tile on the bar is `shell-tile`: white paper by day, the night-ink ground in dark (its horizon then switches to `shell-foreground`).

### Secondary
- **Morning Saffron** (`saffron`): the sunrise in the mark, the active nav underline on the bar, the account initials disc, text selection (35% mix). Too light for text on white.
- **Saffron Foreground** (`saffron-foreground`): the dark ink printed on a saffron fill, i.e. the account initials disc, in both themes.
- **Saffron Ink** (`saffron-ink`): saffron as readable text, used for the Plan due time on the leaf and the Board's dateline, and the text of saffron InkTags (Partial, and Next before plan-due).
- **Saffron Wash** (`saffron-wash`): the tinted ground of the overrun explanation callout in the EOD form, with a `saffron` 60% hairline, and of the latest overrun reason under an item in the Board's Over estimate panel. Saffron's one job beyond morning is caution that is not lateness (overrun reasons, the Partial tag); these washes are the only tinted grounds on the page.

### Tertiary
- **Calendar Red** (`destructive`): the leaf numeral and weekday on off-days, off-days in the week strip, holiday and leave lines, Late / Plan overdue / EOD overdue / EOD pending tags, Blocked and Over estimate text, Remove actions, error alerts. On the Board: the dateline numeral, weekday and Holiday / Not a working day line on off-days; problem counts in the tally once above zero; the roster's attention mark; No plan, Plan late, Missing EOD, EOD late, Not done, High priority, open-blocker and over-estimate tags; Days worked on an over-estimate item. In dark it lifts to `dark-destructive`.
- **Leaf Green** (`success`): a quiet fourth ink for completion only: the check beside "Plan submitted", "on time" and "Sent" lines on the leaf, the On time and EOD sent tags; on the Board, Plan submitted, EOD submitted and Done.

### Neutral
- **Paper** (`background`): page, leaf and popover ground. Pure white.
- **Ink** (`foreground`): text, and the strong rule (`rule-strong`) under project headers and the leaf's weekday block.
- **Pencil Grey** (`muted-foreground`): secondary text, labels, column heads, Not due states.
- **Hairline** (`border`): every 1px rule, input stroke, InkTag plain outline, and the leaf's perforated tear-off edge.
- **Paper Wash** (`secondary`, `accent`): hover grounds for outline and ghost buttons, menu highlight.
- **Shell Muted / Shell Hover** (`shell-muted`, `shell-hover`): inactive nav text and hover tint on the indigo bar.
- **Night Ink** (`dark-background`, `dark-card`, `dark-popover`, `dark-secondary`): the dark ground and its three slightly raised steps; `dark-foreground` is the paper-coloured ink, `dark-border` a 12% white hairline.

### Named Rules
**The Ink-Not-Tile Rule.** Calendar red is ink: text, a hairline outline, the numeral. It never fills a status block, tile or badge on paper. The one filled red is the bell's unread-count dot on the indigo bar, an alert signal, not a status.

**The Three Inks Rule.** Saffron means morning and the plan; indigo means evening, the EOD and "act here"; red means off-day or trouble. Do not use an ink outside its job for decoration.

**The White Paper Rule.** Light mode ground is pure white `oklch(1 0 0)`. No cream, no warm tint. Dark mode is night ink, a deep indigo-black, not neutral grey.

## Typography

**Display Font:** Archivo (variable, with its `wdth` axis loaded), sans-serif fallback
**Body Font:** Archivo
**Devanagari:** Hind 400/500, falling back to Archivo
**Mono:** Geist Mono (carried by older screens; Today and the Board do not use it)

**Character:** One family, two voices. Archivo at normal width is a sturdy grotesque for UI text; pulled to `wdth` 62 at weight 900 it becomes the printed calendar numeral. The narrow heavy cut is the calendar's print; the normal cut is the person's handwriting on it.

### Hierarchy
- **Display** (900, 13.5rem at lg and up, 7rem below, line-height 0.82, `wdth` 62, tabular): the leaf's day numeral only. Red on off-days.
- **Dateline** (900, 5.5rem, line-height 0.8, -0.02em, `wdth` 62, tabular): the Board's day numeral, the leaf's numeral printed at register size beside the month and weekday block. Red on off-days. Used nowhere else.
- **Weekday** (800, 1.75rem, `wdth` 75, uppercase, 0.02em): the leaf's and the Board dateline's English weekday, with the Hindi weekday (Hind, Pencil Grey; 1.125rem on the leaf, 1rem on the dateline) on the same baseline.
- **Project Key** (900, 2.5rem, line-height 0.9, `wdth` 62): the project's key (OPS, WEB) at the head of each project section and in the Board's page title, followed by its name. The Summary's date range uses the same size and cut at 800 weight.
- **Leaf Time** (800, 1.5rem, `wdth` 62, tabular): Plan due (saffron ink), EOD due (indigo ink), Now (ink), and the numerals of the Board's tally line. Week-strip dates use the same cut at 1.125rem; the Board dateline's due times use it at 1.75rem.
- **Headline** (800, 1.875rem, -0.015em): the page title ("Today"), with the long date beside it in Pencil Grey.
- **Title** (700, 1.125rem): project name beside its key.
- **Row Title** (600, 0.9375rem): work item titles in table rows; struck through in Pencil Grey when done.
- **Body** (400, 0.875rem) and **Body Small** (400, 0.8125rem): prose, table cells, status lines.
- **Item Code** (700, 0.8125rem, tabular, indigo ink): `KEY-number` in the first table column.
- **Label** (700, 0.75rem, 0.08em, uppercase, 0.2em word spacing) and **Label Small** (700, 0.6875rem, 0.12em to 0.16em, uppercase): the calendar's printed labels: month and year on the leaf, PLAN / EOD on the leaf, sub-section headings (Pick work item, Today's entries, End of day) and table column heads (the roster's and the Summary's, the latter set on two lines at most).

### Named Rules
**The Printed Numeral Rule.** The condensed heavy cut (`font-condensed`, `wdth` 62; `font-semicondensed`, `wdth` 75 for the weekday) is for numerals, times and project keys only. Never set sentences or buttons in it.

**The Heading-Not-Kicker Rule.** Small tracked uppercase is the heading itself (a calendar label, a sub-section heading, a column head). It never sits as an eyebrow above another heading.

**The Tabular Rule.** Every time, date, count and days-worked figure uses tabular numerals so columns and the leaf stay aligned as values change.

## Layout

A two-column desk page inside a 90rem container (16px gutters, 24px from `sm`). From `lg` (1024px) the calendar leaf is a 300px column at left, sticky 88px below the top so it stays in view under the 56px bar, with a 40px gap to the content; below `lg` the leaf folds into a full-width band above the content, its numeral beside the weekday block, and its Plan and EOD lists side by side from `sm`.

The content column is: page header (title, date, one line of instruction), then one group per workspace (its name in Pencil Grey running into a hairline), then one section per project 48px apart. Each project section opens with key, name and status over a 2px ink rule, then 24px-separated sub-sections. Entries are a grid table with a fixed 4.5rem item-code column; on `lg` it gains Type, Days worked, Goal and an actions column with uppercase column heads, and below `lg` the extra cells stack under the title. The primary action closes each project section at right.

The Board is a single column in a 72rem container (16px gutters, 24px from `sm`): the page title with the Day / Summary tabs at right, the filter row as a plain toolbar (labelled date, member and tag controls, no box), then the dateline closed by a 2px ink rule. Below it the day sheet runs top to bottom 48px apart: the Team heading over a 2px ink rule, the roster, the member sheets 40px apart, then the Over estimate and Open blockers panels side by side from `lg` (40px gap), each list opening on a 2px ink rule. Below `lg` the dateline's due times wrap under the date, the tally wraps to two lines, and each roster line stacks (mark and name, then the stamps, then work and flags) in a 1.25rem mark column plus the rest.

Spacing steps are 4, 8, 16, 24, 40 and 48px; table rows use 10 to 14px vertical padding between hairlines.

### Named Rules
**The Ruled Table Rule.** Project content is ruled paper: a 2px ink rule under the project head, hairlines between rows, dashed hairlines around empty states. Tables, not cards. No card inside a card.

**The Space-And-Rule Rule.** On the Board, sections are separated by space and rules, not boxes: every heading (dateline, Team, a member's name, a panel's list) stands on a 2px ink rule, every line below it on a hairline.

## Elevation & Depth

Flat paper. Content has no shadows and no gradients; depth is conveyed by rules (hairline 1px, strong 2px ink) and by the single bordered leaf. Only floating layers lift: dropdown menus and popovers carry a soft large shadow with a 10% ink ring, and the bell's popover is the same. The active nav item's saffron bar is drawn as an inset shadow, but it reads as an underline, not elevation.

### Shadow Vocabulary
- **Floating layer** (`box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` plus a 1px `foreground` 10% ring): menus, popovers, dialogs only.
- **Active tab underline** (`box-shadow: inset 0 -3px 0 var(--saffron)`): the current page's item on the app bar.
- **Sorted column rule** (`box-shadow: inset 0 -2px 0 var(--indigo-ink)`; the other heads `inset 0 -1px 0 var(--border)`): the Summary's sticky column heads, drawn as inset shadows so the rule stays with the head while the table scrolls. It reads as a rule, not elevation.

### Named Rules
**The Flat Paper Rule.** Nothing on the page surface casts a shadow. If a block needs separating, rule it.

## Shapes

Small, nearly square corners: the calendar is printed paper, not soft plastic. The leaf and InkTags use 4px, inner boxed regions (Yesterday's EOD, the overrun callout) about 5px, buttons and inputs 6px, popovers about 8px. Full circles appear only for the week strip's ring around today (1.5px ink outline), the account initials disc, the bell count dot, the leaf's punched holes and the roster's outlined red alert mark.

The leaf carries the world's one silhouette detail: a tear-off edge at its top, two small punched holes over a 2px dotted perforation.

The sunrise mark is a saffron half-disc on a horizon line with a fainter second line below, drawn with no rays. On the indigo bar it sits in a white tile with an indigo horizon; elsewhere in an indigo tile with a paper horizon.

## Components

### Buttons
Quiet and printed; one indigo action per project section.
- **Shape:** gently squared (6px).
- **Primary:** indigo ground, white text, 600 weight, 36px tall with 16px side padding for Submit plan / Submit EOD. Hover drops to 80% indigo; press nudges down 1px.
- **Outline:** paper ground with a hairline stroke, 28px (Keep, Raise blocker, + New work item); hover fills Paper Wash.
- **Ghost:** no stroke (Drop, Move up/down); Remove is a ghost in calendar red with a 10% red hover tint.
- **Destructive:** the confirm-dialog and row actions that delete or take away (Deactivate, Remove from workspace, Delete, Demote) are outlined in red at 60% with red text on a transparent ground; only hover adds a faint red wash. Never a red-filled block.
- **Focus:** border shifts to the indigo ring with a 3px ring at 50%.
- **Loading:** a spinner precedes the label and the button disables, keeping its accessible name.

### InkTags
A small printed label with a hairline outline, never a filled chip.
- **Style:** 22px tall, 4px corners, 8px padding, 0.75rem 500 weight, transparent ground.
- **Tones:** plain (hairline, Pencil Grey: No work today, On leave, not-yet-due states, Planned, type and priority), red (red outline and red 600 text: Late, Plan overdue, EOD overdue, EOD pending, No plan, Plan late, Missing EOD, EOD late, Not done, High, open blockers, over estimate, the count beside a red panel heading), success (green at 50% outline: On time, EOD sent, Plan submitted, EOD submitted, Done), indigo (indigo at 40% outline, indigo text: Next before EOD-due), saffron (saffron at 70% outline, saffron-ink text: Partial, and Next before plan-due).
- Each state label names what it is about ("Plan late", "EOD submitted"), since a plan and an EOD can both be late or submitted.
- Work item tags reuse the shape with a colour dot (the tag's own colour) and ink text.
- Late means red on every screen: Today's Late tag and the Board's Plan late / EOD late are both outlined red. Saffron is kept for caution that is not lateness: the Partial tag (saffron InkTag) and the overrun callout and reason (saffron wash). The High priority chip and the shared destructive Badge are outlined red too.
- InkTag is one shared component (`components/ink-tag`) used by Today and the Board alike.

### Inputs / Fields
- **Style:** hairline stroke, transparent ground, 6px corners, 32px tall.
- **Focus:** border turns indigo ring with a 3px 50% ring; caret is indigo.
- **Today's note:** an inline textarea with a dashed hairline that turns solid on hover and focus, and loses its border when the day is closed.
- **Error:** red border and red 20% ring; error text in red below.
- **Error message (form or row alert):** red text beside a 2px red margin rule on the left, no box and no fill, like a correction in the margin. Every form uses the same one.
- Checkboxes use indigo accent; the EOD status is a native select.

### Navigation (app bar)
- **Style:** a 56px indigo bar, sticky, holding the mark and name, full-height nav items, a workspace switcher (ghost button with a 35% white stroke), the bell and the account menu.
- **States:** inactive items in Shell Muted; hover in Shell Hover; the current page in white with a 3px saffron underline; focus a 2px saffron outline inset.
- **Account menu:** a real menu with My leave, Change password, a Theme radio group (Light, Dark, System) and Log out. Theme follows the system until chosen; switching disables transitions.
- **Mobile:** the name collapses to the mark, nav items hide, the user's name hides below `md`.

### Printed Tabs (Board Day / Summary)
- **Style:** plain text links 36px tall, 24px apart, 0.875rem 600, no box and no pill; each tab keeps its own URL and carries the other filters over.
- **States:** inactive in Pencil Grey, hover to ink; the active tab in ink standing on a 2px indigo underline; focus a 3px ring at 50%.
- On paper the underline is indigo (2px); on the indigo bar it is saffron (3px). Never a filled or boxed tab.

### Calendar Leaf (signature)
The day printed as a wall-calendar leaf: tear-off edge; month and year in tracked capitals; the Display numeral; the weekday in English (semi-condensed capitals) and Hindi (Hind) over a 2px ink rule; holiday or leave line in red; printed times (sunrise mark + Plan due in saffron ink, moon + EOD due in indigo ink, clock + Now ticking every 30s); the week strip with off-days in red and today ringed; then PLAN and EOD lists, one row per project, each with its state in Pencil Grey, red or green. When workspaces disagree on date or due times, each workspace prints its own time rows under its name.

**Ink-stamp settle.** When a project's plan or EOD state changes (a submission lands and the page refreshes), that status line settles in over 320ms: from 118% scale, 1.5px blur and transparent to rest, on `cubic-bezier(0.16, 1, 0.3, 1)`. The first render never animates, and the keyframe only exists under `prefers-reduced-motion: no-preference`. Nothing else on the page animates.

### Project Section
Key in the Project Key cut, name in Title, and the project's status (Plan submitted with time, InkTags for On time / Late / overdue) at right, all over the 2px ink rule. Below: Yesterday's EOD box (hairline-outlined in red at 60% while pending, dashed when sent) first, then Suggestions (Keep / Drop), Pick work item (search and + New work item), Today's entries table, the No-work checkbox with the primary action, and the End of day table.

### Board Day Sheet
The Board's Day tab is the team's day sheet, printed in this order, with no cards and no count tiles:
- **Header:** the project key in the Project Key cut beside the name (bold 1.25rem), a one-line context in Pencil Grey, the printed tabs at right.
- **Dateline:** the Dateline numeral; beside it the month and year in tracked capitals, the weekday in semi-condensed capitals with the Hindi weekday, and a red Holiday or Not a working day line on off-days (numeral and weekday turn red too). At right, Plan due (sunrise mark, saffron-ink time) and EOD due (moon, indigo-ink time) in the condensed cut at 1.75rem; on today's working day the next due time carries a "Next" InkTag in its own ink (saffron for the plan, indigo for the EOD).
- **Tally line:** one printed line under a hairline, closed with the dateline by a 2px ink rule: each count's condensed numeral (1.5rem, 800) leads its label (0.8125rem). Zero counts sit in Pencil Grey; the problem counts (No plan, Missing EOD, Open blockers, Over estimate) turn red, numeral and label, once above zero. The other counts stay ink.
- **Roster:** under the Team heading and its 2px ink rule, a register of one hairline-ruled line per member in columns Mark · Member · Plan · EOD · Work · Flags, headed by Label Small column heads. Each name links to that member's sheet below; work is the day's item codes in indigo; flags are red InkTags for open blockers and items over estimate and a plain tag for half-day leave.
- **Member sheets:** for each member in roster order, the name (bold 1.125rem), role, plan and EOD InkTags and any half-day leave over a 2px ink rule, Record leave as an outline button at right; then their entries as ruled lines (item code column 4.5rem; title with type, priority, tags and over-estimate InkTags; the plan note in Pencil Grey; the EOD note led by an indigo `EOD:`; the entry's state InkTag and "Marked complete" at right), a dashed hairline "No entries." when empty, and their open blockers with Resolve in place.
- **Ruled panels:** Over estimate and Open blockers, each a bold heading with a red count InkTag, a one-line description, then a list on a 2px ink rule with hairlines between items; an empty panel is a hairline-ruled empty state, not a box.

### Roster Attention Mark (Board signature)
A member line that needs a lead's attention now (no plan after plan-due, no EOD after EOD-due, an open blocker, or work over estimate) carries a calendar-red outlined alert circle (16px) in the roster's leading 1.25rem column, with "Needs attention" for screen readers, and sorts to the top of the roster; the rest follow, each group keeping its alphabetical order. A plan or EOD that came in late shows its red InkTag but is already in, so it neither marks the line nor lifts it. The member sheets below follow the same order.

**The One Mark Rule.** The red alert mark lives only in the roster's leading column, only on lines that need attention now. Nothing else on any screen uses that mark, so it keeps meaning "look here first".

**The Attention-First Rule.** Order a register by need, not by score: lines needing attention first, the rest after, each group alphabetical. Never rank people by their numbers.

### Summary Register
The Summary tab prints the last 30 days like a register's cover: the range in the condensed cut (800, 2.5rem; the en dash in Pencil Grey) with "Today is counted after …" beside it, then one table on a 2px ink top rule. Column heads are Label Small, right-aligned over right-aligned tabular numbers, set on at most two lines; the header row and the member column stick while scrolling.
- **Sorted column:** its head turns indigo, stands on a 2px indigo rule (the others on a hairline) and shows its direction; its values turn bold ink. Every head is a sort button.
- **Sideways-scroll cue:** when the table is wider than its frame, a Pencil Grey line with an arrow ("Scroll sideways for more columns") sits above it and the frame's right edge shows a 1px ink rule, both only while columns remain hidden to the right.
- Rows take a Paper Wash hover; a member's name links to the Day tab at their last planned date.

## Do's and Don'ts

### Do:
- **Do** keep the light ground pure white (`background`) and the dark ground night ink (`dark-background`).
- **Do** give each ink its job: saffron for morning and plan, indigo for evening, EOD, primary actions and the app bar, red for off-days and trouble.
- **Do** set dates, times and project keys in Archivo's heavy condensed cut (`wdth` 62, 800 to 900) with tabular numerals, over a 2px ink rule where they head a section.
- **Do** mark status with hairline-outlined InkTags and coloured text.
- **Do** structure content as ruled tables with hairlines between rows.
- **Do** keep the Hindi weekday on the leaf, set in Hind.
- **Do** carry this world into the remaining screens, Work items, then Settings and Admin, then Login, in that order (Today and the Board are done): indigo bar, ruled tables, InkTags, condensed numerals.
- **Do** print a screen's counts as one tally line, each condensed numeral leading its label, problem counts in red only once above zero.
- **Do** list what needs attention first, as the Board's roster does, and mark it in red ink only.
- **Do** use the shared UI pieces (`useAction` toasts, `Button loading`, `ConfirmAction`, `PasswordInput`, real dropdown menus).

### Don't:
- **Don't** fill a status tile, badge or block with red (or any status colour) on paper; red is ink and hairline only.
- **Don't** tint the paper cream or warm.
- **Don't** nest cards in cards, or wrap tables in cards.
- **Don't** use gradients, anywhere.
- **Don't** put an eyebrow (a small tracked uppercase label) above a heading; the tracked capitals are the heading.
- **Don't** add playful or gamified touches: streaks, confetti, badges for posting, mascots.
- **Don't** draw rays on the sunrise mark; it must never read as a sunburst emblem.
- **Don't** animate anything except the leaf-stamp settle, and never without the reduced-motion guard.
- **Don't** shadow content on the page; shadows belong to floating menus and popovers only.
- **Don't** set body text or buttons in the condensed cut.
- **Don't** use the roster's red alert mark anywhere but the roster's leading column; it is the Board's signature.
- **Don't** print counts as tiles, cards or a ranking; the Board is a team sheet, not a scorecard.
- **Don't** box or fill a tab; tabs are text on an underline.
