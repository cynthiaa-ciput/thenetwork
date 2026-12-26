import { describe, expect, test } from "vitest";
import { evaluateViralReferralAndLaneExpansion, sampleAttendanceRealism } from "../src/realism/calibratedWorld.ts";

describe("calibrated realism probability validation", () => {
  test("non-finite or out-of-range probabilities are refused", () => {
    expect(() => sampleAttendanceRealism({ seed: 1, memberId: "m1", meetingId: "x1", baseFlakiness: NaN })).toThrow(RangeError);
    expect(() => sampleAttendanceRealism({ seed: 1, memberId: "m1", meetingId: "x1", baseFlakiness: 2 })).toThrow(RangeError);
    expect(() => evaluateViralReferralAndLaneExpansion({ seed: 1, memberId: "m1", memberAge: 30, triggerEvent: "irl_intro", enjoymentOrRating: NaN, currentLanes: ["friendship"], priorReferralsCount: 0 })).toThrow(RangeError);
  });
  test("valid probabilities still sample", () => {
    expect(sampleAttendanceRealism({ seed: 1, memberId: "m1", meetingId: "x1", baseFlakiness: 0 }).showed).toBe(true);
    const out = evaluateViralReferralAndLaneExpansion({ seed: 1, memberId: "m1", memberAge: 30, triggerEvent: "irl_intro", enjoymentOrRating: 0.9, currentLanes: ["friendship"], priorReferralsCount: 0 });
    expect(out.referralProbability).toBeGreaterThanOrEqual(0);
  });
});
