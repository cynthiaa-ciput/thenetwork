import { describe, expect, test } from "vitest";
import { DualResponseEngine } from "../src/responseEngine.ts";

describe("response engine stats", () => {
  test("nothing measured is NaN, not a measured 0 rate or latency", () => {
    const stats = new DualResponseEngine({ mode: "canned" }).getStats();
    expect(stats.cacheHitRate).toBeNaN();
    expect(stats.avgLatencyMs).toBeNaN();
  });
});
