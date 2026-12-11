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
    fontSize: "9.5rem"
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
  file-code:
    fontFamily: "Archivo, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 900
    lineHeight: 0.85
    letterSpacing: "0.005em"
    fontVariation: "'wdth' 62"
    fontFeature: "'tnum'"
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
  popover: "6px"
  dialog: "8.4px"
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
  item-file-code:
    textColor: "{colors.indigo-ink}"
    typography: "{typography.file-code}"
  row-menu-trigger:
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.control}"
    size: "28px"
  settings-tab:
    textColor: "{colors.muted-foreground}"
    typography: "{typography.button}"
    height: "40px"
  settings-tab-active:
    textColor: "{colors.foreground}"
---

# Design System: Dinacharya

## Overview

**Creative North Star: "The Calendar Leaf"**

Each working day is a leaf of the office wall calendar. The day is printed, not displayed: a huge heavy condensed numeral, the weekday in English and Hindi, the times the plan and EOD are due, the week with its off-days in red. Below and beside it the work is done on ruled paper: project keys set in the same heavy condensed cut over a 2px ink rule, then hairline-ruled tables of entries. The project Board is the same paper read by a lead: the team's day sheet, a printed dateline and one tally line over a roster read top to bottom like a register, problems first. Work items are the project's register, each item a file opened from its line; settings are the workspace's registers, each with the form that adds to it printed on the same paper; the sign-in screen is the morning's first leaf. The system refuses the grey dashboard of stacked white cards and stat tiles.

The palette is pure white paper, near-black ink and three inks that each have a job. Saffron is the morning: the plan, its due time and the sunrise mark. Indigo is the evening: the EOD, primary actions and the app bar. Calendar red is the calendar's red: off-days, leave, late, blocked, over estimate. It is always ink (text and hairline outlines), never a filled tile. Dark mode is the same leaf at night: a night-ink ground, paper-coloured ink, the three inks lifted for contrast.

Density is that of a working tool used twice a day at a desk. Posting is never slowed by decoration; the only authored motions are a status line on the leaf settling like an ink stamp when a plan or EOD lands, and the app bar's progress line while something saves or loads. Nothing is playful or gamified.

**Key Characteristics:**
- Pure white paper (no cream) in light; night-ink ground in dark.
- Three job-bound inks: saffron (morning, plan), indigo (evening, EOD, primary, app bar), red (off-days and trouble, ink only).
- Archivo throughout, its width axis giving a heavy condensed cut for numerals, times and project keys; Hind for Devanagari.
- Hairline and 2px ink rules; tables, not cards; small radii (4 to 6px).
- Status as outlined InkTags in five tones; counts as condensed numerals inline with their labels, never tiles.
- Flat paper: no shadows on content, no gradients.
- Two motions: the leaf-stamp settle, and the app bar's progress line (which only reports work in flight), both guarded by reduced motion.

## Colors

White paper and near-black ink carry everything; three inks carry meaning, each tied to a time of day or a kind of trouble.

### Primary
- **Evening Indigo** (`primary`, also `indigo-ink` and `shell`): the app bar ground, primary buttons (Submit plan, Submit EOD), the EOD due time on the leaf and the Board's dateline, item codes (`WEB-1`) and the code heading an item's file, the `EOD:` lead-in on a member's EOD note, the active tab's underline (Board, settings, the project sub-nav), the Summary's sorted-column rule and head, the In progress and Next stamps, the primary action closing each ruled form, checkbox and caret colour. In dark it lifts to `dark-primary` for ink and buttons, and the bar deepens to `dark-shell`. The logo tile on the bar is `shell-tile`: white paper by day, the night-ink ground in dark (its horizon then switches to `shell-foreground`).

### Secondary
- **Morning Saffron** (`saffron`): the sunrise in the mark, the active nav underline on the bar, the account initials disc, text selection (35% mix). Too light for text on white.
- **Saffron Foreground** (`saffron-foreground`): the dark ink printed on a saffron fill, i.e. the account initials disc, in both themes.
- **Saffron Ink** (`saffron-ink`): saffron as readable text, used for the Plan due time on the leaf and the Board's dateline, and the text of saffron InkTags (Partial, Next before plan-due, Medium priority, an overrun note's kind, Not submitted).
- **Saffron Wash** (`saffron-wash`): the tinted ground of the overrun explanation callout in the EOD form, with a `saffron` 60% hairline, and of the latest overrun reason under an item in the Board's Over estimate panel. Saffron's one job beyond morning is caution that is not lateness (overrun reasons, the Partial tag); these washes are the only tinted grounds on the page.

### Tertiary
- **Calendar Red** (`destructive`): the leaf numeral and weekday on off-days, off-days in the week strip, holiday and leave lines, Late / Plan overdue / EOD overdue / EOD pending tags, Blocked and Over estimate text, Remove actions, error alerts, the EOD row's Status needed, Note needed and Needs fixing hints. On the Board: the dateline numeral, weekday and Holiday / Not a working day line on off-days; problem counts in the tally once above zero; the roster's attention mark; No plan, Plan late, Missing EOD, EOD late, Not done, High priority, open-blocker and over-estimate tags; Days worked on an over-estimate item; off-days and holidays in the dateline's week strip. On Work items: High priority, Over estimate, the worked figure once over the estimate, a red open-blocker count. In settings, Admin and My leave: an unticked day's name in the working-week strip, holiday dates, full-day leave dates, the Deactivated tag, destructive row-menu items and the inline Remove text action. In dark it lifts to `dark-destructive`.
- **Leaf Green** (`success`): a quiet fourth ink for completion only: the check beside "Plan submitted", "on time" and "Sent" lines on the leaf, the On time and EOD sent tags; on the Board, Plan submitted, EOD submitted and Done; on Work items, the Done status and a Done EOD in the daily log; on a past day on Today, Item completed.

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
**Mono:** Geist Mono, for the one-time password shown once after a reset (Users, Admin) so every character reads unambiguously; no printed surface (leaf, register, file) uses it

**Character:** One family, two voices. Archivo at normal width is a sturdy grotesque for UI text; pulled to `wdth` 62 at weight 900 it becomes the printed calendar numeral. The narrow heavy cut is the calendar's print; the normal cut is the person's handwriting on it.

### Hierarchy
- **Display** (900, 13.5rem at lg and up, 7rem below, line-height 0.82, `wdth` 62, tabular): the leaf's day numeral, on Today and on the sign-in leaf. Red on off-days (Today only).
- **Dateline** (900, 7rem, 8rem from `sm`, 9.5rem from `xl`; line-height 0.8, -0.02em, `wdth` 62, tabular): the Board's day numeral, printed on the dateline leaf beside the weekday block. It out-scales the project key above it. Red on off-days. Used nowhere else.
- **Weekday** (800, 1.75rem, `wdth` 75, uppercase, 0.02em): the leaf's and the Board dateline's English weekday, with the Hindi weekday (Hind, Pencil Grey; 1.125rem on the leaf, 1rem on the dateline) on the same baseline.
- **Project Key** (900, 2.5rem, line-height 0.9, `wdth` 62): the project's key (OPS, WEB) at the head of each project section and in the page title of the Board, Work items and a project's members page, followed by its name. The Summary's date range uses the same size and cut at 800 weight; the settings Projects register prints each key in the cut at 1.375rem (Pencil Grey once archived); the project sub-nav prints it small (0.875rem, Pencil Grey) after the project's name.
- **File Code** (900, 3rem, 3.75rem from `sm`; line-height 0.85, 0.005em, `wdth` 62, tabular, indigo ink): the item's code (`WEB-3`) heading its file, the page's single focal point, with the title beside it (800, 1.75rem from `sm`). The Estimate's worked figure uses the same cut at 3rem in ink (red once over).
- **Leaf Time** (800, 1.5rem, `wdth` 62, tabular): Plan due (saffron ink), EOD due (indigo ink), Now (ink), and the numerals of a tally line (the Board's, the Work items list's). Week-strip dates use the same cut at 1.125rem; the Board dateline's due times use it at 1.75rem; Admin's workspace count at 1.5rem.
- **Headline** (800, 1.875rem, -0.015em): the page title ("Today", "Your day" on a past day, the workspace's name on settings, "Workspaces" on Admin, "My leave", "Profile", "Log in"), with its context beside it or under it in Pencil Grey.
- **Title** (700, 1.125rem): project name beside its key; every ruled section's heading (Description, Users, Create user, Recorded leave) on its 2px rule.
- **Row Title** (600, 0.9375rem): work item titles in table rows; struck through in Pencil Grey when done.
- **Body** (400, 0.875rem) and **Body Small** (400, 0.8125rem): prose, table cells, status lines.
- **Item Code** (700, 0.8125rem, tabular, indigo ink): `KEY-number` in the first table column.
- **Label** (700, 0.75rem, 0.08em, uppercase, 0.2em word spacing) and **Label Small** (700, 0.6875rem, 0.12em to 0.16em, uppercase): the calendar's printed labels: month and year on the leaf, PLAN / EOD on the leaf, sub-section headings (Pick work item, Today's entries, End of day) and table column heads (the roster's, the Summary's set on two lines at most, every register's in Work items, settings, Admin and My leave). The week strips' day names are a lighter cousin (600, 0.6875rem, 0.06em, uppercase).

### Named Rules
**The Printed Numeral Rule.** The condensed heavy cut (`font-condensed`, `wdth` 62; `font-semicondensed`, `wdth` 75 for the weekday) is for numerals, times, project keys and the code heading an item's file only. Never set sentences or buttons in it.

**The Heading-Not-Kicker Rule.** Small tracked uppercase is the heading itself (a calendar label, a sub-section heading, a column head). It never sits as an eyebrow above another heading.

**The Tabular Rule.** Every time, date, count and days-worked figure uses tabular numerals so columns and the leaf stay aligned as values change.

## Layout

A two-column desk page inside a 90rem container (16px gutters, 24px from `sm`). From `lg` (1024px) the calendar leaf is a 300px column at left, sticky 88px below the top so it stays in view under the 56px bar, with a 40px gap to the content; below `lg` the leaf folds into a full-width band above the content, its numeral beside the weekday block, and its Plan and EOD lists side by side from `sm`.

The content column is: page header (title, date, one line of instruction), then one group per workspace (its name in Pencil Grey running into a hairline), then one section per project 48px apart. Each project section opens with key, name and status over a 2px ink rule, then 24px-separated sub-sections. Entries are a grid table with a fixed 4.5rem item-code column; on `lg` it gains Type, Days worked, Goal and an actions column with uppercase column heads, and below `lg` the extra cells stack under the title. The primary action closes each project section at right.

The Board is a single column in a 72rem container (16px gutters, 24px from `sm`): the page title with the Day / Summary tabs at right, the filter row as a plain toolbar (labelled controls, no box: date on the Day tab only, member only for those who see the whole board, then tag chips; both tabs keep the member and tags), then the dateline leaf, the tally under it, and the 2px ink rule closing both. Below it the day sheet runs top to bottom 48px apart: the Team heading over a 2px ink rule, the roster, the member sheets 40px apart, then the Over estimate and Open blockers panels side by side from `lg` (40px gap), each list opening on a 2px ink rule. The dateline folds at `xl` (1280px): from `xl` the date, the week strip and the due times sit in one row split by hairlines; below `xl` the week strip and due times fold under the date on a hairline (side by side from `md`, the due times split off by a hairline; stacked on a phone). Below `lg` the tally wraps to two lines and each roster line stacks (mark and name, then the stamps, then work and flags) in a 1.25rem mark column plus the rest.

Work items share the Board's container and project sub-nav. The list is the page header (key and "Work items", New work item at right), the filter toolbar, then the tally on a hairline running straight into the register's 2px ink rule, so the two read as one block, and the Pager under the register. Register lines use a fixed 4.5rem code column; from `lg` they gain Type, Priority, Status, Assignee and Days worked columns under Label Small heads, plus a 2rem column for the Row Menu at the end; below `lg` a line stacks (code beside the title and tags with the Row Menu at right, then the stamps, then assignee and days). An item's file opens with its heading closed by a 2px ink rule, then two columns from `lg`: the main column (Description, Blockers, Daily log, Notes) and a 20rem side column (Details, Estimate, Tags), 56px apart, sections 48px apart. Below `lg` the side column comes first. The Daily log is a ruled register with column heads from `md`; below `md` each line stacks (date and member, then the EOD stamp and completed, then the two notes, each led by its column's name).

Settings, Admin and My leave are a single column of ruled sections 48px apart: the headline (and on settings the printed tabs on a hairline), then each register under its heading and 2px rule, then the form that adds to it as its own ruled section. Form fields sit on paper in a grid that reads across at desktop and stacks on a phone; the indigo primary closes the section at right, 24px below the last field.

The sign-in screens are one sheet centred on the paper: from `lg` the 300px leaf at left and a 24rem ruled form at right, 56px apart, the form's heading aligned with the leaf's month line, and a footer line under a hairline across the sheet. Below `lg` the sheet narrows to 24rem and the leaf folds into a band above the form (numeral beside the month and weekday, the name at its foot).

Spacing steps are 4, 8, 16, 24, 40 and 48px; table rows use 10 to 14px vertical padding between hairlines.

### Named Rules
**The Ruled Table Rule.** Project content is ruled paper: a 2px ink rule under the project head, hairlines between rows, dashed hairlines around empty states, which are words only (no icon tile). Tables, not cards. No card inside a card.

**The Space-And-Rule Rule.** Sections are separated by space and rules, not boxes: every heading (the Board's dateline, Team, a member's name, a panel's list; an item file's sections; every settings, Admin and My leave register and form) stands on a 2px ink rule, every line below it on a hairline. The one box a screen may carry is its calendar leaf: the Board's dateline leaf, Today's leaf, the sign-in leaf. Nothing is boxed inside a leaf.

## Elevation & Depth

Flat paper. Content has no shadows and no gradients; depth is conveyed by rules (hairline 1px, strong 2px ink) and by a screen's one bordered leaf (Today's leaf, the Board's dateline leaf, the sign-in leaf). Only floating layers lift: dropdown menus, popovers and suggestion lists carry a soft shadow with a 10% ink ring, and the bell's panel a larger one. Dialogs carry the ring alone, over a 10% black scrim with a slight backdrop blur. A dialog's footer is the same flat paper as its body, set off by a hairline top rule, never a grey wash. The active nav item's saffron bar is drawn as an inset shadow, but it reads as an underline, not elevation.

### Shadow Vocabulary
- **Floating layer** (`box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` plus a 1px `foreground` 10% ring): menus, popovers, selects and suggestion lists only.
- **Bell panel** (`box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` with the same ring): the notifications popover, the widest floating layer.
- **Dialog** (the 1px `foreground` 10% ring, no shadow): create, edit and confirm dialogs.
- **Active tab underline** (`box-shadow: inset 0 -3px 0 var(--saffron)`): the current page's item on the app bar.
- **Sorted column rule** (`box-shadow: inset 0 -2px 0 var(--indigo-ink)`; the other heads `inset 0 -1px 0 var(--border)`): the Summary's sticky column heads, drawn as inset shadows so the rule stays with the head while the table scrolls. It reads as a rule, not elevation.

### Named Rules
**The Flat Paper Rule.** Nothing on the page surface casts a shadow. If a block needs separating, rule it.

## Shapes

Small, nearly square corners: the calendar is printed paper, not soft plastic. The leaf and InkTags use 4px, inner boxed regions (Yesterday's EOD, the overrun callout) about 5px, buttons, inputs, menus and popovers 6px, dialogs and the bell's panel about 8px. Full circles appear only for the week strip's ring (1.5px ink outline; around the open day on Today, around the board's date on the Board), the Paper Wash disc on today in Today's week strip while another day is open, the account initials disc, the bell count dot, the leaf's punched holes, a work item tag's colour dot and the roster's outlined red alert mark.

The leaf carries the world's one silhouette detail: a tear-off edge at its top, two small punched holes over a 2px dotted perforation. Every leaf carries it: Today's, the sign-in leaf and the Board's dateline leaf, all from the shared `LeafEdge`; the Board's holes stand wider apart across its width.

The sunrise mark is a saffron half-disc on a horizon line with a fainter second line below, drawn with no rays. On the indigo bar it sits in a white tile with an indigo horizon; elsewhere in an indigo tile with a paper horizon.

## Components

### Buttons
Quiet and printed; one indigo action per project section.
- **Shape:** gently squared (6px).
- **Primary:** indigo ground, white text, 600 weight, 36px tall with 16px side padding for Submit plan / Submit EOD. Hover drops to 80% indigo; press nudges down 1px.
- **Outline:** paper ground with a hairline stroke, 28px (Keep, Raise blocker, + New work item); hover fills Paper Wash.
- **Ghost:** no stroke (Drop, Move up/down); Remove is a ghost in calendar red with a 10% red hover tint.
- **Destructive:** the button that confirms a delete or take-away in its dialog (Deactivate, Remove, Delete, Delete work item, Cancel work item) is outlined in red at 60% with red text on a transparent ground; only hover adds a faint red wash. Never a red-filled block. In a register the row's destructive actions live in its Row Menu as red-ink items, not as outlined row buttons; a row whose only job is removal (Holidays, My leave) keeps it inline as a red text action (no outline) that asks first.
- **Focus:** border shifts to the indigo ring with a 3px ring at 50%.
- **Loading:** a spinner precedes the label and the button disables, keeping its accessible name. It stays on until the page shows the change, not just until the server replies.

### InkTags
A small printed label with a hairline outline, never a filled chip.
- **Style:** 22px tall, 4px corners, 8px padding, 0.75rem 500 weight, transparent ground.
- **Tones:** plain (hairline, Pencil Grey: No work today, On leave, not-yet-due states, Planned, type, Low priority, archived, comment and progress note kinds; Open status, Admin role and a removable leave part print their plain tag in ink), red (red outline and red 600 text: Late, Plan overdue, EOD overdue, EOD pending, No plan, Plan late, Missing EOD, EOD late, Not done, High priority, open blockers, Over estimate, Deactivated, the count beside a red section heading), success (green at 50% outline: On time, EOD sent, Plan submitted, EOD submitted, Done), indigo (indigo at 40% outline, indigo text: Next before EOD-due, In progress, a re-estimate note's kind), saffron (saffron at 70% outline, saffron-ink text: Partial, Next before plan-due, Medium priority, an overrun note's kind).
- **Work item stamps:** status In progress indigo, Done success, Open plain, Cancelled plain struck through; priority High red, Medium saffron, Low plain; Over estimate red.
- Each state label names what it is about ("Plan late", "EOD submitted"), since a plan and an EOD can both be late or submitted.
- Work item tags reuse the shape with a colour dot (the tag's own colour) and ink text. A new tag takes the least-used of the eight preset colours in its workspace (`pickTagColor`, `lib/tags.ts`), so tags don't all start grey.
- **Not submitted:** a saffron stamp on a work item created from Today that is in no submitted plan yet, on its list line and its file (`NotSubmittedBadge`); only its creator sees the item then.
- Late means red on every screen: Today's Late tag and the Board's Plan late / EOD late are both outlined red. Saffron is kept for caution that is not lateness: the Partial tag (saffron InkTag) and the overrun callout and reason (saffron wash). The High priority chip and the shared destructive Badge are outlined red too.
- InkTag is one shared component (`components/ink-tag`) used by every screen.

### Inputs / Fields
- **Style:** hairline stroke, transparent ground, 6px corners, 32px tall.
- **Focus:** border turns indigo ring with a 3px 50% ring; caret is indigo.
- **Today's note:** an inline textarea with a dashed hairline that turns solid on hover and focus, and loses its border when the day is closed.
- **Error:** red border and red 20% ring; error text in red below.
- **Error message (form or row alert):** red text beside a 2px red margin rule on the left, no box and no fill, like a correction in the margin. Every form uses the same one.
- Checkboxes use indigo accent; the EOD status is a native select. A checkbox that saves on its own (No work today, Goal done) shows its new state the moment it is clicked and goes back if the save fails; the app bar's progress line shows it is saving.
- **Suggestions (Add existing user):** under the field, the popover's paper with a hairline ring, 6px corners and a soft shadow, as the menus use; each option the person's name in 600 weight over their email in Pencil Grey (0.8125rem), a red Deactivated InkTag where it applies; the highlighted option takes the accent wash. Keyboard: arrows move, Enter picks.
- **Tag input (`components/tag-input`):** the chosen tags as removable tag badges (an × in Pencil Grey), then a text box built on Base UI's Combobox. Its suggestion list is a floating layer portalled out of any dialog and placed against the box (flipping above it when there is no room below): the popover's paper, a 10% ink ring, a soft shadow, 6px corners, each option the tag's colour dot and name, the highlighted one on the accent wash. Keyboard: arrows move, Enter picks, or adds the typed name when nothing is highlighted; Escape closes only the list. A typed name is kept when the box loses focus. A Pencil Grey hint under the box says how to add; a failed search shows as `FormError`.
- **Role field:** a native select (Member, Admin; Member by default) with a one-line hint under it in Pencil Grey saying what the chosen role does.
- **Filter toolbar:** labelled selects on paper, then checkboxes printed as hairline chips (32px, tinted indigo at 5% with a 40% indigo stroke while checked; a tag chip leads with its colour dot), no box around the row. Shared in spirit by the Board's and Work items' filters. On Work items the tag chips get their own row beside a "Tags" label, with Over estimate only and Clear filters on the line below.
- **Due-time fields:** the label is led by the leaf's mark, the sunrise for Plan due and the moon (indigo) for EOD due.

### Navigation (app bar)
- **Style:** a 56px indigo bar, sticky, holding the mark and name, full-height nav items, a workspace switcher (ghost button with a 35% white stroke), a Settings item (gear and label, a full-height nav item like Today) for a workspace you manage, the bell and the account menu.
- **Toasts:** top right, on the popover's paper with a hairline border and a close button; never a tinted ground. The icon alone carries the ink: indigo check for success, saffron triangle for a warning, red octagon for an error (2026-12-11).
- **Progress line:** a 3px saffron run, a quarter of the bar wide, slides along the bar's bottom edge (1.1s ease-in-out, looping) while a change saves or the next page loads after a click. It is the only progress indicator besides a button's own spinner. Under reduced motion it holds still as a full-width line at 70%.
- **States:** inactive items in Shell Muted; hover in Shell Hover; the current page in white with a 3px saffron underline; focus a 2px saffron outline inset.
- **Account menu:** a real menu with Profile, My leave, Change password, a Theme radio group (Light, Dark, System) and Log out. Theme follows the system until chosen; switching disables transitions.
- **Workspace switcher:** a real menu listing each workspace (a label, hairline-separated from the next) with its projects (name and key, a Pencil Grey "archived" where it applies) and Settings for a workspace you manage. The Super Admin also gets an Admin item (shield and label) at the bar's right, before the bell.
- **Mobile:** the name collapses to the mark, nav items hide, the user's name hides below `md`. Settings keeps only its gear below `md`.
- **Log out:** the menu stays open on the item, which turns to a spinner and "Logging out…" until the login page loads.

### Project Sub-nav
A paper strip under the bar on every project page, closed by a hairline: Back, a 16px hairline divider, the workspace in Pencil Grey, a slash, the project's name with its key in the condensed cut (0.875rem, Pencil Grey), a plain "archived" InkTag when archived; at right the Board and Work items links with their icons, the current one in ink on a 2px indigo underline.

### Back
A quiet text button: a left arrow (16px) and "Back" in 0.875rem 500 Pencil Grey, hover to ink on a Paper Wash, no outline. It leads the project sub-nav, and stands above the heading on Settings, Admin, My leave and Profile. Today, the home page, has none. It returns to the previous in-app page, or up one level when the page was opened directly (`components/back-button`).

### Loading shapes
A page that is loading prints the lines it will have, never boxes or cards: a title (and a condensed code where the page has one) with its note, then a section title on the 2px ink rule over hairline-ruled rows of muted bars (`components/page-skeleton`). The header and the project sub-nav stay put above it. The Board and an item's file keep their own fuller shapes.

### Printed Tabs (Board Day / Summary, settings)
- **Style:** plain text links, 0.875rem 600, no box and no pill; each tab keeps its own URL. The Board's are 36px tall and 24px apart and carry the other filters over; the settings tabs (Users, Projects, Schedule, Tags, Holidays) are 40px tall, 16px apart (24px from `sm`), standing on a full-width hairline and scrolling sideways on a phone.
- **States:** inactive in Pencil Grey, hover to ink; the active tab in ink standing on a 2px indigo underline; focus a 3px ring at 50%.
- On paper the underline is indigo (2px); on the indigo bar it is saffron (3px). Never a filled or boxed tab.

### Calendar Leaf (signature)
The day printed as a wall-calendar leaf: tear-off edge; month and year in tracked capitals; the Display numeral; the weekday in English (semi-condensed capitals) and Hindi (Hind) over the ink rule; holiday or leave line in red; printed times (sunrise mark + Plan due in saffron ink, moon + EOD due in indigo ink, clock + Now ticking every 30s); the week strip with off-days in red and the open day ringed; then PLAN and EOD lists, one row per project, each with its state in Pencil Grey, red or green. When workspaces disagree on date or due times, each workspace prints its own time rows under its name.

**Other days.** Under the head, Previous day and (on a past day) Next day are Pencil Grey text links with chevrons; each week-strip day up to today is a link too, and today keeps a Paper Wash disc while another day is open. A past day (`/today?date=…`) drops the Now row and its PLAN and EOD lines read the record ("10:05 · on time", "Sent 19:40 · late", "Missed", "Not sent").

**Live clock.** Beside Today's date in the page header, a small Pencil Grey clock icon and the time with seconds ("9:05:07 AM", tabular, 0.875rem) in the workspace's timezone (`LiveClock`, `components/today/leaf-live`). It changes its digits every second and does not move; a past day has none.

**Ink-stamp settle.** When a project's plan or EOD state changes (a submission lands and the page refreshes), that status line settles in over 320ms: from 118% scale, 1.5px blur and transparent to rest, on `cubic-bezier(0.16, 1, 0.3, 1)`. The first render never animates, and the keyframe only exists under `prefers-reduced-motion: no-preference`. Nothing else on the page animates.

`LeafHead` (`components/leaf-head`) is the one source of the leaf's head (month and year, numeral, bilingual weekday over the ink rule, with its phone fold beside the weekday), and `LeafEdge` the one source of its tear-off edge; Today and the sign-in leaf both print from them, so the two never drift.

### Sign-in Leaf (signature)
Login and Change password open on today's leaf: Today's leaf head with no schedule claims (no due times, no week strip, no off-day red, since logged out nothing is known of the reader's schedule), dated in the default workspace zone (`DEFAULT_TIMEZONE`, Asia/Kolkata) rather than the server's clock. At the leaf's foot the firm's name is printed as on an office calendar: the sunrise mark in its indigo tile, Dinacharya, and दिनचर्या in Hind, the only place the full bilingual name appears. Beside it the ruled form: the Headline (Log in, Change password) on a 2px ink rule, a one-line instruction in Pencil Grey, the fields, and one full-width indigo primary. The leaf's top is level with the Headline; where the form is the taller (Change password), the leaf runs its full height with the firm's name at its foot, level with the button. Below `lg` the leaf folds into a band above the form, its foot set off by a hairline.

### Project Section
Key in the Project Key cut, name in Title (a link to the project's board), the project's status (Plan submitted with time, InkTags for On time / Late / overdue, EOD submitted with time) and a Pencil Grey "All work items" link with an arrow (the Work items list narrowed to the member's own and unassigned items) at right, all over the 2px ink rule. Below: Yesterday's EOD box (hairline-outlined in red at 60%, with a red EOD pending InkTag; it leaves the page once sent) first, then Suggestions (Keep / Drop), Pick work item (a search that suggests as you type, "Your open items" under it, and + New work item), Today's entries table, the No-work checkbox with the primary action, and the End of day rows.
- **Day closed:** once the project's EOD is in, the plan, entries and EOD give way to one line between dashed hairlines: "Day closed" in ink, then the entry count and a done / partial / not done tally in Pencil Grey, and at right "View your record on the board" with an arrow (`components/today/day-closed`).
- **Entry row actions:** Move up / down (ghost icons), Raise blocker (outline), Remove (red ghost, takes it off today's plan only) and, for a reader who may delete the item, a Row Menu named "More actions for KEY-n" holding a red "Delete work item" that asks first.
- **After the plan is submitted:** Keep and Add read "Add & submit", and a Pencil Grey line under the plan's action says an item added now is submitted with it. + New work item (type and priority side by side, title, description, estimate, tags) then only creates the item and turns the same dialog into a second step: "KEY-n created", a line on what adding does, "Not now" (outline) and "Add to plan & submit" (indigo). Before submission it offers "Create only" (outline) beside "Create & add to plan" (indigo).

### EOD Rows
The End of day form is an accordion (`components/ui/accordion`, on Base UI): one hairline-ruled row per entry, one open at a time, the first open by default. The row's header is its trigger: the item code in indigo in the 4.5rem column, the title in Row Title, then at right the red "Needs fixing" (with an alert icon), "Note needed" or "Status needed" hint, the red Over estimate InkTag and the chosen status as an InkTag; a chevron in Pencil Grey at the end turns while open. The panel holds the status select, the note and, for an over-estimate item, the saffron-wash overrun callout. A failed submit opens the first row with an error and focuses its first bad field. The form closes with "Once sent, it can no longer be changed." in Pencil Grey beside Submit EOD.

### Past Day
`/today?date=…` prints an earlier day read-only (`components/today/past-day-sections`): the headline "Your day" with "Back to today" at right, then per project the same head over its 2px ink rule with Plan and EOD lines in their tones at right, the entries as ruled lines (code, title with type and tags, the plan note in Pencil Grey, the EOD note led by a bold `EOD:`, the entry's state InkTag and a green Item completed), a dashed-hairline "No plan for this day." when empty, and "View on the board" at the foot.

### Board Day Sheet
The Board's Day tab is the team's day sheet, printed in this order, with no cards and no count tiles:
- **Header:** the project key in the Project Key cut beside the name (bold 1.25rem), a one-line context in Pencil Grey, the printed tabs at right.
- **Dateline:** Today's calendar leaf laid sideways, the Board's one box (hairline, 4px corners, paper ground, no shadow, nothing boxed inside it): the tear-off edge with its holes spaced across the width; the month and year band in tracked capitals; the Dateline numeral; the weekday in semi-condensed capitals with the Hindi weekday over the ink rule, and a red Holiday or Not a working day line on off-days (numeral and weekday turn red too); the week strip, Monday to Sunday, off-days and holidays in red with holiday names under it, each day a link to that date's board (member and tag filters kept), the board's date ringed and marked `aria-current="date"`; then Plan due (sunrise mark, saffron-ink time) and EOD due (moon, indigo-ink time) in the condensed cut at 1.75rem, and on today's working day the next due time carries a "Next" InkTag in its own ink (saffron for the plan, indigo for the EOD). From `xl` date, week and due times sit in one row in hairline-split columns; below `xl` the week and due times fold under the date.
- **Tally line:** one printed line straight under the leaf (no hairline of its own), closed with it by the 2px ink rule: each count's condensed numeral (1.5rem, 800) leads its label (0.8125rem). Zero counts sit in Pencil Grey; the problem counts (No plan, Missing EOD, Open blockers, Over estimate) turn red, numeral and label, once above zero. The other counts stay ink.
- **Scope:** a lead, a workspace admin or the Super Admin sees the whole team; a plain member's board holds only their own line, sheet, items and blockers, with no member filter.
- **Roster:** under the Team heading and its 2px ink rule, a register of one hairline-ruled line per member in columns Mark · Member · Plan · EOD · Work · Flags, headed by Label Small column heads. Each name links to that member's sheet below; work is the day's item codes in indigo; flags are red InkTags for open blockers and items over estimate and a plain tag for half-day leave.
- **Member sheets:** for each member in roster order, the name (bold 1.125rem), role, plan and EOD InkTags and any half-day leave over a 2px ink rule, Record leave as an outline button at right; then their entries as ruled lines (item code column 4.5rem; title with type, priority, tags and over-estimate InkTags; the plan note in Pencil Grey; the EOD note led by an indigo `EOD:`; the entry's state InkTag and "Marked complete" at right), a dashed hairline "No entries." when empty, and their open blockers with Resolve in place.
- **Ruled panels:** Over estimate and Open blockers, each a bold heading with a red count InkTag, a one-line description, then a list on a 2px ink rule with hairlines between items; an empty panel is a hairline-ruled empty state, not a box.

### Roster Attention Mark (Board signature)
A member line that needs a lead's attention now (no plan after plan-due, no EOD after EOD-due, an open blocker, or work over estimate) carries a calendar-red outlined alert circle (16px) in the roster's leading 1.25rem column, with "Needs attention" for screen readers, and sorts to the top of the roster; the rest follow, each group keeping its alphabetical order. A plan or EOD that came in late shows its red InkTag but is already in, so it neither marks the line nor lifts it. The member sheets below follow the same order.

**The One Mark Rule.** The red alert mark lives only in the roster's leading column, only on lines that need attention now. Nothing else on any screen uses that mark, so it keeps meaning "look here first".

**The Attention-First Rule.** Order a register by need, not by score: lines needing attention first, the rest after, each group alphabetical. Never rank people by their numbers.

### Summary Register
The Summary tab prints the last 30 days like a register's cover: the Board's filter toolbar (member and tags, no date), the range in the condensed cut (800, 2.5rem; the en dash in Pencil Grey) with "Today is counted after …" beside it and, under a tag filter, one Pencil Grey line naming the tags (in ink) and which columns they narrow, then one table on a 2px ink top rule. Column heads are Label Small, right-aligned over right-aligned tabular numbers, set on at most two lines; the header row and the member column stick while scrolling.
- **Sorted column:** its head turns indigo, stands on a 2px indigo rule (the others on a hairline) and shows its direction with a lucide arrow (up ascending, down descending; 12px, 2.5 stroke) drawn at the capitals' height after the head's last line, hidden from screen readers; the `th` carries `aria-sort`. Never a ▲/▼ text glyph. Its values turn bold ink. Every head is a sort button.
- **Sideways-scroll cue:** when the table is wider than its frame, a Pencil Grey line with an arrow ("Scroll sideways for more columns") sits above it and the frame's right edge shows a 1px ink rule, both only while columns remain hidden to the right.
- Rows take a Paper Wash hover; a member's name links to the Day tab at their last planned date, keeping the tag filter. With no rows it prints a Pencil Grey line ("No members match these filters." when filtered).

### Work Items Register
The project's register of work, carried from the Board's day sheet: no grid of filled chips, no progress bars.
- **Header:** the project key in the Project Key cut beside "Work items" (bold 1.25rem), a one-line context in Pencil Grey, the New work item primary at right; then the filter toolbar (Status, Type, Priority, Assignee selects, Created from and Created to dates; tag chips on their own row; Over estimate only; Clear filters as a ghost).
- **Tally line:** the Board's tally, counted from every line the filters keep (on all pages, not only the one on screen): the total, each status present, and Over estimate (red once above zero), on a hairline running into the register's 2px ink rule.
- **Lines:** one hairline-ruled line per item: the item code in indigo (700, 0.8125rem, tabular) linking to its file; the title in Row Title with its tag badges (struck through in Pencil Grey once done or cancelled); Type, Priority and Status as outlined stamps; the assignee (Pencil Grey "Unassigned" when none); days as "1 of 2 days", the worked figure bold and red once over, with the red Over estimate stamp under it; a saffron Not submitted stamp on an item still private to its creator; a Row Menu ("Actions for KEY-n") with Edit and Edit tags (each opening its own dialog) and a red Delete that asks first, each item only for a reader who may use it.
- **Pager:** the shared `Pager` closes the register.
- **Empty:** a dashed hairline box with an inbox icon, "No work items" and one line of why (worded for a filtered list, with a link to clear the filters).

### Work Item File (signature)
An item's page is its register line opened into a file. The printed item code is the signature: on the list it leads every line in indigo; here it is the heading's numeral.
- **Heading:** the code in the File Code cut, heavy condensed indigo, the page's single focal point, with the title beside it in the same `h1` (Pencil Grey once closed); under them the stamps (status, type, priority, Over estimate, Not submitted) and the byline "Reported by … · Assigned to …" in Pencil Grey; the actions at right (Edit, Start or Mark done in indigo, Cancel and Delete asking first); all closed by a 2px ink rule.
- **Sections:** Description, Blockers (with a red open count and Raise blocker), Daily log and Notes in the main column; Details (assignee select, then Reporter, Type and Priority as hairline-ruled lines, High printed in red), Estimate and Tags in the side column. Each is a Title heading with its action at right on a 2px ink rule, no box.
- **Estimate:** printed numerals instead of a bar: the days worked in the condensed cut (3rem, red once over) beside "of N days worked", then "N days left" in Pencil Grey or the red Over estimate stamp, then Original and Current estimate as ruled lines.
- **Daily log:** a ruled register (Date · Member · Today's note · EOD status · EOD note · Completed) whose EOD status is an InkTag in the Board's tones (Done green, Partial saffron, Not done red, Planned plain); on a phone each line stacks, each note led by its column's name.
- **Tags:** the tag badges, with an "Edit tags" toggle at right that swaps in the tag input and saves each change. The Edit dialog (`WorkItemEditDialog`, shared with the list's row menu) also carries a Tags field, saved with the rest on Save.
- **Notes:** the add-note form on paper (note, Kind select, Add note at right), then the notes newest first, each with its kind as an InkTag (overrun saffron, re-estimate indigo, the rest plain).

### Register (settings, Admin, My leave)
Every settings tab, `/admin` (Workspaces, Workspace admins, Super Admins, each with its add form) and `/leave` is a ruled register and the form that adds to it, printed on the same paper; `/profile` is one ruled form (name, with the email read-only). No cards.
- **Ruled section:** a Title heading and a one-line description in Pencil Grey stand on a 2px ink rule (`RuledSection`); the register or form follows directly below.
- **Register:** a table whose first and last columns sit flush with the rule, Label Small column heads on no fill, hairlines between rows; an empty register is a dashed hairline under the rule with an icon and one line, not a box. Status is Pencil Grey text (Active) or an InkTag (Deactivated red; roles plain, Admin in ink).
- **Create form:** its own ruled section below the register: fields on paper in a grid that reads across at desktop and stacks on a phone, sub-groups split by a hairline, then `FormClose`: the form's error at left and the one indigo primary closing the section at right.
- **Calendar red:** holiday dates and full-day leave dates print in calendar red, as off-days do on the leaf; half-day leave and past leave stay ink or Pencil Grey.

### Row Menu
A register row's occasional actions (reset password, rename, archive, reactivate, demote, deactivate, remove, delete) fold into one quiet 28px ghost icon button, an ellipsis in Pencil Grey (ink on hover or while open), named "Actions for <name>" ("More actions for <name>" where the row keeps other actions inline, as Today's entries do). The same menu ends a Work items line, holding Edit, Edit tags and Delete as the reader may use them, and a Today entry when the reader may delete the item, holding only Delete work item; every work item delete asks through the one shared `DeleteWorkItem` confirm ("Delete KEY-n?", the same description of what deleting does on the list, Today and the item's file). It opens a real dropdown menu aligned to the row's end: each item led by its icon; destructive items in red ink with a faint red focus wash, set apart by a separator when the menu also holds quiet ones. An item that needs confirming opens the row's own controlled `ConfirmAction` dialog, which lives outside the menu so it stays open once the menu closes; the trigger spins while an action runs. A row with a single job keeps that job inline instead (Holidays and My leave: a red text Remove that asks first).

**The Fold-It-Away Rule.** A register row shows its content, not its controls: occasional actions live in the Row Menu, destructive ones in red ink inside it, and only a row's single job may stay inline.

### Pager
A paged register (Work items, Settings › Users) closes with one quiet line (`components/pager`), shown whenever the list has rows: at left "Showing 1–10 of 42" in Pencil Grey tabular figures and a "Rows per page" native select (10, 25, 50; 10 by default, kept in `?size=`), at right Previous and Next as small outline buttons with chevrons around "Page 1 of 5" in Pencil Grey. An unavailable side stays printed at half strength. The links keep every other filter in the URL; changing the size starts again at page 1, with a spinner beside the select while the page loads.

### Working-Week Strip (signature)
In the Schedule and New workspace forms the seven working days print like the leaf's week strip: a grid of seven between two hairlines, each day's name in tracked capitals (600, 0.6875rem) over a real indigo checkbox. A day left unticked is an off-day, so its name turns calendar red, ink only, exactly as it would read on the wall calendar; a Pencil Grey line under the strip says so.

### Dialogs
Create, edit and confirm dialogs sit on the floating layer. Their footer is flat paper like the body, set off by a hairline top rule, with the actions at right (stacked on a phone). No grey footer wash.
- **Confirm (`ConfirmAction`):** the title is a question naming the thing ("Deactivate Asha?", "Delete WEB-3?"), the description says what will happen; Cancel (outline) then the confirm button naming the action, red-outlined Destructive for a delete or take-away. It stays open with the confirm's spinner, and Cancel disabled, until the action settles. Every destructive or hard-to-undo action asks through it; easy-to-undo ones (Remove from today's plan) do not ask. Drop on a suggestion asks too (user's call, 2026-12-08).
- **Edit dialogs:** Edit work item (title, description, type, priority, tags; saved together on Save) and "Tags for KEY-n" (each change saves at once; Done closes it) open from the Work items row menu as their own dialogs, outside the menu; the error shows as `FormError` above the footer.
- **Two-step:** Today's + New work item, once the plan is submitted, turns into a second step in place after creating ("KEY-n created", then "Not now" or the indigo "Add to plan & submit") rather than opening another dialog.

### Toasts
Saves report through `useAction`: a Sonner toast at top right with a close button. A failure always toasts and also stays on screen as the form's or row's inline error; a success toasts only when it names something worth confirming, in a short past-tense line ("Work item deleted", "Order saved", "Removed from today's plan"). The button's spinner and the app bar's progress line carry the in-flight state; toasts never do.

## Do's and Don'ts

### Do:
- **Do** keep the light ground pure white (`background`) and the dark ground night ink (`dark-background`).
- **Do** give each ink its job: saffron for morning and plan, indigo for evening, EOD, primary actions and the app bar, red for off-days and trouble.
- **Do** set dates, times, project keys and the code heading an item's file in Archivo's heavy condensed cut (`wdth` 62, 800 to 900) with tabular numerals, over a 2px ink rule where they head a section.
- **Do** mark status with hairline-outlined InkTags and coloured text.
- **Do** structure content as ruled tables with hairlines between rows.
- **Do** keep the Hindi weekday on the leaf, set in Hind.
- **Do** build any new screen from this world, as every screen now is (Today, the Board, Work items, Settings, Admin, My leave, Login): indigo bar, ruled tables, InkTags, condensed numerals.
- **Do** print a screen's counts as one tally line, each condensed numeral leading its label, problem counts in red only once above zero.
- **Do** list what needs attention first, as the Board's roster does, and mark it in red ink only.
- **Do** use the shared UI pieces (`useAction` toasts, `Button loading`, `ConfirmAction` (and `DeleteWorkItem` for every work item delete), `PasswordInput`, real dropdown menus, `RuledSection` and `FormClose`, `RowMenu`, `FormError`, `LeafHead` and `LeafEdge`, `BackButton`, `PageHeadingSkeleton` and `RegisterSkeleton`).
- **Do** fold a register row's occasional actions into its Row Menu, destructive ones in red ink; keep inline only a row's single job.
- **Do** print a create form as a ruled section under its register: heading on a 2px ink rule, fields on paper, the one indigo primary closing it at right.
- **Do** print a leaf's edge from `LeafEdge` (every leaf) and an upright leaf's head from `LeafHead` (Today, sign-in), and let a screen carry at most one leaf, its only box.
- **Do** print days against the estimate as numerals ("1 of 2 days", the worked figure red once over).

### Don't:
- **Don't** fill a status tile, badge or block with red (or any status colour) on paper; red is ink and hairline only.
- **Don't** tint the paper cream or warm.
- **Don't** nest cards in cards, or wrap tables in cards.
- **Don't** use gradients, anywhere.
- **Don't** put an eyebrow (a small tracked uppercase label) above a heading; the tracked capitals are the heading.
- **Don't** add playful or gamified touches: streaks, confetti, badges for posting, mascots.
- **Don't** draw rays on the sunrise mark; it must never read as a sunburst emblem.
- **Don't** animate anything except the leaf-stamp settle and the app bar's progress line, and never without the reduced-motion guard.
- **Don't** shadow content on the page; shadows belong to floating menus and popovers only.
- **Don't** set body text or buttons in the condensed cut.
- **Don't** use the roster's red alert mark anywhere but the roster's leading column; it is the Board's signature.
- **Don't** print counts as tiles, cards or a ranking; the Board is a team sheet, not a scorecard.
- **Don't** box or fill a tab; tabs are text on an underline.
- **Don't** box a create form or a section in a card; rule it.
- **Don't** line a register row with outline buttons for its occasional actions.
- **Don't** stand a progress bar in for days worked against an estimate.
- **Don't** make schedule claims on a leaf that cannot know the reader's schedule (the sign-in leaf has no due times and no off-day red).
- **Don't** draw a sort direction as a ▲/▼ text glyph; use the arrow icon and `aria-sort`.
- **Don't** wash a dialog footer grey; it is paper under a hairline.
