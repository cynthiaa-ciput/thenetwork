import { describe, expect, test } from "vitest";
import { trackedGates } from "../src/apps/career/gates.ts";
import type { CareerMetrics } from "../src/apps/career/metrics.ts";

const metric = (popularRoomShare: number): CareerMetrics => ({
  hires: 0, interviews: 0, intros: 0, fillRate: 0, openings: 0,
  levels: { backedPairs: 1, gapOverOne: 0 }, dropped: {},
  market: { greedyValue: 0, optimumValue: 0, candidateProposals: [1, 0, 0, 0, 0],
    seatWeeks: 1, seatsAtCap: 0, seatsUnserved: 0, candidateShortfall: 0,
    overRoom: 0, optimumOnlySeats: 0, optimumOnlyCandidates: 0,
    candidatesAtCap: 0, candidatesUnserved: 0,
    popularProposalShare: 0, popularRoomShare },
} as unknown as CareerMetrics);

describe("career popular-seats gate", () => {
  test("does not pass when the popular room share was not measured", () => {
    expect(trackedGates([metric(0)]).find(g => g.id === "popular_seats")?.pass).toBe(false);
  });
  test("still passes against a measured room share", () => {
    expect(trackedGates([metric(0.1)]).find(g => g.id === "popular_seats")?.pass).toBe(true);
  });
});
