import { describe, expect, test } from "vitest";
import { createLoveWorld } from "../src/apps/love/world.ts";

describe("love world cap validation", () => {
  test("non-finite, negative, or fractional caps are refused", () => {
    expect(() => createLoveWorld({ seed: 1, weeks: 1, personas: [], capPerWeek: NaN })).toThrow(RangeError);
    expect(() => createLoveWorld({ seed: 1, weeks: 1, personas: [], capPerWeek: -1 })).toThrow(RangeError);
    expect(() => createLoveWorld({ seed: 1, weeks: 1, personas: [], capPerWeek: 1.5 })).toThrow(RangeError);
  });
  test("default cap still creates a world", () => {
    expect(createLoveWorld({ seed: 1, weeks: 1, personas: [] }).weeks).toBe(1);
  });
});
