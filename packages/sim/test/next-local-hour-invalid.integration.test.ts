import { describe, expect, test } from "vitest";
import { nextLocalHour } from "../src/time.ts";

describe("nextLocalHour validation", () => {
  const t = Date.UTC(2026, 9, 12, 16);
  test("non-finite or out-of-range hours and times are refused", () => {
    expect(() => nextLocalHour(t, "nyc", NaN)).toThrow(RangeError);
    expect(() => nextLocalHour(t, "nyc", Infinity)).toThrow(RangeError);
    expect(() => nextLocalHour(t, "nyc", 24)).toThrow(RangeError);
    expect(() => nextLocalHour(t, "nyc", -1)).toThrow(RangeError);
    expect(() => nextLocalHour(NaN, "nyc", 9)).toThrow(RangeError);
  });
  test("a valid hour still resolves at or after t", () => {
    const next = nextLocalHour(t, "nyc", 9);
    expect(Number.isFinite(next)).toBe(true);
    expect(next).toBeGreaterThanOrEqual(t);
  });
});
