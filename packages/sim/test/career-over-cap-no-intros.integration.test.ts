import { describe, expect, test } from "vitest";
import { trackedGates } from "../src/apps/career/gates.ts";
import type { CareerMetrics } from "../src/apps/career/metrics.ts";

const metric = (intros: number): CareerMetrics => ({
  hires: 0, interviews: 0, intros, fillRate: 0, openings: 0,
  levels: { backedPairs: 1, gapOverOne: 0 }, dropped: {},
  market: { greedyValue: 1, optimumValue: 1, candidateProposals: [1, 0, 0, 0, 0],
    seatWeeks: 1, seatsAtCap: 0, seatsUnserved: 0, candidateShortfall: 0,
    overRoom: 0, optimumOnlySeats: 0, optimumOnlyCandidates: 0,
    candidatesAtCap: 0, candidatesUnserved: 0,
    popularProposalShare: 0, popularRoomShare: 0 },
} as unknown as CareerMetrics);

describe("career over-cap gate with no intros", () => {
  test("does not pass when nothing was proposed", () => {
    expect(trackedGates([metric(0)]).find(g => g.id === "over_cap")?.pass).toBe(false);
  });
  test("still passes on a clean measured market", () => {
    expect(trackedGates([metric(5)]).find(g => g.id === "over_cap")?.pass).toBe(true);
  });
});
