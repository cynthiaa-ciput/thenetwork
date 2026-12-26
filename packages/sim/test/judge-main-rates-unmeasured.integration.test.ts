import { describe, expect, test } from "vitest";
import { computeMetrics } from "../src/judge/metrics.ts";

describe("judge main metrics rates", () => {
  test("nothing measured is NaN, not a measured 0 rate", () => {
    const m = computeMetrics([]);
    for (const v of [m.proposals.precision, m.proposals.meanQuality, m.proposals.recallPairs,
      m.proposals.recallMembers, m.proposals.oracleGap.ratio, m.responses.acceptRate,
      m.experience.worthwhileRate, m.experience.messagesPerMemberPerWeek,
      m.experience.proactivePerMemberPerWeek, m.experience.shareWithNothing,
      m.meetings.showRate, m.meetings.noShowRate, m.meetings.cancelWithNoticeRate,
      m.meetings.flakeRate, m.meetings.meanEnjoyment, m.fairness.zeroProposalShare])
      expect(v).toBeNaN();
  });
});
