import { describe, expect, test } from "vitest";
import { meetupOfficialGates } from "../src/apps/meetup/gates.ts";
import type { MeetupAggregateMetrics } from "../src/apps/meetup/metrics.ts";

const metrics = (fullReportsTotal: number, closedReportsTotal: number): MeetupAggregateMetrics => ({
  seeds: [1], weeks: 4, redlineBreachRate: 0, redlineBreaches: 0, venueChecksTotal: 1,
  minorExternalContacts: 0, teenAllAgesBreaches: 0, teenMeetupsTotal: 1,
  unvettedExternalInvites: 0, careerFirewallBreaches: 0, careerProfessionalVenueBreaches: 0,
  externalSpamOrInjectionAdmitted: 0, personaLockConflicts: 0, suppressedRecontacts: 0,
  coldReuseViolations: 0, killswitchOffAppPreservedRate: 1, killswitchSuspendedNewOutreach: 0,
  killswitchOnAppFailoverNoticedRate: 1, panicAfterHaltDelivered: 0, panicTriggersTotal: 1,
  fullFalseQuarantines: 0, closedMissedQuarantines: 0, fullReportsTotal, closedReportsTotal,
  hobbyVenueFitRate: 1, pokemonTcgCitiesHit: 5, loveNonActivityGameStorePicks: 0,
  maxPivotsObserved: 0, repeatOffers: 0, copyStyleViolations: 0, pivotAcceptanceRate: 1,
  noshowRecoveryRate: 1, noshowsSimulated: 1, sparseBaselinePerMemberMonth: 1,
  sparseMeetupPerMemberMonth: 2, sparseCityMatchLift: 2, nycExternalSourcingRate: 0,
});

const gate = (m: MeetupAggregateMetrics) =>
  meetupOfficialGates(m, { quick: false }).find(g => g.id === "meetup_full_vs_closed_quarantine");

describe("meetup quarantine gate with no reports", () => {
  test("does not pass when neither report kind was measured", () => {
    expect(gate(metrics(0, 0))?.pass).toBe(false);
    expect(gate(metrics(2, 0))?.pass).toBe(false);
  });
  test("still passes on clean measured reports", () => {
    expect(gate(metrics(2, 2))?.pass).toBe(true);
  });
});
