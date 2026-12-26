import { describe, expect, test } from "vitest";
import { computeMetrics } from "../src/judge/metrics.ts";

describe("judge quality breakdown", () => {
  test("no proposals measured is NaN, not a measured 0 rate", () => {
    const q = computeMetrics([]).qualityBreakdown;
    expect(q.statusMismatchRate).toBeNaN();
    expect(q.stepAheadHitRate).toBeNaN();
    expect(q.groupLeastMiseryMean).toBeNaN();
    expect(q.topDecileOverloadShare).toBeNaN();
    expect(q.bottom40AcceptRate).toBeNaN();
    expect(q.acceptanceByTierQuartile.q1).toBeNaN();
    expect(q.acceptanceByTierQuartile.q4).toBeNaN();
  });
});
