import { describe, expect, test } from "vitest";
import { excerpt, notificationDetail, summarizeNotification } from "@/lib/notifications";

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

  test("work item types name who acted and the item, with the title saved when it was sent (D3)", () => {
    const item = { workItemId: "w", projectKey: "WEB", number: 7, title: "Fix login" };
    expect(summarizeNotification("blocker_raised", { ...item, actorName: "Asha", excerpt: "Waiting on API keys" })).toBe(
      "Asha raised a blocker on WEB-7 Fix login",
    );
    expect(summarizeNotification("blocker_resolved", { ...item, actorName: "Leo" })).toBe("Leo resolved the blocker on WEB-7 Fix login");
    expect(summarizeNotification("work_item_assigned", { ...item, actorName: "Leo" })).toBe("Leo assigned you WEB-7 Fix login");
    expect(summarizeNotification("work_item_noted", { ...item, actorName: "Asha", noteKind: "comment" })).toBe(
      "Asha commented on WEB-7 Fix login",
    );
    expect(summarizeNotification("work_item_noted", { ...item, actorName: "Asha", noteKind: "progress" })).toBe(
      "Asha added a progress note on WEB-7 Fix login",
    );
    expect(summarizeNotification("work_item_noted", { ...item, actorName: "Asha", noteKind: "re_estimate" })).toBe(
      "Asha re-estimated WEB-7 Fix login",
    );
  });

  test("a notification sent before the details were saved names only the item's key and number", () => {
    const legacy = { workItemId: "w", projectKey: "WEB", number: 7 };
    expect(summarizeNotification("blocker_raised", legacy)).toBe("Blocker raised on WEB-7");
    expect(summarizeNotification("blocker_resolved", legacy)).toBe("Blocker resolved on WEB-7");
    expect(summarizeNotification("work_item_assigned", legacy)).toBe("Assigned to you: WEB-7");
    expect(summarizeNotification("work_item_noted", legacy)).toBe("New note on WEB-7");
    expect(notificationDetail("blocker_raised", legacy)).toBeNull();
  });

  test("the detail line is the blocker text or note excerpt, and only for those types", () => {
    expect(notificationDetail("blocker_raised", { excerpt: "Waiting on API keys" })).toBe("Waiting on API keys");
    expect(notificationDetail("work_item_noted", { excerpt: "Half done" })).toBe("Half done");
    expect(notificationDetail("blocker_resolved", { excerpt: "x" })).toBeNull();
    expect(notificationDetail("plan_reminder", ctx)).toBeNull();
  });

  test("excerpt flattens whitespace and cuts long text with an ellipsis", () => {
    expect(excerpt("  one\n\ntwo   three ")).toBe("one two three");
    const long = "a".repeat(200);
    expect(excerpt(long)).toHaveLength(140);
    expect(excerpt(long).endsWith("…")).toBe(true);
  });

  test("an unknown type still gives a line", () => {
    expect(summarizeNotification("something_else", {})).toBe("Notification");
  });
});
