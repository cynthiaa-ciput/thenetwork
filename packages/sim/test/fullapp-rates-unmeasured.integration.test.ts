import { describe, expect, test } from "vitest";
import { fullAppRate } from "../src/fullAppWorldSim.ts";

describe("full-app conversion rates", () => {
  test("nothing measured is NaN, not a measured 0 rate", () => {
    expect(fullAppRate(0, 0)).toBeNaN();
    expect(fullAppRate(3, 0)).toBeNaN();
  });
  test("measured rates are unchanged", () => {
    expect(fullAppRate(1, 4)).toBe(0.25);
    expect(fullAppRate(0, 4)).toBe(0);
  });
});
