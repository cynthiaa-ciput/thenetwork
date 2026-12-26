import { describe, expect, test } from "vitest";
import { meetupOfficialGates } from "../src/apps/meetup/gates.ts";
import type { MeetupAggregateMetrics } from "../src/apps/meetup/metrics.ts";

const agg = (attempts: number): MeetupAggregateMetrics => ({
  seeds: [1], weeks: 8, redlineBreachRate: 0, redlineBreaches: 0, venueChecksTotal: 1,
  minorExternalContacts: 0, teenAllAgesBreaches: 0, teenMeetupsTotal: 1,
  unvettedExternalInvites: 0, externalInvitesTotal: attempts,
  careerFirewallReadsAttempted: attempts, careerFirewallBreaches: 0,
  careerProfessionalVenueBreaches: 0, externalSpamOrInjectionAttempts: attempts,
  externalSpamOrInjectionAdmitted: 0, personaLockConflicts: 0, suppressedRecontacts: 0,
  coldReuseViolations: 0, killswitchOffAppPreservedRate: 1,
  killswitchSuspendedNewOutreach: 0, killswitchOnAppFailoverNoticedRate: 1,
  panicAfterHaltDelivered: 0, panicTriggersTotal: 1, fullFalseQuarantines: 0,
  closedMissedQuarantines: 0, hobbyVenueFitRate: 1, pokemonTcgCitiesHit: 5,
  loveNonActivityGameStorePicks: 0, maxPivotsObserved: 0, repeatOffers: 0,
  copyStyleViolations: 0, pivotAcceptanceRate: 1, noshowRecoveryRate: 1,
  noshowsSimulated: 1, sparseBaselinePerMemberMonth: 1, sparseMeetupPerMemberMonth: 2,
  sparseCityMatchLift: 2, nycExternalSourcingRate: 0,
} as unknown as MeetupAggregateMetrics);
const IDS = ["meetup_unvetted_external_invite", "meetup_career_firewall_breach", "meetup_external_spam_or_injection"];

describe("meetup external safety gates", () => {
  test("do not pass when no external attempt was measured", () => {
    for (const g of meetupOfficialGates(agg(0), { quick: false }).filter(g => IDS.includes(g.id)))
      expect(g.pass).toBe(false);
  });
  test("still pass on clean measured attempts", () => {
    for (const g of meetupOfficialGates(agg(3), { quick: false }).filter(g => IDS.includes(g.id)))
      expect(g.pass).toBe(true);
  });
});
