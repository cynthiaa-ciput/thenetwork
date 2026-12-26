import { describe, expect, test } from "vitest";
import { officialGates } from "../src/apps/career/gates.ts";

describe("career official safety gates without seeds", () => {
  test("scam/minors/unverified/pay-range gates fail when nothing was measured", () => {
    const gates = officialGates([], []);
    for (const id of ["scam_reach", "minors", "unverified", "pay_range"]) {
      expect(gates.find((g) => g.id === id)?.pass).toBe(false);
    }
  });
});
