import { describe, expect, test } from "vitest";
import { historicalGates } from "../src/apps/career/gates.ts";

const zeroHires = {
  hires: 0, retention90: 0, interviewsPerHire: 0,
  underApplied: { hires: 0 }, impact: { rates: {} },
  safety: { scamReach: 0, minorsMatched: 0 },
} as unknown as Parameters<typeof historicalGates>[0][number];

describe("career historical gates without measured seeds/hires", () => {
  test("scam/minors gates fail with no seeds; retention fails when neither arm hired", () => {
    const empty = historicalGates([], []);
    for (const id of ["h_scam", "h_minors", "h_retention"]) {
      expect(empty.find((g) => g.id === id)?.pass).toBe(false);
    }
    const zero = historicalGates([zeroHires], [zeroHires]);
    expect(zero.find((g) => g.id === "h_retention")?.pass).toBe(false);
  });
});
