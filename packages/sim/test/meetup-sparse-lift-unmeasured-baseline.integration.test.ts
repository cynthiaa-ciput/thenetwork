import { describe, expect, test } from "vitest";
import { aggregateMeetupRuns } from "../src/apps/meetup/metrics.ts";

describe("meetup sparse-city lift without a baseline", () => {
  test("lift is NaN, not Infinity or 0, when no baseline was measured", () => {
    expect(Number.isNaN(aggregateMeetupRuns([], []).sparseCityMatchLift)).toBe(true);
  });
});
