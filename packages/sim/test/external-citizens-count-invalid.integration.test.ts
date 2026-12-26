import { describe, expect, test } from "vitest";
import { buildDeterministicExternalCitizens } from "../src/externalCitizens.ts";

describe("external citizen count validation", () => {
  test("non-finite or fractional counts are refused", () => {
    expect(() => buildDeterministicExternalCitizens({ seed: 1, count: NaN })).toThrow(RangeError);
    expect(() => buildDeterministicExternalCitizens({ seed: 1, count: Infinity })).toThrow(RangeError);
    expect(() => buildDeterministicExternalCitizens({ seed: 1, count: 2.5 })).toThrow(RangeError);
    expect(() => buildDeterministicExternalCitizens({ seed: 1, startMs: NaN })).toThrow(RangeError);
  });
  test("a valid count still builds citizens", () => {
    expect(buildDeterministicExternalCitizens({ seed: 1, count: 120 }).length).toBeGreaterThan(1);
  });
});
