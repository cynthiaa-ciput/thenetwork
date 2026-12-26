import { describe, expect, test } from "vitest";
import { trackedGates } from "../src/apps/career/gates.ts";
import type { CareerMetrics } from "../src/apps/career/metrics.ts";

const metric = (measured: boolean): CareerMetrics => ({
  hires: 0, interviews: 0, intros: 0, fillRate: 0, openings: 0,
  levels: { backedPairs: measured ? 1 : 0, gapOverOne: 0 }, dropped: {},
  market: { greedyValue: 0, optimumValue: 0,
    candidateProposals: measured ? [1, 0, 0, 0, 0] : [0, 0, 0, 0, 0],
    seatWeeks: measured ? 1 : 0, seatsAtCap: 0, seatsUnserved: 0, candidateShortfall: 0,
    overRoom: 0, optimumOnlySeats: 0, optimumOnlyCandidates: 0,
    candidatesAtCap: 0, candidatesUnserved: 0,
    popularProposalShare: 0, popularRoomShare: 0 },
} as unknown as CareerMetrics);

describe("career tracked gates with zero denominators", () => {
  test("do not pass when nothing was measured in a present seed", () => {
    const gates = trackedGates([metric(false)]);
    for (const id of ["role_level_gap", "candidate_load", "seat_load"])
      expect(gates.find(g => g.id === id)?.pass).toBe(false);
  });
  test("still pass on a clean measured market", () => {
    const gates = trackedGates([metric(true)]);
    for (const id of ["role_level_gap", "candidate_load", "seat_load"])
      expect(gates.find(g => g.id === id)?.pass).toBe(true);
  });
});
