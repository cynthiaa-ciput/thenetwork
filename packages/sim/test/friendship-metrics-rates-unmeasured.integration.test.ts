import { describe, expect, test } from "vitest";
import { friendshipMetrics } from "../src/apps/friendship/metrics.ts";
import type { FriendshipRunResult } from "../src/apps/friendship/world.ts";

const empty = {
  matcher: "x", flows: [], meetups: [], contacts: [], valueDays: new Map(),
  world: { seed: 1, weeks: 4, personas: [], selfHangouts: 0,
    oracle: { P: { hall: { casual: 50, friend: 100 }, good: 0.5 }, p: () => { throw new Error("no personas"); } },
    state: { crews: [], city: "nyc", safetyHolds: [] },
    hours: new Map(), hoursByWeek: new Map(), mutual: new Set(),
    meetupsTogether: new Map(), selfTogether: new Map() },
} as unknown as FriendshipRunResult;

describe("friendship metrics rates", () => {
  test("nothing measured is NaN, not a measured 0 rate", () => {
    const m = friendshipMetrics(empty);
    for (const v of [m.probeYesRate, m.quorumRate, m.attendance, m.meanGroupSize,
      m.goodRate, m.meanEnjoy, m.repeatRate, m.repeatGroupRate, m.repeatRateWithHandoff,
      m.hoursPerMember, m.topPairHours, m.friendshipTrackShare, m.hallPaceShare,
      m.casualFriendShare, m.timeToFirstMeetup.shareWithMeetup, m.travel.meanSeat,
      m.travel.overTolerance, m.zeroMeetupShare, m.expected.perProposal,
      m.expected.perMember, m.safety.medianReachPerAdversary, m.safety.teen.introShare,
      m.safety.teen.groupShare, m.proposedByOpenness["anyone"]!.share,
      m.strataQuality.spendMismatchRate, m.strataQuality.reliabilitySpreadMean,
      m.strataQuality.dunbarAlignedShare, m.strataQuality.leastMiseryMean])
      expect(v).toBeNaN();
  });
});
