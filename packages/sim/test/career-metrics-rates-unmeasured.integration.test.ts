import { describe, expect, test } from "vitest";
import { careerMetrics } from "../src/apps/career/metrics.ts";
import type { CareerRunResult } from "../src/apps/career/world.ts";

const empty = {
  flows: [], hires: [], audits: [], markets: [], recruiterHours: 0,
  closed: { deadline: 0, external: 0 }, assessed: new Set(),
  world: { weeks: 4, underApplied: new Set(),
    oracle: { cand: new Map(), job: new Map(), company: new Map(), sealed: () => ({}) },
    pop: { candidates: [], jobs: [], companies: [] } },
} as unknown as CareerRunResult;

describe("career metrics rates", () => {
  test("nothing measured is NaN, not a measured 0 rate", () => {
    const m = careerMetrics(empty);
    for (const v of [m.replyRate, m.applyRate, m.qualifiedShare, m.employerYesRate,
      m.offerRatePerInterview, m.acceptRate, m.interviewsPerHire, m.fillRate,
      m.meanTimeToFill, m.retention90, m.qualityOfHire, m.recruiterHoursPerHire,
      m.congestion.zeroIntroCandidateShare, m.congestion.top10JobShareOfApplications,
      m.underApplied.openingsFilledShare, m.matchQuality.meanSeniorityGap,
      m.matchQuality.seniorityMismatchRate, m.matchQuality.demonstratedCraftShare,
      m.matchQuality.overclaimedIntroRate, m.matchQuality.paceAlignmentMean])
      expect(v).toBeNaN();
  });
});
