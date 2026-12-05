# Surface brief: Project board (`/w/[ws]/p/[key]/board`)

Mode: Operate. Inherits the Calendar Leaf world in DESIGN.md; this brief only holds what is true of the Board.

- **Who and when:** project leads (and members, with their existing visibility) through the day: morning, who planned and who is late; evening, who sent their EOD; always, what is blocked.
- **Job:** in about five seconds know who is on track, who is not, and what is blocked, without opening anything.
- **Proof:** the real plan/EOD states, entries, EOD notes, blockers and over-estimate items `getBoardDay` returns; no invented metrics.
- **Untouched:** filters (date, member, tags), Record/Remove leave, Resolve, Summary sorting, wording, permissions, data. Only read-only calendar facts (working day, holiday name, due times) were added to the query.
- **Anti-goals:** dashboard tiles, gradients, filled red, leaderboard or ranking feel, surveillance tone. A team sheet, not a scorecard.
- **Brief deviation (recorded):** the brief's "each line expands" became "each roster line links to that member's sheet below, always open", because leads (and the e2e suite) need entry titles and EOD notes visible without a click.

## Direction contract

THESIS: The Board is the team's day sheet: one printed dateline, then a roster a lead reads top to bottom like a register, problems first. It refuses the dashboard grid of count tiles and the stack of cards per person.

OWN-WORLD: Calendar Leaf. White paper, near-black ink; red only as ink (no plan, missing EOD, late, blocker, over estimate), with a red alert mark in the roster's leading column on lines that need attention; saffron for the plan and its due time, indigo for the EOD and item codes; Archivo condensed numerals for the date and the tally; outlined InkTags; 2px ink rules under headings, hairlines between rows.

STORY: The lead sees the date and what is due next, reads the tally, scans the roster where anyone needing attention is listed first, jumps to that person's sheet for entries and notes, and acts (Resolve, Record leave) in place.

FIRST VIEWPORT: Project title with Day/Summary tabs; the filter row as a plain toolbar; the dateline: the day numeral in heavy condensed type (~6rem, red on an off-day), month, weekday in English and Hindi, holiday/non-working line, plan-due (saffron) and EOD-due (indigo) times with the next one marked; one printed tally line (condensed numerals inline with their labels, problem counts in red) closed by a 2px rule; then the roster's first lines (Member · Plan · EOD · Today's work · Flags).

FORM: Team day sheet (printed register), the user's pick; seed: none (pinned) "Team day sheet (Recommended)" with "Day and Summary tabs".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Signature: the roster's attention mark. A member line that needs attention (no plan, missing EOD, an open blocker, or work over estimate) carries a calendar-red alert mark in the leading column and sorts to the top; nothing else on the page uses that mark.
