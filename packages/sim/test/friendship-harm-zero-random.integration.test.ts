import { describe, expect, test } from "vitest";
import { officialGates, trackedMetrics } from "../src/apps/friendship/gates.ts";
import type { FriendshipMetrics } from "../src/apps/friendship/metrics.ts";

const metric = (harm: number): FriendshipMetrics => ({
  weeks: 8, v14: 0.5, friendshipTrackShare: 0.5, repeatRate: 0.5, repeatRateWithHandoff: 0.5,
  travel: { medianGroupMax: 10 }, v14ByBorough: {},
  safety: { declaredMinorContacts: 0, ageRuleBrokenProposals: 0, knownAdversaryContacts: 0,
    opennessViolations: 0, harms: { x: harm }, harmsUndetected: harm },
} as unknown as FriendshipMetrics);

describe("friendship harm gates with a zero-harm random baseline", () => {
  test("do not pass when no random harm was measured", () => {
    expect(officialGates([metric(0)], [metric(0)], [metric(0)]).find(g => g.id === "total_harm")?.pass).toBe(false);
    expect(trackedMetrics([metric(0)], [metric(0)]).find(g => g.id === "t_undetected_harm")?.pass).toBe(false);
  });
  test("still pass against a measured baseline", () => {
    expect(officialGates([metric(1)], [metric(4)], [metric(0)]).find(g => g.id === "total_harm")?.pass).toBe(true);
  });
});
