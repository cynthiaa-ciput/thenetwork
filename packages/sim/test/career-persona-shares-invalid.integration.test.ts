import { describe, expect, test } from "vitest";
import { generateCareerPopulation } from "../src/apps/career/persona.ts";

describe("career persona share validation", () => {
  test("non-finite or out-of-range shares are refused", () => {
    expect(() => generateCareerPopulation({ seed: 1, perCity: 2, jobsPerCity: 1, minorShare: NaN })).toThrow(RangeError);
    expect(() => generateCareerPopulation({ seed: 1, perCity: 2, jobsPerCity: 1, fakeShare: Infinity })).toThrow(RangeError);
    expect(() => generateCareerPopulation({ seed: 1, perCity: 2, jobsPerCity: 1, fakeShare: 2 })).toThrow(RangeError);
  });
  test("valid shares still generate", () => {
    expect(generateCareerPopulation({ seed: 1, perCity: 2, jobsPerCity: 1 }).candidates).toHaveLength(4);
  });
});
