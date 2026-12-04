import { describe, expect, test } from "vitest";
import {
  createWorkItemSchema,
  reEstimateSchema,
  updateWorkItemSchema,
} from "@/lib/validation/work-items";

const validCreate = {
  projectId: "p1",
  type: "task" as const,
  title: "Fix the thing",
  description: "Details about the thing",
  estimateDays: 2,
};

describe("createWorkItemSchema", () => {
  test("fails without type", () => {
    expect(
      createWorkItemSchema.safeParse({
        projectId: "p1",
        title: "Fix the thing",
        description: "Details about the thing",
        estimateDays: 2,
      }).success,
    ).toBe(false);
  });

  test("fails without description", () => {
    expect(
      createWorkItemSchema.safeParse({
        projectId: "p1",
        type: "task",
        title: "Fix the thing",
        estimateDays: 2,
      }).success,
    ).toBe(false);
  });

  test("fails without estimateDays", () => {
    expect(
      createWorkItemSchema.safeParse({
        projectId: "p1",
        type: "task",
        title: "Fix the thing",
        description: "Details about the thing",
      }).success,
    ).toBe(false);
  });

  test("accepts a valid input and defaults priority to medium", () => {
    const result = createWorkItemSchema.parse(validCreate);
    expect(result.priority).toBe("medium");
  });
});

describe("updateWorkItemSchema", () => {
  test("strips a stray estimateDays field", () => {
    const result = updateWorkItemSchema.parse({ id: "w1", title: "x", estimateDays: 3 });
    expect(result).not.toHaveProperty("estimateDays");
  });
});

describe("reEstimateSchema", () => {
  test("accepts a valid input", () => {
    const result = reEstimateSchema.safeParse({
      workItemId: "w1",
      newEstimateDays: 3,
      reason: "scope grew",
    });
    expect(result.success).toBe(true);
  });

  test("rejects an empty reason", () => {
    const result = reEstimateSchema.safeParse({
      workItemId: "w1",
      newEstimateDays: 3,
      reason: "",
    });
    expect(result.success).toBe(false);
  });
});
