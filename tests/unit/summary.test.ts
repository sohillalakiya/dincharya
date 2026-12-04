import { describe, expect, test } from "vitest";
import { computeMemberSummary, summaryDates, type SummaryDateInfo, type SummaryInput } from "@/server/board/summary";
import type { WsClock } from "@/server/time";

const ws: WsClock = {
  timezone: "Asia/Kolkata",
  workingDays: [1, 2, 3, 4, 5],
  planDueTime: "10:30",
  eodDueTime: "19:00",
};

const HOLIDAYS = new Set(["2026-11-27"]);

const JOINED_NOV_9 = new Date("2026-11-09T04:00:00Z"); // 09:30 IST, local date 2026-11-09

function baseInput(overrides: Partial<SummaryInput>): SummaryInput {
  return {
    userId: "u1",
    name: "Asha",
    membership: { joinedAt: JOINED_NOV_9, removedAt: null },
    ws,
    dates: [],
    leaveByDate: new Map(),
    plansByDate: new Map(),
    entries: [],
    completedAt: [],
    overrunNoteCreatedAt: [],
    blockersRaisedOn: [],
    ...overrides,
  };
}

function submittedPlan(at: string, opts: { noWork?: boolean; late?: boolean; eodSubmittedAt?: string; lateEod?: boolean } = {}) {
  return {
    noWork: opts.noWork ?? false,
    planSubmittedAt: new Date(at),
    eodSubmittedAt: opts.eodSubmittedAt ? new Date(opts.eodSubmittedAt) : null,
    latePlan: opts.late ?? false,
    lateEod: opts.lateEod ?? false,
  };
}

describe("computeMemberSummary — the brief's 30-day scenario", () => {
  // Joined Monday 2026-11-09 (removes Nov 3-6), holiday 2026-11-27, full-day leave 2026-11-18,
  // half-day leave 2026-11-19 (still expected). Range 2026-11-03..2026-12-02 has 22 working days
  // before exclusions; 22 - 4 (pre-join) - 1 (holiday) - 1 (full leave) = 16 expected days once
  // today (2026-12-02, a Wednesday) is included.
  const leaveByDate = new Map<string, "full" | "am" | "pm" | null>([
    ["2026-11-18", "full"],
    ["2026-11-19", "am"],
  ]);

  // 16 expected days: Nov 9,10,11,12,13,16,17,19,20,23,24,25,26,30,Dec1,Dec2.
  // 12 on-time (10 normal submissions + 2 no_work), 2 late, 2 missing (no plan at all).
  // EODs: of the 12 non-no_work submitted plans, every `eodSubmittedAt` is null (missing) except
  // Nov 9, which is given a late EOD below — so 1 late, 11 missing (the 2 no_work days need no EOD).
  const plansByDate = new Map<string, ReturnType<typeof submittedPlan>>([
    ["2026-11-09", submittedPlan("2026-11-09T04:00:00Z", { eodSubmittedAt: "2026-11-09T14:00:00Z", lateEod: true })],
    ["2026-11-10", submittedPlan("2026-11-10T04:00:00Z")],
    ["2026-11-11", submittedPlan("2026-11-11T04:00:00Z")],
    ["2026-11-12", submittedPlan("2026-11-12T04:00:00Z")],
    ["2026-11-13", submittedPlan("2026-11-13T04:00:00Z")],
    ["2026-11-16", submittedPlan("2026-11-16T04:00:00Z")],
    ["2026-11-17", submittedPlan("2026-11-17T04:00:00Z")],
    ["2026-11-19", submittedPlan("2026-11-19T04:00:00Z")], // half-day leave, still submitted on time
    ["2026-11-20", submittedPlan("2026-11-20T04:00:00Z")],
    ["2026-11-23", submittedPlan("2026-11-23T04:00:00Z")],
    ["2026-11-24", submittedPlan("2026-11-24T04:00:00Z", { noWork: true })],
    ["2026-11-25", submittedPlan("2026-11-25T04:00:00Z", { noWork: true })],
    ["2026-11-26", submittedPlan("2026-11-26T04:00:00Z", { late: true })],
    ["2026-11-30", submittedPlan("2026-11-30T04:00:00Z", { late: true })],
    // Dec 1 and Dec 2: no day_plans row at all — missing.
  ]);

  test("now after EOD-due (2026-12-02T13:31:00Z): 16 expected days, 12 on time (75%), 2 late, 2 missing", () => {
    const now = new Date("2026-12-02T13:31:00Z");
    const dates = summaryDates(ws, HOLIDAYS, now);

    // Pins the 22-working-day base count (before the Nov 27 holiday flips one `isWorkingDay` false).
    expect(dates.filter((d) => d.isWorkingDay).length + 1).toBe(22);

    const row = computeMemberSummary(baseInput({ dates, leaveByDate, plansByDate }));

    expect(row.expectedDays).toBe(16);
    expect(row.plansOnTime).toBe(12);
    expect(row.onTimePercent).toBe(75);
    expect(row.latePlans).toBe(2);
    expect(row.missingPlans).toBe(2);
    expect(row.lateEods).toBe(1);
    expect(row.missingEods).toBe(11);
  });

  test("now before EOD-due (2026-12-02T12:00:00Z): today drops out, 15 expected days", () => {
    const now = new Date("2026-12-02T12:00:00Z");
    const dates = summaryDates(ws, HOLIDAYS, now); // today excluded from the effective range

    const row = computeMemberSummary(baseInput({ dates, leaveByDate, plansByDate }));

    expect(row.expectedDays).toBe(15);
  });
});

describe("computeMemberSummary — plan and EOD rules", () => {
  test("a no_work day counts as an on-time plan, not late or missing", () => {
    const dates: SummaryDateInfo[] = [
      { date: "2026-11-09", isWorkingDay: true, pastPlanDue: true, pastEodDue: true, locked: true },
    ];
    const row = computeMemberSummary(
      baseInput({
        dates,
        plansByDate: new Map([["2026-11-09", submittedPlan("2026-11-09T04:00:00Z", { noWork: true })]]),
      }),
    );

    expect(row.expectedDays).toBe(1);
    expect(row.plansOnTime).toBe(1);
    expect(row.latePlans).toBe(0);
    expect(row.missingPlans).toBe(0);
    expect(row.missingEods).toBe(0); // no_work never needs an EOD
  });

  test("a submitted plan with no EOD counts as a missing EOD; a plan never submitted does not", () => {
    const dates: SummaryDateInfo[] = [
      { date: "2026-11-09", isWorkingDay: true, pastPlanDue: true, pastEodDue: true, locked: true }, // submitted, no EOD
      { date: "2026-11-10", isWorkingDay: true, pastPlanDue: true, pastEodDue: true, locked: true }, // no plan at all
    ];
    const row = computeMemberSummary(
      baseInput({
        dates,
        plansByDate: new Map([["2026-11-09", submittedPlan("2026-11-09T04:00:00Z")]]),
      }),
    );

    expect(row.missingPlans).toBe(1); // 2026-11-10
    expect(row.missingEods).toBe(1); // 2026-11-09 only
    expect(row.plansOnTime).toBe(1); // 2026-11-09
  });
});

describe("computeMemberSummary — entries done/partial/not done", () => {
  test("a planned entry on a locked day counts as not done; an unlocked still-planned entry is not counted at all", () => {
    const dates: SummaryDateInfo[] = [
      { date: "2026-11-09", isWorkingDay: true, pastPlanDue: true, pastEodDue: true, locked: true },
      { date: "2026-12-02", isWorkingDay: true, pastPlanDue: true, pastEodDue: true, locked: false },
    ];
    const row = computeMemberSummary(
      baseInput({
        dates,
        entries: [
          { status: "planned", date: "2026-11-09" }, // locked -> not done
          { status: "done", date: "2026-11-09" },
          { status: "partial", date: "2026-11-09" },
          { status: "planned", date: "2026-12-02" }, // unlocked, still in progress -> not counted
        ],
      }),
    );

    expect(row.entriesDone).toBe(1);
    expect(row.entriesPartial).toBe(1);
    expect(row.entriesNotDone).toBe(1);
  });
});

describe("computeMemberSummary — completed items, overruns, blockers (range filtering)", () => {
  test("only timestamps/dates whose local date falls within the given date range are counted", () => {
    const dates: SummaryDateInfo[] = [
      { date: "2026-11-09", isWorkingDay: true, pastPlanDue: true, pastEodDue: true, locked: true },
      { date: "2026-11-10", isWorkingDay: true, pastPlanDue: true, pastEodDue: true, locked: true },
    ];
    const row = computeMemberSummary(
      baseInput({
        dates,
        completedAt: [new Date("2026-11-09T06:00:00Z"), new Date("2026-10-01T06:00:00Z")],
        overrunNoteCreatedAt: [new Date("2026-11-10T06:00:00Z"), new Date("2026-12-15T06:00:00Z")],
        blockersRaisedOn: ["2026-11-09", "2026-12-25"],
      }),
    );

    expect(row.workItemsCompleted).toBe(1);
    expect(row.overruns).toBe(1);
    expect(row.blockersRaised).toBe(1);
  });
});

describe("computeMemberSummary — zero expected days", () => {
  test("onTimePercent is null when expectedDays is 0 (the UI renders '-')", () => {
    const row = computeMemberSummary(baseInput({ dates: [] }));

    expect(row.expectedDays).toBe(0);
    expect(row.onTimePercent).toBeNull();
    expect(row.plansOnTime).toBe(0);
  });
});

describe("computeMemberSummary — lastPlanDate", () => {
  test("is the chronologically latest plansByDate key, even when inserted out of date order", () => {
    const plansByDate = new Map<string, ReturnType<typeof submittedPlan>>([
      ["2026-11-20", submittedPlan("2026-11-20T04:00:00Z")],
      ["2026-11-09", submittedPlan("2026-11-09T04:00:00Z")],
      ["2026-12-02", submittedPlan("2026-12-02T04:00:00Z")],
      ["2026-11-30", submittedPlan("2026-11-30T04:00:00Z")],
    ]);
    const row = computeMemberSummary(baseInput({ plansByDate }));

    expect(row.lastPlanDate).toBe("2026-12-02");
  });

  test("is null when plansByDate is empty", () => {
    const row = computeMemberSummary(baseInput({ plansByDate: new Map() }));

    expect(row.lastPlanDate).toBeNull();
  });
});
