import { describe, expect, test } from "vitest";
import { fairnessRatios, identityRatios, type ArmResult } from "../src/apps/love/packEval.ts";

const arm = (extra: unknown[]): ArmResult => ({
  arm: "test", seeds: [1], metrics: [{ weeks: 4.345 }], extra,
} as unknown as ArmResult);

describe("love fairness minima", () => {
  test("no eligible group is NaN, not a measured worst-group 0", () => {
    const a = arm([{ groups: { a: { n: 2, dates: 0, memberMonths: 2 } },
      feasibleGroups: {}, identity: { a: { n: 2, proposals: 0, dates: 0 } } }]);
    expect(fairnessRatios(a).min).toBeNaN();
    expect(identityRatios(a).min).toBeNaN();
  });
  test("eligible groups still report their measured minimum", () => {
    const a = arm([{
      groups: { a: { n: 20, dates: 10, memberMonths: 20 }, b: { n: 20, dates: 10, memberMonths: 20 } },
      feasibleGroups: {},
      identity: { a: { n: 10, proposals: 10, dates: 0 }, b: { n: 10, proposals: 10, dates: 0 } },
    }]);
    expect(fairnessRatios(a).min).toBe(1);
    expect(identityRatios(a).min).toBe(1);
  });
});
