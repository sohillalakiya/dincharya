// The settings registers are ruled paper (DESIGN.md, "The Ruled Table Rule"): no card around them, the
// section heading stands on a 2px ink rule (see `RuledSection`), hairlines between rows, small bold caps
// for column heads on no fill.

/** A register table: its first and last columns sit flush with the section's rule, as printed. */
export const RULED_TABLE = "[&_td:first-child]:pl-0 [&_td:last-child]:pr-0 [&_th:first-child]:pl-0 [&_th:last-child]:pr-0";

/** A column head. */
export const RULED_HEAD = "text-[0.6875rem] font-bold tracking-[0.12em] text-muted-foreground uppercase [word-spacing:0.2em]";

/** An empty register: a dashed hairline under the section's rule, not a box. */
export const RULED_EMPTY = "rounded-none border-b py-10";
