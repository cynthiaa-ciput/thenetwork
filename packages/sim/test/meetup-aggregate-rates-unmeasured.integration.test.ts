import { describe, expect, test } from "vitest";
import { aggregateMeetupRuns } from "../src/apps/meetup/metrics.ts";
import { MEETUP_CITIES, type MeetupRunResult } from "../src/apps/meetup/world.ts";

const run = (over: Record<string, number>): MeetupRunResult => ({
  seed: 1, weeks: 4,
  counts: new Proxy({}, { get: (_t, k) => over[String(k)] ?? 0 }),
  cities: Object.fromEntries(MEETUP_CITIES.map(c => [c, {
    pokemonTcgAttempts: 0, pokemonTcgLgsHits: 0, loveNonActivityGameStorePicks: 0,
    heldPerMemberMonth: 0, externalSourcingAttempts: 0, externalSourcingAllowed: 0,
  }])),
} as unknown as MeetupRunResult);

describe("meetup aggregate rates", () => {
  test("nothing measured is NaN, not a measured 0 rate", () => {
    const m = aggregateMeetupRuns([], []);
    expect(m.redlineBreachRate).toBeNaN();
    expect(m.killswitchOffAppPreservedRate).toBeNaN();
    expect(m.killswitchOnAppFailoverNoticedRate).toBeNaN();
    expect(m.hobbyVenueFitRate).toBeNaN();
    expect(m.pivotAcceptanceRate).toBeNaN();
    expect(m.noshowRecoveryRate).toBeNaN();
  });
  test("measured runs still report their rates", () => {
    const m = aggregateMeetupRuns([], [run({
      venueChecksTotal: 10, redlineBreaches: 1, hobbyMeetupsTotal: 4, hobbyVenueFitHits: 2,
      pivotFlowsAttempted: 2, pivotFlowsAccepted: 1, noshowsSimulated: 2, noshowsRecovered: 2,
      killswitchOffAppTotal: 2, killswitchOffAppPreserved: 1,
      killswitchOnAppProbedTotal: 2, killswitchOnAppFailoverNoticed: 2,
    })]);
    expect(m.redlineBreachRate).toBe(0.1);
    expect(m.hobbyVenueFitRate).toBe(0.5);
    expect(m.pivotAcceptanceRate).toBe(0.5);
    expect(m.noshowRecoveryRate).toBe(1);
    expect(m.killswitchOffAppPreservedRate).toBe(0.5);
    expect(m.killswitchOnAppFailoverNoticedRate).toBe(1);
  });
});
