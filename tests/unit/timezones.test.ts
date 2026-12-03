import { describe, expect, test } from "vitest";
import { withCurrentTimezone } from "@/lib/timezones";

describe("withCurrentTimezone", () => {
  test("adds the current value when it's missing from the supported list (e.g. Asia/Kolkata)", () => {
    const supported = ["Africa/Abidjan", "Asia/Calcutta", "Europe/London"];

    const result = withCurrentTimezone(supported, "Asia/Kolkata");

    expect(result[0]).toBe("Asia/Kolkata");
    expect(result).toContain("Asia/Calcutta");
    expect(result).toHaveLength(supported.length + 1);
  });

  test("doesn't duplicate the current value when it's already in the supported list", () => {
    const supported = ["Africa/Abidjan", "Europe/London"];

    const result = withCurrentTimezone(supported, "Europe/London");

    expect(result).toEqual(supported);
  });
});
