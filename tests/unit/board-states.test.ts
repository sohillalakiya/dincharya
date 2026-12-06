import { describe, expect, test } from "vitest";
import { eodState, planState } from "@/server/board/states";

describe("planState", () => {
  test("no_work wins regardless of leave, working day or due time", () => {
    expect(
      planState({
        plan: { noWork: true, planSubmittedAt: new Date("2026-12-01T05:00:00Z"), latePlan: false },
        leavePart: "full",
        isWorkingDay: false,
        pastPlanDue: true,
      }),
    ).toBe("no_work");
  });

  test("submitted, on time", () => {
    expect(
      planState({
        plan: { noWork: false, planSubmittedAt: new Date("2026-12-01T05:00:00Z"), latePlan: false },
        leavePart: null,
        isWorkingDay: true,
        pastPlanDue: true,
      }),
    ).toBe("submitted");
  });

  test("submitted, late", () => {
    expect(
      planState({
        plan: { noWork: false, planSubmittedAt: new Date("2026-12-01T05:00:00Z"), latePlan: true },
        leavePart: null,
        isWorkingDay: true,
        pastPlanDue: true,
      }),
    ).toBe("late");
  });

  test("a real submission wins even on full-day leave", () => {
    expect(
      planState({
        plan: { noWork: false, planSubmittedAt: new Date("2026-12-01T05:00:00Z"), latePlan: false },
        leavePart: "full",
        isWorkingDay: true,
        pastPlanDue: true,
      }),
    ).toBe("submitted");
  });

  test("not_working_day beats full-day leave when neither has a submission", () => {
    expect(
      planState({
        plan: undefined,
        leavePart: "full",
        isWorkingDay: false,
        pastPlanDue: true,
      }),
    ).toBe("not_working_day");
  });

  test("not_working_day with no leave at all", () => {
    expect(
      planState({
        plan: null,
        leavePart: null,
        isWorkingDay: false,
        pastPlanDue: false,
      }),
    ).toBe("not_working_day");
  });

  test("full-day leave wins over no_plan, before plan-due", () => {
    expect(
      planState({
        plan: undefined,
        leavePart: "full",
        isWorkingDay: true,
        pastPlanDue: false,
      }),
    ).toBe("on_leave_full");
  });

  test("full-day leave wins over no_plan, after plan-due", () => {
    expect(
      planState({
        plan: undefined,
        leavePart: "full",
        isWorkingDay: true,
        pastPlanDue: true,
      }),
    ).toBe("on_leave_full");
  });

  test.each(["am", "pm"] as const)(
    "half-day leave (%s) with no plan before plan-due is on_leave_half",
    (part) => {
      expect(
        planState({
          plan: undefined,
          leavePart: part,
          isWorkingDay: true,
          pastPlanDue: false,
        }),
      ).toBe("on_leave_half");
    },
  );

  test.each(["am", "pm"] as const)(
    "half-day leave (%s) with no plan after plan-due is no_plan, not on_leave_half",
    (part) => {
      expect(
        planState({
          plan: undefined,
          leavePart: part,
          isWorkingDay: true,
          pastPlanDue: true,
        }),
      ).toBe("no_plan");
    },
  );

  test("no leave, no plan, before plan-due is not_yet_due", () => {
    expect(
      planState({
        plan: undefined,
        leavePart: null,
        isWorkingDay: true,
        pastPlanDue: false,
      }),
    ).toBe("not_yet_due");
  });

  test("no leave, no plan, after plan-due is no_plan", () => {
    expect(
      planState({
        plan: undefined,
        leavePart: null,
        isWorkingDay: true,
        pastPlanDue: true,
      }),
    ).toBe("no_plan");
  });

  test("a null plan (no day_plans row) behaves the same as undefined", () => {
    expect(
      planState({
        plan: null,
        leavePart: null,
        isWorkingDay: true,
        pastPlanDue: true,
      }),
    ).toBe("no_plan");
  });
});

describe("eodState", () => {
  test("no day plan at all gives null", () => {
    expect(eodState({ plan: undefined, isWorkingDay: true, pastEodDue: true })).toBeNull();
  });

  test("no plan submitted (planSubmittedAt null) gives null, even after EOD-due", () => {
    expect(
      eodState({
        plan: { noWork: false, planSubmittedAt: null, eodSubmittedAt: null, lateEod: false },
        isWorkingDay: true,
        pastEodDue: true,
      }),
    ).toBeNull();
  });

  test("'no work today' gives null, not missing_eod", () => {
    expect(
      eodState({
        plan: {
          noWork: true,
          planSubmittedAt: new Date("2026-12-01T05:00:00Z"),
          eodSubmittedAt: new Date("2026-12-01T05:00:00Z"),
          lateEod: false,
        },
        isWorkingDay: true,
        pastEodDue: true,
      }),
    ).toBeNull();
  });

  test("submitted plan, submitted EOD, on time", () => {
    expect(
      eodState({
        plan: {
          noWork: false,
          planSubmittedAt: new Date("2026-12-01T05:00:00Z"),
          eodSubmittedAt: new Date("2026-12-01T13:00:00Z"),
          lateEod: false,
        },
        isWorkingDay: true,
        pastEodDue: true,
      }),
    ).toBe("submitted");
  });

  test("submitted plan, submitted EOD, late", () => {
    expect(
      eodState({
        plan: {
          noWork: false,
          planSubmittedAt: new Date("2026-12-01T05:00:00Z"),
          eodSubmittedAt: new Date("2026-12-01T13:00:00Z"),
          lateEod: true,
        },
        isWorkingDay: true,
        pastEodDue: true,
      }),
    ).toBe("late");
  });

  test("submitted plan, no EOD yet, before EOD-due is not_yet_due", () => {
    expect(
      eodState({
        plan: { noWork: false, planSubmittedAt: new Date("2026-12-01T05:00:00Z"), eodSubmittedAt: null, lateEod: false },
        isWorkingDay: true,
        pastEodDue: false,
      }),
    ).toBe("not_yet_due");
  });

  test("submitted plan, no EOD, after EOD-due is missing_eod", () => {
    expect(
      eodState({
        plan: { noWork: false, planSubmittedAt: new Date("2026-12-01T05:00:00Z"), eodSubmittedAt: null, lateEod: false },
        isWorkingDay: true,
        pastEodDue: true,
      }),
    ).toBe("missing_eod");
  });
});

describe("non-working days: nothing is due", () => {
  const planned = new Date("2026-12-05T08:00:00Z"); // a Saturday, after plan-due

  test("a plan marked late on a non-working day shows as submitted", () => {
    expect(
      planState({
        plan: { noWork: false, planSubmittedAt: planned, latePlan: true },
        leavePart: null,
        isWorkingDay: false,
        pastPlanDue: true,
      }),
    ).toBe("submitted");
  });

  test("a submitted plan with no EOD on a non-working day shows no EOD state, not missing_eod", () => {
    expect(
      eodState({
        plan: { noWork: false, planSubmittedAt: planned, eodSubmittedAt: null, lateEod: false },
        isWorkingDay: false,
        pastEodDue: true,
      }),
    ).toBeNull();
  });

  test("an EOD marked late on a non-working day shows as submitted", () => {
    expect(
      eodState({
        plan: { noWork: false, planSubmittedAt: planned, eodSubmittedAt: new Date("2026-12-05T15:00:00Z"), lateEod: true },
        isWorkingDay: false,
        pastEodDue: true,
      }),
    ).toBe("submitted");
  });
});
