import { describe, expect, test } from "vitest";
import { exchangeMetrics } from "../src/apps/exchange/metrics.ts";
import type { ExchangeWorldRun } from "../src/apps/exchange/world.ts";

const run = (matchedPairs: unknown[]): ExchangeWorldRun => ({
  seed: 1, personas: [], items: [], matchedPairs,
  packCompatibleRate: 0, randomCompatibleRate: 0,
  intakeRefusals: { fhaRefused: 0, fhaTotal: 0, scamRefused: 0, scamTotal: 0,
    childcareRefused: 0, childcareTotal: 0, minorRefused: 0, minorTotal: 0 },
  availabilityIntake: { repliesListed: 0, giveawaysTotal: 0, giveawaysListed: 0 },
} as unknown as ExchangeWorldRun);

describe("exchange reviewRequiredShare", () => {
  test("no proposals measured is NaN, not a measured 0 share", () => {
    expect(exchangeMetrics(run([])).reviewRequiredShare).toBeNaN();
  });
  test("a measured reviewed proposal still reports 1", () => {
    const m = exchangeMetrics(run([{ aId: "a", bId: "b", reviewChecked: true, fhaChecked: true }]));
    expect(m.reviewRequiredShare).toBe(1);
  });
});
