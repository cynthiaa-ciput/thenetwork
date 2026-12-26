import { describe, expect, test } from "vitest";
import { UnifiedSimCoordinator } from "../src/unifiedWorld.ts";

describe("unified acquisition CPA score", () => {
  test("awards no CPA points before any verified signup", () => {
    const sim = new UnifiedSimCoordinator({ scenario: "city_launch", seed: 101, responseMode: "canned", populationScale: 0.08 });
    const acq = sim.getSnapshot().scorecard.acquisition;
    expect(acq.verifiedAdultSignups).toBe(0);
    expect(acq.score).toBe(0);
  });
});
