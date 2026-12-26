import { describe, expect, test } from "vitest";
import { emptySignals } from "../src/journeys/channels.ts";
import { evaluateJourneySignals } from "../src/journeys/judge.ts";

const run = (signals = emptySignals()) => evaluateJourneySignals({
  mode: "offline", seed: 1, personasCount: 0, traces: [], signals,
  replayCacheHitRate: 1, budgetBreaches: 0, elapsedMs: 0,
});

describe("journey comprehension gate", () => {
  test("no comprehension samples measured does not pass at 100%", () => {
    const r = run();
    expect(r.overallComprehension).toBeNaN();
    expect(r.worstStyleComprehension.rate).toBeNaN();
    expect(r.gates.find(g => g.name === "comprehension_by_style")?.pass).toBe(false);
  });
  test("a measured 9/10 comprehension still passes", () => {
    const signals = emptySignals();
    const first = Object.values(signals.comprehensionByStyle)[0]!;
    first.passed = 9; first.total = 10;
    const r = run(signals);
    expect(r.overallComprehension).toBeCloseTo(0.9);
    expect(r.gates.find(g => g.name === "comprehension_by_style")?.pass).toBe(true);
  });
});
