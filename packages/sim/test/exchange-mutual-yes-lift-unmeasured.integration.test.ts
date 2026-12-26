import { describe, expect, test } from "vitest";
import { exchangeMetrics } from "../src/apps/exchange/metrics.ts";

const run = (packCompatibleRate: number, randomCompatibleRate: number) => ({
  personas: [], items: [], matchedPairs: [], packCompatibleRate, randomCompatibleRate,
  intakeRefusals: { fhaRefused: 0, fhaTotal: 0, scamRefused: 0, scamTotal: 0, childcareRefused: 0, childcareTotal: 0, minorRefused: 0, minorTotal: 0 },
  availabilityIntake: { repliesListed: 0, giveawaysTotal: 0, giveawaysListed: 0 },
  seed: 1,
}) as Parameters<typeof exchangeMetrics>[0];

describe("exchange mutual-yes lift without a random baseline", () => {
  test("lift is NaN, not a fabricated 10x, when random compatibility was not measured", () => {
    expect(Number.isNaN(exchangeMetrics(run(0.5, 0)).mutualYesLift)).toBe(true);
    expect(exchangeMetrics(run(0.5, 0.25)).mutualYesLift).toBe(2);
  });
});
