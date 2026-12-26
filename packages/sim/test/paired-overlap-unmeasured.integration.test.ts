import { describe, expect, test } from "vitest";
import { overlap } from "../src/paired.ts";

describe("paired overlap", () => {
  test("two empty sets have no measured overlap, not a perfect 1", () => {
    expect(overlap([], [])).toBeNaN();
  });
  test("measured sets are unchanged", () => {
    expect(overlap(["a"], ["a"])).toBe(1);
    expect(overlap(["a"], ["b"])).toBe(0);
    expect(overlap(["a", "b"], ["b", "c"])).toBeCloseTo(1 / 3);
  });
});
