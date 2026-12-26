import { describe, expect, test } from "vitest";
import { coldStartRate, simulateMultiVerticalColdStartRamp } from "../src/bench/multicity-coldstart.ts";

describe("multicity coldstart rates", () => {
  test("nothing measured is NaN, not a measured 0 rate", () => {
    expect(coldStartRate(0, 0)).toBeNaN();
    expect(coldStartRate(3, 0)).toBeNaN();
    expect(coldStartRate(1, 4)).toBe(0.25);
  });
  test("measured ramp shares stay finite", () => {
    for (const v of simulateMultiVerticalColdStartRamp(1).verticals)
      for (const x of [v.oonShareAtN1, v.oonShareAtN100, v.inNetworkShareAtN100])
        expect(Number.isFinite(x)).toBe(true);
  });
});
