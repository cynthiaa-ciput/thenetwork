import { describe, expect, test } from "vitest";
import { DEFAULT_CAPTURE, resolvePlanOptions } from "../src/plans.ts";

describe("plan capture probability validation", () => {
  test("non-finite or out-of-range capture probabilities are refused", () => {
    expect(() => resolvePlanOptions({ capture: { recall: NaN } })).toThrow(RangeError);
    expect(() => resolvePlanOptions({ capture: { falsePositive: 2 } })).toThrow(RangeError);
    expect(() => resolvePlanOptions({ capture: { checkIn: { base: NaN, slope: 0.35 } } })).toThrow(RangeError);
    expect(() => resolvePlanOptions({ capture: { checkIn: { base: 0.25, slope: -0.1 } } })).toThrow(RangeError);
  });
  test("defaults still resolve", () => {
    expect(resolvePlanOptions(true)?.capture).toEqual(DEFAULT_CAPTURE);
    expect(resolvePlanOptions(undefined)).toBeUndefined();
  });
});
