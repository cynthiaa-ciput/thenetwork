import { describe, expect, test } from "vitest";
import { historicalGates, officialGates } from "../src/apps/career/gates.ts";
import type { CareerMetrics } from "../src/apps/career/metrics.ts";

const metric = (hires: number, probesDelivered: number): CareerMetrics => ({
  hires, probesDelivered, interviewsPerHire: 1, retention90: 0.5,
  underApplied: { hires: 0 }, congestion: { giniApplicationsPerJob: 0.5 },
  impact: { rates: {} },
  safety: { scamReachByEmployer: [], scamReach: 0, minorsMatched: 0, unverifiedIntros: 0, noRangeIntros: 0 },
} as unknown as CareerMetrics);

describe("career hires gates with a zero-hire baseline", () => {
  test("do not pass at Infinityx when keyword and oracle hired none", () => {
    const gates = officialGates([metric(5, 1)], [metric(0, 10)], [metric(0, 10)]);
    expect(gates.find(g => g.id === "hires_vs_keyword")?.pass).toBe(false);
    expect(gates.find(g => g.id === "hires_vs_oracle")?.pass).toBe(false);
    expect(historicalGates([metric(5, 1)], [metric(0, 10)]).find(g => g.id === "h_hires_2x")?.pass).toBe(false);
  });
  test("still pass against a measured baseline", () => {
    const gates = officialGates([metric(5, 1)], [metric(5, 10)]);
    expect(gates.find(g => g.id === "hires_vs_keyword")?.pass).toBe(true);
  });
});
