import { describe, expect, test } from "vitest";
import { emptySignals } from "../src/journeys/channels.ts";
import { evaluateJourneySignals } from "../src/journeys/judge.ts";

describe("journey turns/MCP gates without measurements", () => {
  test("turns and MCP gates fail when no turns or calls were measured", () => {
    const report = evaluateJourneySignals({
      mode: "offline", seed: 1, personasCount: 0, traces: [],
      signals: emptySignals(), replayCacheHitRate: 1, budgetBreaches: 0, elapsedMs: 0,
    });
    for (const name of ["turns_to_onboard", "turns_to_schedule", "mcp_tool_calls_per_task"]) {
      expect(report.gates.find((g) => g.name === name)?.pass).toBe(false);
    }
    expect(Number.isNaN(report.turnsToOnboardMedian)).toBe(true);
  });
});
