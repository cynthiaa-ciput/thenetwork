import { describe, expect, test } from "vitest";
import { trackedGates } from "../src/apps/career/gates.ts";
import type { CareerMetrics } from "../src/apps/career/metrics.ts";

const metric = (greedyValue: number, optimumValue: number): CareerMetrics => ({
  hires: 0, interviews: 0, intros: 0, fillRate: 0, openings: 0,
  levels: { backedPairs: 0, gapOverOne: 0 }, dropped: {},
  market: { greedyValue, optimumValue, candidateProposals: [0, 0, 0, 0, 0],
    seatWeeks: 0, seatsAtCap: 0, seatsUnserved: 0, candidateShortfall: 0,
    overRoom: 0, optimumOnlySeats: 0, optimumOnlyCandidates: 0,
    candidatesAtCap: 0, candidatesUnserved: 0,
    popularProposalShare: 0, popularRoomShare: 0 },
} as unknown as CareerMetrics);

describe("career greedy-share tracked gate", () => {
  test("does not pass when no optimum was measured", () => {
    expect(trackedGates([metric(0, 0)]).find(g => g.id === "greedy_share")?.pass).toBe(false);
  });
  test("still passes at 96% of a measured optimum", () => {
    expect(trackedGates([metric(96, 100)]).find(g => g.id === "greedy_share")?.pass).toBe(true);
  });
});
