# Surface brief: Work items (`/w/[ws]/p/[key]/work-items` and `/w/[ws]/p/[key]/work-items/[number]`)

Mode: Operate. Inherits the Calendar Leaf world in DESIGN.md; this brief only holds what is true of the project's work items list and an item's detail page.

- **Who and when:** members, leads and workspace admins at the desk: a lead scanning what is open, in progress and over estimate before or after the Board; a member opening an item from Today or the Board to read its history, re-estimate it, raise a blocker or leave a note.
- **Job:** the list is the project's register of work: find an item in seconds and see its state, owner and how its days stand against the estimate. The detail page is one item's file: what it is, where it stands, and every action on it within reach.
- **Proof:** the real rows `listWorkItems` returns (type, priority, status, assignee, estimate, days worked, over estimate, tags) and `getWorkItemDetail` (description, blockers, daily log, notes, estimates); counts on the list's tally line are counted from the rows on screen. No query changes, no invented metrics.
- **Untouched:** every filter (type, status, priority, assignee, tags, over estimate only, clear), the create dialog and its fields, Edit / Start / Mark done / Reopen / Cancel / Un-cancel / Delete, assignee quick-change, Re-estimate, Raise blocker / Resolve, Edit tags, Add note / Delete note, permissions, wording of every label and message, data.
- **Anti-goals:** a grey issue-tracker grid of filled chips; a progress bar standing in for numbers; filled red anywhere; stat tiles; cards around tables or sections.

## Direction contract

THESIS: Work items is the project's register: one ruled line per item, its code printed in indigo, its stamps outlined in ink, its days counted as "1 of 2 days"; an item's page is that line opened up into a file headed by its code in the heavy condensed cut. It refuses the issue-tracker look of filled pills and progress bars.

OWN-WORLD: Calendar Leaf. White paper (night ink in dark); the project key and item code in Archivo's heavy condensed cut; item codes in indigo ink; outlined InkTags (in progress indigo, done green, cancelled plain and struck, high red, medium saffron, low plain, over estimate red); 2px ink rules under headings, hairlines between lines; red only as ink.

STORY: The lead opens Work items, reads the project key and the tally (how many open, in progress, over estimate), narrows the register with the toolbar, scans lines where the code, title, stamps, owner and days sit in the same columns every time, and opens one. On the item's page the code and title print as the heading with its stamps and actions beside it; the side column says who owns it and prints its days against the estimate; the main column carries the description, blockers, daily log and notes on ruled paper.

FIRST VIEWPORT: List: the heading (WEB in the Project Key cut beside "Work items") with New work item at right; the filter toolbar (labelled Type, Status, Priority, Assignee selects, tag chips, Over estimate only, Clear filters); the tally line on a hairline closed by the register's 2px ink rule; the first register lines. Detail: the item code in heavy condensed indigo beside the title, the stamps and byline under it, the actions at right, a 2px ink rule; then Description and Details side by side, with the Estimate's printed numerals in view at 1440.

FORM: Project register (list) and item file (detail), carried from the Board's day sheet; seed: none (pinned) "spwn multiple agent for this and finish these alll"

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

Signature: the printed item code. On the list it leads every line in indigo; on the item's page it is the heading's numeral, set in the same heavy condensed cut as the Board's project key, so an item reads like an entry in a ledger, not a ticket.
