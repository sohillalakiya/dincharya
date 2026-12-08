import { describe, expect, test } from "vitest";
import { createAndPlanWorkItemActionSchema } from "@/lib/validation/day-plans";
import { createWorkItemActionSchema } from "@/server/services/work-items";

const FIELDS = { projectId: "p1", type: "task", title: "Title", description: "Description", estimateDays: 1 } as const;

// Tags are required when creating a work item from either form (user's call, 2026-12-08).
describe.each([
  ["createWorkItemActionSchema", (tags?: string[]) => createWorkItemActionSchema.safeParse({ ...FIELDS, source: "list", tags })],
  ["createAndPlanWorkItemActionSchema", (tags?: string[]) => createAndPlanWorkItemActionSchema.safeParse({ ...FIELDS, tags })],
])("%s", (_, parse) => {
  test.each([
    ["missing", undefined],
    ["empty", []],
    ["only blank names", ["  ", ""]],
  ])("tags %s fails", (_, tags) => {
    const result = parse(tags);
    expect(result.success).toBe(false);
  });

  test("blank names give 'Add at least one tag' on the tags field", () => {
    const result = parse([" "]);
    expect(result.error?.issues[0]).toMatchObject({ path: ["tags"], message: "Add at least one tag" });
  });

  test("one tag passes", () => {
    expect(parse(["ui"]).success).toBe(true);
  });
});
