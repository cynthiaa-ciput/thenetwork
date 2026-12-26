import { describe, expect, test } from "vitest";
import { emptySignals, type JourneyTrace } from "../src/journeys/channels.ts";
import { evaluateJourneySignals } from "../src/journeys/judge.ts";

const gate = (traces: JourneyTrace[]) => evaluateJourneySignals({
  mode: "offline", seed: 1, personasCount: 0, traces, signals: emptySignals(),
  replayCacheHitRate: 1, budgetBreaches: 0, elapsedMs: 0,
}).gates.find(g => g.name === "llm_budget_breaches");

describe("journey LLM budget gate", () => {
  test("does not pass with no traces measured", () => {
    expect(gate([])?.pass).toBe(false);
  });
  test("still passes on a clean measured trace", () => {
    expect(gate([{ id: "t1" } as unknown as JourneyTrace])?.pass).toBe(true);
  });
});
