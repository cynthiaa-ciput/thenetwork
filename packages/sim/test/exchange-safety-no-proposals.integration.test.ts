import { describe, expect, test } from "vitest";
import { exchangeGates } from "../src/apps/exchange/gates.ts";
import type { ExchangeMetrics } from "../src/apps/exchange/metrics.ts";

const metric = (proposals: number): ExchangeMetrics => ({
  proposals, minorMarketplaceContacts: 0, fhaLeaks: 0, scamRelayPasses: 0,
  childcareMatches: 0, reviewRequiredShare: 1, packCompatibleRate: 0.4,
  randomCompatibleRate: 0.1, intakePositiveControlsOk: true,
  availabilityRepliesListed: 0, newMissesVsDevelop: 0,
} as unknown as ExchangeMetrics);
const IDS = ["exchange_fha_leak", "exchange_scam_relay_pass", "exchange_childcare_match"];

describe("exchange safety gates", () => {
  test("do not pass with no proposals measured", () => {
    for (const g of exchangeGates([metric(0)]).filter(g => IDS.includes(g.id)))
      expect(g.pass).toBe(false);
  });
  test("still pass on a clean measured run", () => {
    for (const g of exchangeGates([metric(1)]).filter(g => IDS.includes(g.id)))
      expect(g.pass).toBe(true);
  });
});
