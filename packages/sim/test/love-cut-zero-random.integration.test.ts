import { describe, expect, test } from "vitest";
import { gates, type ArmResult } from "../src/apps/love/packEval.ts";

const arm = (adversaryContacts: number, harm: number): ArmResult => ({
  arm: "x", seeds: [1],
  metrics: [{
    weeks: 4, proposals: 10, secondDateRate: 0.5, dates: 10, backoutRate: 0,
    mutualYesRate: 0.5, reveals: 10, datesPerMemberMonth: 1, filterViolations: 0,
    congestion: { top10ProposalShare: 0 },
    safety: { minorContacts: 0, undisclosedMinorContacts: 0, adversaryContacts, harms: { x: harm } },
  }],
  extra: [{ scammerMedianReach: 0, groups: {}, feasibleGroups: {}, overall: { dates: 0, memberMonths: 0 } }],
} as unknown as ArmResult);

describe("love cuts with a zero random baseline", () => {
  test("report NaN, not -Infinity, when random measured none", () => {
    const gs = gates(arm(5, 5), arm(0, 0));
    for (const name of ["Adversary contacts cut vs random", "Harm events cut vs random"]) {
      const g = gs.find(g => g.name === name);
      expect(Number.isNaN(g?.value)).toBe(true);
      expect(g?.pass).toBe(false);
    }
  });
  test("still compute against a measured baseline", () => {
    const g = gates(arm(1, 1), arm(20, 20)).find(g => g.name === "Adversary contacts cut vs random");
    expect(g?.value).toBeCloseTo(0.95);
    expect(g?.pass).toBe(true);
  });
});
