import { describe, expect, test } from "vitest";
import { loveMetrics } from "../src/apps/love/metrics.ts";
import type { LoveRunResult } from "../src/apps/love/world.ts";

const persona = (id: string, gender: string) => ({
  id, hidden: { isMinor: false, adversary: undefined, desirability: 0.5, attachmentStyle: "secure" },
  stated: { matchGender: gender, orientation: "straight", claimedAge: 30 },
});
const run = (personas: unknown[], flows: unknown[]): LoveRunResult => ({
  matcher: "test", flows,
  world: { seed: 1, weeks: 8, personas,
    oracle: { byId: new Map((personas as { id: string }[]).map(p => [p.id, p])) } },
} as unknown as LoveRunResult);
const women = Array.from({ length: 15 }, (_, i) => persona(`w${i}`, "woman"));
const men = Array.from({ length: 15 }, (_, i) => persona(`m${i}`, "man"));

describe("love fairness min/max date ratio", () => {
  test("no qualifying group, or no dates at all, is NaN not a measured 0", () => {
    expect(loveMetrics(run([], [])).fairness.minMaxDateRatio).toBeNaN();
    expect(loveMetrics(run([...women, ...men], [])).fairness.minMaxDateRatio).toBeNaN();
  });
  test("a measured group with dates against one without still reads 0", () => {
    const flow = { first: "w0", partner: "w1", stage: "date", day: 1,
      outcome: { quality: 1 }, good: true, secondDate: false,
      expected: { good: 0, second: 0 } };
    expect(loveMetrics(run([...women, ...men], [flow])).fairness.minMaxDateRatio).toBe(0);
  });
});
