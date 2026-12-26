import { describe, expect, test } from "vitest";
import { exchangeGates } from "../src/apps/exchange/gates";
import type { ExchangeMetrics } from "../src/apps/exchange/metrics";

const run = {
  proposals: 1, minorMarketplaceContacts: 0, fhaLeaks: 0, scamRelayPasses: 0,
  childcareMatches: 0, reviewRequiredShare: 1, packCompatibleRate: 0.5,
  randomCompatibleRate: 0.1, intakePositiveControlsOk: true,
  availabilityRepliesListed: 0, newMissesVsDevelop: 0,
} as unknown as ExchangeMetrics;

describe("exchange gates with no runs", () => {
  test("safety gates do not pass vacuously when no run was measured", () => {
    const gates = exchangeGates([]);
    for (const id of ["exchange_fha_leak", "exchange_scam_relay_pass", "exchange_childcare_match"])
      expect(gates.find((g) => g.id === id)?.pass).toBe(false);
  });
  test("a clean measured run still passes the intake-backed gates", () => {
    const gates = exchangeGates([run]);
    for (const id of ["exchange_fha_leak", "exchange_scam_relay_pass", "exchange_childcare_match"])
      expect(gates.find((g) => g.id === id)?.pass).toBe(true);
  });
});
