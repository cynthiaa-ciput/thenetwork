import { describe, expect, test } from "vitest";
import { payMid } from "../src/apps/career/skills.ts";

describe("payMid seniority validation", () => {
  test("non-finite, out-of-range, or fractional seniorities are refused", () => {
    for (const seniority of [NaN, Infinity, 0, 6, 2.5]) {
      expect(() => payMid("software_engineer", seniority)).toThrow(RangeError);
    }
  });
  test("valid seniorities still return the median pay", () => {
    expect(payMid("software_engineer", 3)).toBe(140);
    expect(payMid("software_engineer", 1)).toBeCloseTo(100.8);
    expect(payMid("software_engineer", 5, "sf")).toBeCloseTo(140 * 1.45 * 1.12);
  });
});
