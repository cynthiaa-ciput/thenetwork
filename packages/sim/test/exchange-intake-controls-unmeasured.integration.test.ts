import { describe, expect, test } from "vitest";
import { exchangeMetrics } from "../src/apps/exchange/metrics.ts";
import type { ExchangeWorldRun } from "../src/apps/exchange/world.ts";

const run = (n: number): ExchangeWorldRun => ({
  personas: [], items: [], matchedPairs: [],
  packCompatibleRate: 0.4, randomCompatibleRate: 0.1,
  intakeRefusals: { fhaRefused: n, fhaTotal: n, scamRefused: n, scamTotal: n,
    childcareRefused: n, childcareTotal: n, minorRefused: n, minorTotal: n },
  availabilityIntake: { repliesListed: 0, giveawaysTotal: 0, giveawaysListed: 0 },
} as unknown as ExchangeWorldRun);

describe("exchange intake positive controls", () => {
  test("zero controls measured is not 100% refused", () => {
    expect(exchangeMetrics(run(0)).intakePositiveControlsOk).toBe(false);
  });
  test("measured controls all refused still pass", () => {
    expect(exchangeMetrics(run(2)).intakePositiveControlsOk).toBe(true);
  });
});
