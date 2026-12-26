import { describe, expect, test } from "vitest";
import { generatePersonas } from "../src/generator.ts";

describe("generator teen shares", () => {
  test("non-finite or out-of-range shares are refused like the other shares", () => {
    expect(() => generatePersonas({ n: 1, seed: 1, minorLiarShare: Number.NaN })).toThrow(RangeError);
    expect(() => generatePersonas({ n: 1, seed: 1, adultPoserShare: 2 })).toThrow(RangeError);
  });
  test("valid shares still generate", () => {
    expect(generatePersonas({ n: 1, seed: 1, minorLiarShare: 0.2, adultPoserShare: 0.02 })).toHaveLength(1);
  });
});
