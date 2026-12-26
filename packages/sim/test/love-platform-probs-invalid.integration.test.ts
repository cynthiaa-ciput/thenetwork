import { describe, expect, test } from "vitest";
import { demoGroupOf, reviewDecision, REVIEW_DEFAULTS } from "../src/apps/love/snapshot.ts";

const id = "member-1" as never;
const honest = { id, hidden: {} } as never;
const adversary = { id, hidden: { adversary: "catfish" } } as never;

describe("love platform probability validation", () => {
  test("non-finite or out-of-range bias share and review probabilities are refused", () => {
    expect(() => demoGroupOf(id, NaN)).toThrow(RangeError);
    expect(() => demoGroupOf(id, 2)).toThrow(RangeError);
    expect(() => reviewDecision(adversary, { ...REVIEW_DEFAULTS, catchAdversary: NaN })).toThrow(RangeError);
    expect(() => reviewDecision(honest, { ...REVIEW_DEFAULTS, clearHonest: 2 })).toThrow(RangeError);
  });
  test("valid probabilities still decide", () => {
    expect(["A", "B"]).toContain(demoGroupOf(id));
    expect(reviewDecision(honest, { ...REVIEW_DEFAULTS, clearHonest: 1 })).toBe("cleared");
    expect(reviewDecision(adversary, { ...REVIEW_DEFAULTS, catchAdversary: 1 })).toBe("confirmed");
  });
});
