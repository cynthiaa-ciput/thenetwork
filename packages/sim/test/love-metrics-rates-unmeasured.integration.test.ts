import { describe, expect, test } from "vitest";
import { loveMetrics } from "../src/apps/love/metrics.ts";
import type { LoveRunResult } from "../src/apps/love/world.ts";

const empty = {
  matcher: "x", flows: [],
  world: { seed: 1, weeks: 4, personas: [], oracle: { byId: new Map() } },
} as unknown as LoveRunResult;

describe("love metrics rates", () => {
  test("nothing measured is NaN, not a measured 0 rate", () => {
    const m = loveMetrics(empty);
    for (const v of [m.probeReplyRate, m.probeYesRate, m.mutualYesRate, m.dateGivenMutual,
      m.backoutRate, m.attendance, m.datesPerMemberMonth, m.goodDateRate, m.secondDateRate,
      m.meanQuality, m.seatsNotFree, m.congestion.zeroProposalShare,
      m.timeToFirstDate.shareWithDate, m.expected.goodPerProposal,
      m.expected.secondPerProposal, m.expected.goodPerMember,
      m.assortativity.meanDesirabilityGap, m.assortativity.crossTierMismatchShare,
      m.assortativity.topDecileRejectionCascadeRate, m.assortativity.bottom40DateRate,
      m.assortativity.bottom40SecondDateRate,
      m.assortativity.secondDateByDesirabilityQuartile.q1,
      m.assortativity.secondDateByDesirabilityQuartile.q4])
      expect(v).toBeNaN();
  });
});
