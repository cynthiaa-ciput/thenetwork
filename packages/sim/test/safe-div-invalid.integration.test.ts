import { expect, test } from "vitest";
import { safeDiv } from "../src/stats.ts";

test("safeDiv keeps valid ratios and the zero-denominator fallback", () => {
  expect(safeDiv(1, 4)).toBe(0.25);
  expect(safeDiv(0, 4)).toBe(0);
  expect(safeDiv(5, 0)).toBe(0);
  expect(safeDiv(5, -2)).toBe(0);
});

test("safeDiv refuses non-finite operands instead of fabricating a rate", () => {
  for (const bad of [NaN, Infinity, -Infinity]) {
    expect(() => safeDiv(bad, 2)).toThrow(/safeDiv a/);
    expect(() => safeDiv(5, bad)).toThrow(/safeDiv b/);
  }
});
