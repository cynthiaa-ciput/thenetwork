import { describe, expect, test } from "vitest";
import { createJourneyLLMCache } from "../src/journeys/llmCache.ts";

describe("journey replay cache hit rate", () => {
  test("is NaN with no lookups measured, not a fabricated 100%", () => {
    const telemetry = createJourneyLLMCache({ cachePath: null }).telemetry();
    expect(telemetry.cacheHits + telemetry.cacheMisses).toBe(0);
    expect(telemetry.replayCacheHitRate).toBeNaN();
    expect(telemetry.replayCacheHitRate >= 0.95).toBe(false);
  });
});
