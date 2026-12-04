import { describe, expect, test } from "vitest";
import { buildDigest } from "@/server/scheduler/digest";

const empty = { noPlan: [], missingEod: [], unfinished: [], openBlockers: [], overEstimate: [] };

const blocker = {
  blockerId: "b1",
  workItemId: "w1",
  number: 4,
  title: "Fix login",
  description: "Waiting on API access",
  raisedByName: "Asha",
  raisedOn: "2026-12-01",
};

describe("buildDigest", () => {
  test("all sections empty gives null", () => {
    expect(buildDigest(empty)).toBeNull();
  });

  test("one open blocker gives a payload with that section only", () => {
    expect(buildDigest({ ...empty, openBlockers: [blocker] })).toEqual({ openBlockers: [blocker] });
  });

  test("'no plan' and 'missing EOD' are separate keys", () => {
    const digest = buildDigest({
      ...empty,
      noPlan: [{ userId: "ravi", name: "Ravi" }],
      missingEod: [{ userId: "asha", name: "Asha" }],
    });
    expect(digest).toEqual({
      noPlan: [{ userId: "ravi", name: "Ravi" }],
      missingEod: [{ userId: "asha", name: "Asha" }],
    });
  });

  test("every non-empty section is kept", () => {
    const digest = buildDigest({
      noPlan: [{ userId: "ravi", name: "Ravi" }],
      missingEod: [{ userId: "asha", name: "Asha" }],
      unfinished: [
        { userId: "leo", name: "Leo", workItemId: "w2", number: 5, title: "Export", status: "partial", eodNote: "Half done" },
      ],
      openBlockers: [blocker],
      overEstimate: [
        {
          workItemId: "w3",
          number: 3,
          title: "Old bug",
          originalEstimateDays: 1,
          estimateDays: 1,
          daysWorked: 3,
          latestOverrunReason: "Harder than expected",
        },
      ],
    });
    expect(Object.keys(digest ?? {}).sort()).toEqual(["missingEod", "noPlan", "openBlockers", "overEstimate", "unfinished"]);
  });
});
