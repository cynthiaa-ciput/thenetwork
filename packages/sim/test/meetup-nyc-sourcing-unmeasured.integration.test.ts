import { describe, expect, test } from "vitest";
import { aggregateMeetupRuns } from "../src/apps/meetup/metrics";
import { meetupOfficialGates } from "../src/apps/meetup/gates";
import type { MeetupRunResult } from "../src/apps/meetup/world";

const run = (held: number, attempts: number, allowed: number) => {
  const city = {
    pokemonTcgAttempts: 1, pokemonTcgLgsHits: 1, heldPerMemberMonth: held,
    loveNonActivityGameStorePicks: 0,
    externalSourcingAttempts: attempts, externalSourcingAllowed: allowed,
  };
  return {
    seed: 1, weeks: 8,
    counts: new Proxy({}, { get: () => 0 }),
    cities: { nyc: city, sf: city, la: city, chicago: city, miami: city },
  } as unknown as MeetupRunResult;
};
const sparseGate = (attempts: number, allowed: number) => {
  const m = aggregateMeetupRuns([run(1, 10, 0)], [run(2, attempts, allowed)]);
  return { m, gate: meetupOfficialGates(m, { quick: false }).find(g => g.id === "meetup_sparse_city_match_lift")! };
};

describe("meetup NYC external sourcing rate with no attempts", () => {
  test("zero attempts is unmeasured (NaN), not a clean zero, so the sparse-lift gate cannot pass on it", () => {
    const { m, gate } = sparseGate(0, 0);
    expect(m.sparseCityMatchLift).toBe(2);
    expect(m.nycExternalSourcingRate).toBeNaN();
    expect(gate.pass).toBe(false);
  });
  test("measured attempts with none allowed still read as zero and pass", () => {
    const { m, gate } = sparseGate(10, 0);
    expect(m.nycExternalSourcingRate).toBe(0);
    expect(gate.pass).toBe(true);
  });
});
