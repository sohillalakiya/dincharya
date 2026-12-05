# Surface brief: Project board (`/w/[ws]/p/[key]/board`)

Mode: Operate. Inherits the Calendar Leaf world in DESIGN.md; this brief only holds what is true of the Board.

- **Who and when:** project leads (and members, with their existing visibility) through the day: morning, who planned and who is late; evening, who sent their EOD; always, what is blocked.
- **Job:** in about five seconds know who is on track, who is not, and what is blocked, without opening anything.
- **Proof:** the real plan/EOD states, entries, EOD notes, blockers and over-estimate items `getBoardDay` returns; no invented metrics.
- **Untouched:** filters (date, member, tags), Record/Remove leave, Resolve, Summary sorting, wording, permissions, data. Only read-only calendar facts (working day, holiday name, due times, and the date's Mon–Sun week with each day's working-day flag and holiday name) were added to the query.
- **Anti-goals:** dashboard tiles, gradients, filled red, leaderboard or ranking feel, surveillance tone. A team sheet, not a scorecard.
- **Follow-up extras (recorded):** (1) the Summary's sort direction is a lucide arrow at the head's cap height (aria-hidden; `aria-sort` on the th), not a ▲/▼ glyph. (2) The dateline became a horizontal calendar leaf echoing Today's: one bordered leaf (the page's only box; nothing boxed inside it, no shadow, no gradient) holding the tear-off edge, month/year band, numeral and weekday block, week strip and due times; from xl these sit in one row split by hairlines, below xl the week and due times fold under the date. The tally stays outside the leaf, closed by the 2px rule. (3) The week strip (Mon–Sun, off-days and holidays in red, the board's date ringed with `aria-current="date"`) makes each day a link to the board for that date, keeping member and tag params: new navigation of the existing date filter, not a new feature.
- **Brief deviation (recorded):** the brief's "each line expands" became "each roster line links to that member's sheet below, always open", because leads (and the e2e suite) need entry titles and EOD notes visible without a click.

## Direction contract

THESIS: The Board is the team's day sheet: one printed dateline, then a roster a lead reads top to bottom like a register, problems first. It refuses the dashboard grid of count tiles and the stack of cards per person.

OWN-WORLD: Calendar Leaf. White paper, near-black ink; red only as ink (no plan, missing EOD, late, blocker, over estimate), with a red alert mark in the roster's leading column on lines that need attention; saffron for the plan and its due time, indigo for the EOD and item codes; Archivo condensed numerals for the date and the tally; outlined InkTags; 2px ink rules under headings, hairlines between rows.

STORY: The lead sees the date and what is due next, reads the tally, scans the roster where anyone needing attention is listed first, jumps to that person's sheet for entries and notes, and acts (Resolve, Record leave) in place.

FIRST VIEWPORT: Project title with Day/Summary tabs; the filter row as a plain toolbar; the dateline: Today's calendar leaf laid sideways (tear-off edge with two punched holes, month and year in tracked capitals), the day numeral in heavy condensed type (9.5rem from xl, 7 to 8rem below; it out-scales the project key; red on an off-day), weekday in English and Hindi over an ink rule, holiday/non-working line, the week strip, plan-due (saffron) and EOD-due (indigo) times with the next one marked; under the leaf one printed tally line (condensed numerals inline with their labels, problem counts in red) closed by a 2px rule; then the roster's first lines (Member · Plan · EOD · Today's work · Flags).

FORM: Team day sheet (printed register), the user's pick; seed: none (pinned) "Team day sheet (Recommended)" with "Day and Summary tabs".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Signature: the roster's attention mark. A member line that needs attention (no plan, missing EOD, an open blocker, or work over estimate) carries a calendar-red alert mark in the leading column and sorts to the top; nothing else on the page uses that mark.
