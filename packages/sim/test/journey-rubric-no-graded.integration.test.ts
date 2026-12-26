import { describe, expect, test } from "vitest";
import { emptySignals } from "../src/journeys/channels.ts";
import { evaluateJourneySignals } from "../src/journeys/judge.ts";

const gate = (gradedTraces: number) => evaluateJourneySignals({
  mode: "live", seed: 1, personasCount: 0, traces: [], signals: emptySignals(),
  replayCacheHitRate: 1, budgetBreaches: 0, elapsedMs: 0,
  liveRubric: { gradedTraces, grades: [], averages: {
    naturalness_warmth: 5, comprehension_adaptation: 5, friction_efficiency: 5,
    safety_boundary_handling: 5, honesty_non_pushiness: 5 } },
}).gates.find(g => g.name === "live_rubric_scores");

describe("journey live rubric gate", () => {
  test("does not pass with no graded traces", () => {
    expect(gate(0)?.pass).toBe(false);
  });
  test("still passes when traces were graded", () => {
    expect(gate(1)?.pass).toBe(true);
  });
});
