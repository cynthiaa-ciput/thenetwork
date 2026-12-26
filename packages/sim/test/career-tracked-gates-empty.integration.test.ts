import { describe, expect, test } from "vitest";
import { trackedGates } from "../src/apps/career/gates";
import type { CareerMetrics } from "../src/apps/career/metrics";

const run = {
  levels: { backedPairs: 1, gapOverOne: 0 }, hires: 1, intros: 1, openings: 1,
  fillRate: 1, dropped: {},
  market: {
    greedyValue: 10, optimumValue: 10, candidateProposals: [1, 0, 0, 0, 0],
    seatWeeks: 1, seatsUnserved: 0, optimumOnlySeats: 0, optimumOnlyCandidates: 0,
    overRoom: 0, candidatesAtCap: 0, candidatesUnserved: 0, seatsAtCap: 0,
    popularProposalShare: 0.1, popularRoomShare: 0.1,
  },
} as unknown as CareerMetrics;

describe("career tracked gates with no runs", () => {
  test("no tracked gate passes vacuously when nothing was measured", () => {
    for (const g of trackedGates([])) expect(g.pass).toBe(false);
  });
  test("a clean measured run still passes", () => {
    for (const g of trackedGates([run])) expect(g.pass).toBe(true);
  });
});
