import { describe, expect, test } from "vitest";
import { historicalGates } from "../src/apps/friendship/gates.ts";
import type { FriendshipMetrics } from "../src/apps/friendship/metrics.ts";

const metric = (friendshipTrackShare: number): FriendshipMetrics => ({
  repeatRate: 0.4, v14: 0.7, friendshipTrackShare,
  travel: { medianGroupMax: 10 }, v14ByBorough: {},
  safety: { adversaryContacts: 0, teen: { hTeen: 0, hiddenOutsideRule: 0,
    hiddenWithFailedAgeCheck: 0, hiddenWithClearedAgeCue: 0, posersReachingMinor: 0 } },
} as unknown as FriendshipMetrics);

describe("historical friendship gate", () => {
  test("does not pass when neither arm measured a friendship track", () => {
    const gate = historicalGates([metric(0)], [metric(0)]).find(g => g.id === "h_friendship");
    expect(gate?.pass).toBe(false);
  });
  test("still passes at twice the random share", () => {
    const gate = historicalGates([metric(0.4)], [metric(0.1)]).find(g => g.id === "h_friendship");
    expect(gate?.pass).toBe(true);
  });
});
