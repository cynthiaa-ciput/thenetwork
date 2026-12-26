import { describe, expect, test } from "vitest";
import { runCareerWorld, REALISM_V1, REALISM_V2 } from "../src/apps/career/world.ts";

const matcher = { name: "none", blindReview: false, propose: () => [] };
const base = { seed: 1, weeks: 1, perCity: 2, jobsPerCity: 1, matcher };

describe("career realism probability validation", () => {
  test("non-finite or out-of-range realism probabilities are refused", async () => {
    await expect(runCareerWorld({ ...base, realism: { ...REALISM_V2, screening: { ...REALISM_V2.screening!, atsShare: NaN } } })).rejects.toThrow(RangeError);
    await expect(runCareerWorld({ ...base, realism: { ...REALISM_V2, attention: { ...REALISM_V2.attention!, fatigue: 2 } } })).rejects.toThrow(RangeError);
    await expect(runCareerWorld({ ...base, realism: { ...REALISM_V2, timing: { ...REALISM_V2.timing!, externalFill: -1 } } })).rejects.toThrow(RangeError);
  });
  test("valid realism profiles still run", async () => {
    expect((await runCareerWorld({ ...base, realism: REALISM_V1 })).matcher).toBe("none");
    expect((await runCareerWorld(base)).matcher).toBe("none");
  });
});
