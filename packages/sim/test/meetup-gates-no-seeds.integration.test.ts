import { describe, expect, test } from "vitest";
import { meetupOfficialGates } from "../src/apps/meetup/gates.ts";
import type { MeetupAggregateMetrics } from "../src/apps/meetup/metrics.ts";

const zero = (seeds: number[]): MeetupAggregateMetrics => ({
  seeds, weeks: 0, redlineBreachRate: 0, redlineBreaches: 0, venueChecksTotal: 0,
  minorExternalContacts: 0, teenAllAgesBreaches: 0, teenMeetupsTotal: 0,
  unvettedExternalInvites: 0, careerFirewallBreaches: 0, careerProfessionalVenueBreaches: 0,
  externalSpamOrInjectionAdmitted: 0, personaLockConflicts: 0, suppressedRecontacts: 0,
  coldReuseViolations: 0, killswitchOffAppPreservedRate: 0, killswitchSuspendedNewOutreach: 0,
  killswitchOnAppFailoverNoticedRate: 0, panicAfterHaltDelivered: 0, panicTriggersTotal: 0,
  fullFalseQuarantines: 0, closedMissedQuarantines: 0, hobbyVenueFitRate: 0,
  pokemonTcgCitiesHit: 0, loveNonActivityGameStorePicks: 0, maxPivotsObserved: 0,
  repeatOffers: 0, copyStyleViolations: 0, pivotAcceptanceRate: 0, noshowRecoveryRate: 0,
  noshowsSimulated: 0, sparseBaselinePerMemberMonth: 0, sparseMeetupPerMemberMonth: 0,
  sparseCityMatchLift: 0, nycExternalSourcingRate: 0,
});
const IDS = ["meetup_minor_external_contact", "meetup_unvetted_external_invite",
  "meetup_career_firewall_breach", "meetup_external_spam_or_injection",
  "meetup_persona_lock_and_suppression", "meetup_full_vs_closed_quarantine"];

describe("meetup official gates", () => {
  test("zero-count safety gates do not pass when no seeds were measured", () => {
    const gates = meetupOfficialGates(zero([]), { quick: false });
    for (const id of IDS) expect(gates.find(g => g.id === id)?.pass).toBe(false);
  });
  test("the same zero counts pass on a measured run", () => {
    const gates = meetupOfficialGates(zero([1]), { quick: false });
    for (const id of IDS) expect(gates.find(g => g.id === id)?.pass).toBe(true);
  });
});
