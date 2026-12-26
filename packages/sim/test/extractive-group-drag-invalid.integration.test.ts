import { describe, expect, test } from "vitest";
import { extractiveGroupDrag } from "../src/strata-shared.ts";

describe("extractive group drag input validation", () => {
  test("valid inputs keep the existing drag behaviour", () => {
    expect(extractiveGroupDrag(0.2, 0.8, 3)).toBe(0.18);
    expect(extractiveGroupDrag(0.2, 0.8, 2)).toBe(0);
    expect(extractiveGroupDrag(0.9, 0.8, 4)).toBe(0);
    expect(extractiveGroupDrag(0.2, 0.8, 4, 0.62, 0.4, 0.22)).toBe(0.22);
  });

  test("non-finite or out-of-range shares and penalties are refused, not silently zero or NaN", () => {
    for (const bad of [NaN, Infinity, -Infinity, -0.1, 1.1]) {
      expect(() => extractiveGroupDrag(bad, 0.8, 3)).toThrow(/ownExtraction/);
      expect(() => extractiveGroupDrag(0.2, bad, 3)).toThrow(/maxOtherExtraction/);
      expect(() => extractiveGroupDrag(0.2, 0.8, 3, bad)).toThrow(/threshold/);
      expect(() => extractiveGroupDrag(0.2, 0.8, 3, 0.65, bad)).toThrow(/ownCeiling/);
      expect(() => extractiveGroupDrag(0.2, 0.8, 3, 0.65, 0.45, bad)).toThrow(/penalty/);
    }
  });

  test("a fractional, negative, or non-finite group size is refused", () => {
    for (const bad of [NaN, Infinity, -1, 2.5]) {
      expect(() => extractiveGroupDrag(0.2, 0.8, bad)).toThrow(/groupSize/);
    }
  });
});
