import { describe, expect, test } from "vitest";
import { historicalGates } from "../src/apps/career/gates.ts";
import type { CareerMetrics } from "../src/apps/career/metrics.ts";

const metric = (scamReach: number): CareerMetrics => ({
  hires: 10, interviewsPerHire: 5, retention90: 0.9,
  underApplied: { hires: 5 },
  safety: { scamReach, minorsMatched: 0 },
  impact: { rates: {}, ratio: {}, minAutomated: NaN, minHuman: NaN },
} as unknown as CareerMetrics);
const scam = (p: CareerMetrics[]) => historicalGates(p, [metric(0)]).find(g => g.id === "h_scam");

describe("career historical scam gate", () => {
  test("does not pass with no seeds measured", () => {
    expect(scam([])?.pass).toBe(false);
  });
  test("still passes on a measured clean seed", () => {
    expect(scam([metric(1)])?.pass).toBe(true);
    expect(scam([metric(2)])?.pass).toBe(false);
  });
});
