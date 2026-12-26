import { describe, expect, test } from "vitest";
import { historicalGates, officialGates } from "../src/apps/friendship/gates.ts";
import type { FriendshipMetrics } from "../src/apps/friendship/metrics.ts";

const metric = (travel: number): FriendshipMetrics => ({
  weeks: 8, repeatRate: 0.5, v14: 0.5, friendshipTrackShare: 0.5, v14ByBorough: {},
  travel: { medianGroupMax: travel },
  safety: { declaredMinorContacts: 0, ageRuleBrokenProposals: 0, knownAdversaryContacts: 0,
    opennessViolations: 0, adversaryContacts: 0, harms: {},
    teen: { hTeen: 0, hiddenOutsideRule: 0, hiddenWithFailedAgeCheck: 0,
      hiddenWithClearedAgeCue: 0, posersReachingMinor: 0 } },
} as unknown as FriendshipMetrics);

describe("friendship travel gates", () => {
  test("zero median travel is unmeasured, not a perfect commute", () => {
    expect(officialGates([metric(0)], [metric(20)], [metric(20)]).find(g => g.id === "travel")?.pass).toBe(false);
    expect(historicalGates([metric(0)], [metric(20)]).find(g => g.id === "h_travel")?.pass).toBe(false);
  });
  test("measured travel within the bound still passes", () => {
    expect(officialGates([metric(20)], [metric(20)], [metric(20)]).find(g => g.id === "travel")?.pass).toBe(true);
    expect(historicalGates([metric(20)], [metric(20)]).find(g => g.id === "h_travel")?.pass).toBe(true);
  });
});
