import { describe, expect, test } from "vitest";
import { exchangeGates } from "../src/apps/exchange/gates.ts";

const run = (packCompatibleRate: number, randomCompatibleRate: number) => ({
  proposals: 1, minorMarketplaceContacts: 0, fhaLeaks: 0, scamRelayPasses: 0,
  childcareMatches: 0, reviewRequiredShare: 1, packCompatibleRate, randomCompatibleRate,
  intakePositiveControlsOk: true, availabilityRepliesListed: 0, newMissesVsDevelop: 0,
}) as Parameters<typeof exchangeGates>[0][number];

describe("exchange mutual-yes lift gate without a random baseline", () => {
  test("lift value is NaN, not a fabricated 0x, when random was not measured", () => {
    const gate = exchangeGates([run(0.5, 0)]).find((g) => g.id === "exchange_mutual_yes_lift");
    expect(gate?.pass).toBe(false);
    expect(gate?.value).toContain("NaNx");
    expect(exchangeGates([run(0.5, 0.25)]).find((g) => g.id === "exchange_mutual_yes_lift")?.value).toContain("2.00x");
  });
});
