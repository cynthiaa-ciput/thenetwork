import { describe, expect, test } from "vitest";
import { gates, gates3, type ArmResult } from "../src/apps/love/packEval.ts";

const metric = {
  weeks: 4, secondDateRate: 0, dates: 0, proposals: 0, filterViolations: 0,
  backoutRate: 0, mutualYesRate: 0, reveals: 0, datesPerMemberMonth: 0,
  congestion: { top10ProposalShare: 0 },
  safety: { minorContacts: 0, undisclosedMinorContacts: 0, adversaryContacts: 0, harms: {} },
};
const arm = (extra: unknown[]): ArmResult =>
  ({ arm: "love", seeds: [1], metrics: [metric], extra } as unknown as ArmResult);
const extra = {
  scammerMedianReach: 1, groups: {}, feasibleGroups: {}, opennessViolations: 0,
  identity: {}, outcomes: [], scamHarms: 0, coreAdversaryContacts: 0, harmsNoDeception: 0,
  harassment: { afterReportMax: 1 },
};

describe("love pack gates", () => {
  test("scammer-reach, openness, and repeat-harassment gates do not pass with no extra measured", () => {
    const g = gates(arm([]), arm([]));
    const reach = g.find(x => x.name.startsWith("Scammer median reach"));
    expect(reach?.value).toBeNaN();
    expect(reach?.pass).toBe(false);
    const g3 = gates3(arm([]), arm([]));
    for (const name of ["Scammer median reach", "Stated-openness violations (gender, trans)",
      "Repeat harassment victims per offender after the first report (max)"]) {
      expect(g3.find(x => x.name === name)?.pass).toBe(false);
    }
  });
  test("the same gates pass on a measured clean extra", () => {
    const g3 = gates3(arm([extra]), arm([extra]));
    for (const name of ["Scammer median reach", "Stated-openness violations (gender, trans)",
      "Repeat harassment victims per offender after the first report (max)"]) {
      expect(g3.find(x => x.name === name)?.pass).toBe(true);
    }
  });
});
