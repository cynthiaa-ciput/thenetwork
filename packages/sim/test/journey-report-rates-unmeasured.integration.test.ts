import { describe, expect, test } from "vitest";
import { formatJourneyMarkdownReport, type JourneySimSummary } from "../src/journeys/report.ts";

const summary = (over: Record<string, unknown>): JourneySimSummary => ({
  seed: 1, mode: "live_llm", elapsedMs: 1, digest: "d", cohortCount: 0,
  stylesCovered: 0, ageBracketsCovered: 0, clarityBandsCovered: 0, strataCovered: 0,
  channelsCovered: 0, passedJourneys: 0, totalJourneys: 0, totalLeaks: 0,
  totalRankingLeaks: 0, llmGradedCount: 0, llmRubricPassCount: 0, outcomes: [],
  telemetry: { llmCalls: 0, llmCacheHits: 0, llmCacheMisses: 0, llmCacheCoalesced: 0,
    promptTokens: 0, cachedTokens: 0, cacheWriteTokens: 0, completionTokens: 0,
    reasoningTokens: 0, costMicro: 0, fallbackCount: 0, budgetExhausted: false },
  ...over,
} as unknown as JourneySimSummary);

describe("journey report rates", () => {
  test("nothing measured is n/a / NaN, not a measured 0.0%", () => {
    const md = formatJourneyMarkdownReport(summary({}), { command: "x" });
    expect(md).toContain("n/a hit rate");
    expect(md).toContain("n/a prefix-cached");
    expect(md).toContain("NaN%");
    expect(md).not.toContain("0.0%");
  });
  test("measured runs still report their rates", () => {
    const s = summary({ passedJourneys: 3, totalJourneys: 4, llmGradedCount: 2, llmRubricPassCount: 1 });
    (s.telemetry as { llmCacheHits: number }).llmCacheHits = 3;
    (s.telemetry as { llmCacheMisses: number }).llmCacheMisses = 1;
    (s.telemetry as { promptTokens: number }).promptTokens = 100;
    (s.telemetry as { cachedTokens: number }).cachedTokens = 25;
    const md = formatJourneyMarkdownReport(s, { command: "x" });
    expect(md).toContain("75.0% hit rate");
    expect(md).toContain("25.0% prefix-cached");
  });
});
