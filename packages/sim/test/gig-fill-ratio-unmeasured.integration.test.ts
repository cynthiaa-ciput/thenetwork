import { describe, expect, test } from "vitest";
import { gigFillRatioVsRandom } from "../src/apps/career/gigWorld.ts";

describe("gig fill ratio vs random", () => {
  test("a random baseline that filled nothing is NaN, not the raw pack count", () => {
    expect(gigFillRatioVsRandom(5, 0)).toBeNaN();
    expect(gigFillRatioVsRandom(0, 0)).toBeNaN();
  });
  test("measured baselines are unchanged", () => {
    expect(gigFillRatioVsRandom(6, 3)).toBe(2);
    expect(gigFillRatioVsRandom(0, 3)).toBe(0);
  });
});
