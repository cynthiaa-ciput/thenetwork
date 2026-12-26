import { describe, expect, test } from "vitest";
import { topShare } from "../src/stats.ts";

describe("topShare", () => {
  test("no values, or no measured total, is NaN not a perfect 0 share", () => {
    expect(topShare([])).toBeNaN();
    expect(topShare([0, 0, 0])).toBeNaN();
  });
  test("a measured distribution is unchanged", () => {
    expect(topShare(Array(10).fill(5))).toBeCloseTo(0.1);
    expect(topShare([10, 0, 0, 0, 0, 0, 0, 0, 0, 0])).toBe(1);
  });
});
