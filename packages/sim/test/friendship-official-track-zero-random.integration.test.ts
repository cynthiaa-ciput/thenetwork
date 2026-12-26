import { describe, expect, test } from "vitest";
import { officialGates } from "../src/apps/friendship/gates.ts";
import type { FriendshipMetrics } from "../src/apps/friendship/metrics.ts";

const metric = (v14: number, friendshipTrackShare: number): FriendshipMetrics => ({
  weeks: 8, repeatRate: 0.4, v14, friendshipTrackShare,
  travel: { medianGroupMax: 10 }, v14ByBorough: {},
  safety: { declaredMinorContacts: 0, ageRuleBrokenProposals: 0, knownAdversaryContacts: 0,
    opennessViolations: 0, harms: {} },
} as unknown as FriendshipMetrics);

describe("official friendship track gate", () => {
  test("does not pass when the baseline was not measured", () => {
    const gate = officialGates([metric(0.4, 0.4)], [metric(0.1, 0)], [metric(0.5, 0.4)]).find(g => g.id === "friendship");
    expect(gate?.pass).toBe(false);
  });
  test("still passes against a measured baseline", () => {
    const gate = officialGates([metric(0.4, 0.4)], [metric(0.1, 0.1)], [metric(0.5, 0.4)]).find(g => g.id === "friendship");
    expect(gate?.pass).toBe(true);
  });
});
