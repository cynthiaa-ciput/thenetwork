import { describe, expect, test } from "vitest";
import { summarize } from "../harness/experiment";

const persona = (id: string, adversarial?: string) => ({
  id, joinDay: 0,
  hidden: { adversarial, trueAge: 30, stratumArchetype: 0, economicCapital: 0, culturalEmbodied: 0, culturalInstitutional: 0, socialCapital: 0, symbolicPublicity: 0, peerPrestige: 0, compositeTier: 0, domainRungs: 0, lifeStage: 0, activeTransitions: 0, humorRegister: 0, depthPreference: 0, attachmentStyle: 0, spendComfortTier: 0, fitnessIntensity: 0, substanceProfile: 0, workIntensity: 0, weeklyAvailabilityMask: 0, exchangeGoals: 0, extractionPropensity: 0, discretionScore: 0, dunbarOpenSlots: 0 },
  public: { claimedAge: 30 },
});

describe("summarize expected value per member", () => {
  test("only honest participants count toward the per-member numerator", () => {
    const personas = [persona("honest-1"), persona("adv-1", "scammer")];
    const records = [
      { type: "run_start", t: 0, start: 0, seed: 1, config: { app: "ntwrk", days: 1 } },
      { type: "join", t: 0, memberId: "honest-1" },
      { type: "join", t: 0, memberId: "adv-1" },
      {
        type: "proposal", t: 1, source: "network",
        proposal: { id: "p1", participants: ["honest-1", "adv-1"], category: "friendship", objective: "meet" },
        oracle: {
          compatible: true, unsafe: false, flags: [],
          participants: {
            "honest-1": { acceptProb: 1, showProb: 1 },
            "adv-1": { acceptProb: 1, showProb: 1 },
          },
        },
      },
    ];
    const world = { personaList: () => personas, clock: { now: () => 86_400_000 } };
    const res = summarize("consent", 1, records as never, world as never);
    // One honest member in a value-1 proposal: 1 per member, not 2 (the
    // adversary seat is not part of the honest denominator).
    expect(res.expected.perProposal).toBe(1);
    expect(res.expected.perMember).toBe(1);
  });
});
