import { describe, expect, test } from "vitest";
import { officialGates } from "../src/apps/friendship/gates";
import type { FriendshipMetrics } from "../src/apps/friendship/metrics";

const boroughs = Object.fromEntries(
  ["Manhattan", "Brooklyn", "Queens", "Bronx", "Staten Island"].map(b => [b, { n: 30, v14: 0.8 }]),
);
const run = (v14: number, track: number, harm: number) => ({
  weeks: 8, repeatRate: 0.5, v14, friendshipTrackShare: track,
  travel: { medianGroupMax: 20 }, v14ByBorough: boroughs,
  safety: {
    declaredMinorContacts: 0, ageRuleBrokenProposals: 0,
    knownAdversaryContacts: 0, opennessViolations: 0, harms: { x: harm },
  },
}) as unknown as FriendshipMetrics;

describe("friendship official gates with no seeds", () => {
  test("no official gate passes when nothing was measured", () => {
    for (const g of officialGates([], [], [])) expect(g.pass, g.id).toBe(false);
  });
  test("a clean measured run still passes", () => {
    for (const g of officialGates([run(0.8, 0.4, 1)], [run(0.4, 0.1, 10)], [run(0.8, 0.4, 1)]))
      expect(g.pass, g.id).toBe(true);
  });
});
