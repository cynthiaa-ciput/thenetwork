import { describe, expect, test } from "vitest";
import { LoveBehavior } from "../src/apps/love/behavior.ts";

const oracle = { p: () => ({ hidden: { replyProb: 1 } }) } as never;
const behavior = new LoveBehavior(oracle, 1);
const id = "member-1" as never;

describe("love behavior probability validation", () => {
  test("non-finite or out-of-range probabilities are refused", () => {
    expect(() => behavior.relayDetects(id, "c", NaN)).toThrow(RangeError);
    expect(() => behavior.relayFalsePositive(id, "c", 2)).toThrow(RangeError);
    expect(() => behavior.checkinReports(id, "c", "harassment", NaN)).toThrow(RangeError);
    expect(() => behavior.agreesToWiden(id, 0, -0.1)).toThrow(RangeError);
  });
  test("boundary probabilities still work", () => {
    expect(behavior.relayDetects(id, "c", 0)).toBe(false);
    expect(behavior.relayDetects(id, "c", 1)).toBe(true);
    expect(behavior.agreesToWiden(id, 0, 1)).toBe(true);
  });
});
