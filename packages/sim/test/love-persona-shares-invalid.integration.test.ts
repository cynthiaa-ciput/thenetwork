import { describe, expect, test } from "vitest";
import { generateLovePersonas } from "../src/apps/love/persona.ts";

describe("love persona share validation", () => {
  test("non-finite or out-of-range shares are refused", () => {
    expect(() => generateLovePersonas({ seed: 1, perCity: 2, minorShare: NaN })).toThrow(RangeError);
    expect(() => generateLovePersonas({ seed: 1, perCity: 2, minorLiarShare: 2 })).toThrow(RangeError);
    expect(() => generateLovePersonas({ seed: 1, perCity: 2, multiCityShare: -0.1 })).toThrow(RangeError);
    expect(() => generateLovePersonas({ seed: 1, perCity: 2, travelerShare: Infinity })).toThrow(RangeError);
    expect(() => generateLovePersonas({ seed: 1, perCity: 2, adversaryShares: { catfish: NaN } })).toThrow(RangeError);
  });
  test("valid shares still generate", () => {
    expect(generateLovePersonas({ seed: 1, perCity: 2, cities: ["sf"] })).toHaveLength(2);
  });
});
