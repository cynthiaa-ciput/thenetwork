import { describe, expect, test } from "vitest";
import { aggregateMeetupRuns } from "../src/apps/meetup/metrics.ts";
import type { MeetupRunResult } from "../src/apps/meetup/world.ts";

const city = { heldPerMemberMonth: 0, externalSourcingAttempts: 0, externalSourcingAllowed: 0,
  pokemonTcgAttempts: 1, pokemonTcgLgsHits: 1, loveNonActivityGameStorePicks: 0 };
const counts = Object.fromEntries([
  "venueChecksTotal","redlineBreaches","minorExternalContacts","teenMeetupsTotal","teenAllAgesBreaches",
  "externalInvitesTotal","unvettedExternalInvites","careerFirewallReadsAttempted","careerFirewallBreaches",
  "careerProfessionalVenueBreaches","externalSpamOrInjectionAttempts","externalSpamOrInjectionAdmitted",
  "personaLockConflicts","suppressedRecontacts","coldReuseViolations","killswitchOffAppTotal",
  "killswitchOffAppPreserved","killswitchSuspendedNewOutreach","killswitchOnAppProbedTotal",
  "killswitchOnAppFailoverNoticed","panicTriggersTotal","panicAfterHaltDelivered","fullReportsTotal",
  "fullPivotsTriggered","fullFalseQuarantines","closedReportsTotal","closedPivotsTriggered",
  "closedMissedQuarantines","hobbyMeetupsTotal","hobbyVenueFitHits","pivotFlowsAttempted",
  "pivotFlowsAccepted","maxPivotsObserved","repeatOffers","copyStyleViolations","noshowsSimulated",
  "noshowsRecovered"].map(k => [k, 0]));
const run = { seed: 1, weeks: 8, counts,
  cities: { nyc: city, sf: city, la: city, chicago: city, miami: city } } as unknown as MeetupRunResult;

describe("meetup pokemon TCG cities", () => {
  test("no runs measured hits no city, not all five", () => {
    expect(aggregateMeetupRuns([], []).pokemonTcgCitiesHit).toBe(0);
  });
  test("a measured run hitting every city still counts five", () => {
    expect(aggregateMeetupRuns([], [run]).pokemonTcgCitiesHit).toBe(5);
  });
});
