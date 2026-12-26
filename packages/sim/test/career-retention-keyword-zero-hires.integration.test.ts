import { describe, expect, test } from "vitest";
import { officialGates } from "../src/apps/career/gates.ts";
import type { CareerMetrics } from "../src/apps/career/metrics.ts";

const metric = (hires: number, retention90: number): CareerMetrics => ({
  hires, probesDelivered: 10, interviewsPerHire: 2, retention90,
  underApplied: { hires: 1 }, congestion: { giniApplicationsPerJob: 0.1 },
  impact: { rates: {}, ratio: {}, minAutomated: 1, minHuman: 1 },
  safety: { scamReachByEmployer: [], minorsMatched: 0, unverifiedIntros: 0, noRangeIntros: 0 },
} as unknown as CareerMetrics);

describe("official career retention gate", () => {
  test("does not pass when the keyword baseline hired none", () => {
    const gate = officialGates([metric(5, 0.8)], [metric(0, 0)]).find(g => g.id === "retention_90d");
    expect(gate?.pass).toBe(false);
  });
  test("still passes within 2 points of a measured keyword baseline", () => {
    const gate = officialGates([metric(5, 0.8)], [metric(5, 0.81)]).find(g => g.id === "retention_90d");
    expect(gate?.pass).toBe(true);
  });
});
