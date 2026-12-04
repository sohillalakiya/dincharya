import { describe, expect, test } from "vitest";
import { summarizeNotification } from "@/lib/notifications";

const ctx = { projectId: "p1", projectKey: "WEB", projectName: "Website", wsSlug: "web-team", date: "2026-12-02" };

describe("summarizeNotification", () => {
  test("plan_missing counts the members", () => {
    expect(summarizeNotification("plan_missing", { ...ctx, members: [{ userId: "a", name: "A" }] })).toBe(
      "WEB: 1 member has no plan for 2026-12-02",
    );
    expect(
      summarizeNotification("plan_missing", {
        ...ctx,
        members: [
          { userId: "a", name: "A" },
          { userId: "b", name: "B" },
        ],
      }),
    ).toBe("WEB: 2 members have no plan for 2026-12-02");
  });

  test("plan_reminder and eod_digest name the project and date", () => {
    expect(summarizeNotification("plan_reminder", ctx)).toBe("WEB: submit your plan for 2026-12-02");
    expect(summarizeNotification("eod_digest", ctx)).toBe("WEB: end-of-day digest for 2026-12-02");
  });

  test("work item types name the item, with its title when known", () => {
    const payload = { workItemId: "w", projectKey: "WEB", number: 7 };
    expect(summarizeNotification("blocker_raised", payload, "Fix login")).toBe("Blocker raised on WEB-7 Fix login");
    expect(summarizeNotification("blocker_resolved", payload)).toBe("Blocker resolved on WEB-7");
    expect(summarizeNotification("work_item_noted", payload, "Fix login")).toBe("New note on WEB-7 Fix login");
  });

  test("an unknown type still gives a line", () => {
    expect(summarizeNotification("something_else", {})).toBe("Notification");
  });
});
