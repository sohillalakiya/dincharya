import { describe, expect, test } from "vitest";
import { eodLine } from "@/components/today/day-leaf";
import type { DayPlanSummary, TodayProjectView, TodayWorkspaceView } from "@/server/queries/today";

const ws: TodayWorkspaceView["workspace"] = {
  id: "ws",
  name: "Web",
  slug: "web",
  timezone: "Asia/Kolkata",
  date: "2026-12-02",
  today: "2026-12-02",
  planDue: new Date("2026-12-02T05:00:00Z"),
  eodDue: new Date("2026-12-02T13:30:00Z"),
  isWorkingDay: true,
  holidayName: null,
  leave: null,
  week: [],
};

function project(dayPlan: Partial<DayPlanSummary>): TodayProjectView {
  return {
    project: { id: "p", name: "Website", key: "WEB" },
    dayPlan: {
      id: "dp",
      noWork: false,
      planSubmittedAt: new Date("2026-12-02T04:00:00Z"),
      eodSubmittedAt: null,
      latePlan: false,
      lateEod: false,
      ...dayPlan,
    },
    entries: [],
    suggestions: [],
    myOpenItems: { items: [], total: 0 },
    assignedToMe: [],
    assignedByMe: [],
    members: [],
    yesterday: null,
  };
}

describe("eodLine on today (D2)", () => {
  const now = new Date("2026-12-02T14:00:00Z");

  test("an EOD sent after EOD-due reads 'Sent <time> · late' in red", () => {
    const line = eodLine(project({ eodSubmittedAt: new Date("2026-12-02T13:40:00Z"), lateEod: true }), ws, now);
    expect(line).toEqual({ text: "Sent 7:10 PM · late", tone: "red", done: true });
  });

  test("an EOD sent on time reads 'Sent <time>'", () => {
    const line = eodLine(project({ eodSubmittedAt: new Date("2026-12-02T12:40:00Z") }), ws, now);
    expect(line).toEqual({ text: "Sent 6:10 PM", tone: "success", done: true });
  });
});
