import { describe, expect, test } from "vitest";
import { officialGates } from "../src/apps/career/gates";
import type { CareerMetrics } from "../src/apps/career/metrics";

const run = (underAppliedHires: number, gini: number) => ({
  hires: 2, probesDelivered: 10, interviewsPerHire: 1, retention90: 0.9,
  underApplied: { hires: underAppliedHires },
  congestion: { giniApplicationsPerJob: gini },
  impact: { rates: {}, ratio: {}, minAutomated: NaN, minHuman: NaN },
  safety: { scamReachByEmployer: [], minorsMatched: 0, unverifiedIntros: 0, noRangeIntros: 0 },
}) as unknown as CareerMetrics;
const gate = (p: CareerMetrics[], k: CareerMetrics[]) =>
  officialGates(p, k).find(g => g.id === "under_applied")!;

describe("career under-applied gate with a zero keyword baseline", () => {
  test("a zero keyword baseline does not fabricate a billion-x ratio", () => {
    const g = gate([run(1, 0.1)], [run(0, 0.2)]);
    expect(g.value).toContain("NaNx");
    expect(g.pass).toBe(false);
  });
  test("a measured keyword baseline is unchanged", () => {
    const g = gate([run(1, 0.1)], [run(1, 0.2)]);
    expect(g.value).toContain("1.00x");
    expect(g.pass).toBe(true);
  });
});
