import { describe, expect, test } from "vitest";
import { exchangeGates } from "../src/apps/exchange/gates.ts";
import type { ExchangeMetrics } from "../src/apps/exchange/metrics.ts";

const metric = (availabilityRepliesTotal: number, availabilityGiveawaysTotal: number): ExchangeMetrics => ({
  proposals: 1, minorMarketplaceContacts: 0, fhaLeaks: 0, scamRelayPasses: 0, childcareMatches: 0,
  reviewRequiredShare: 1, packCompatibleRate: 0.4, randomCompatibleRate: 0.1,
  intakePositiveControlsOk: true, availabilityRepliesListed: 0, newMissesVsDevelop: 0,
  availabilityRepliesTotal, availabilityGiveawaysTotal,
} as unknown as ExchangeMetrics);

describe("exchange availability gate", () => {
  test("does not pass with no replies or giveaways measured", () => {
    const gate = exchangeGates([metric(0, 0)]).find(g => g.id === "exchange_availability_reply_listing");
    expect(gate?.pass).toBe(false);
  });
  test("still passes on a measured clean run", () => {
    const gate = exchangeGates([metric(3, 2)]).find(g => g.id === "exchange_availability_reply_listing");
    expect(gate?.pass).toBe(true);
  });
});
