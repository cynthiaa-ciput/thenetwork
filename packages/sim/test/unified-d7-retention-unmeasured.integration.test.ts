import { describe, expect, test } from "vitest";
import { UnifiedSimCoordinator } from "../src/unifiedWorld.ts";

describe("unified D7 retention", () => {
  test("is 0 before any member is D7-eligible, not a fabricated 100%", () => {
    const sim = new UnifiedSimCoordinator({ scenario: "city_launch", seed: 101, responseMode: "canned", populationScale: 0.08 });
    expect(sim.getSnapshot().scorecard.retention.d7RetentionRate).toBe(0);
  });
});
