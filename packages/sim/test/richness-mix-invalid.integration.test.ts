import { describe, expect, test } from "vitest";
import { Rng } from "@thenetwork/core";
import { assignRichness, type RichnessCandidate } from "../src/sources.ts";

describe("assignRichness mix", () => {
  const cands: RichnessCandidate[] = Array.from({ length: 10 }, (_, i) => ({
    id: `m${i}`, archetype: "regular", tenureDays: 30,
  }));
  test("an all-zero mix is refused instead of silently dropping candidates", () => {
    expect(() => assignRichness(cands, new Rng(1),
      { minimal: 0, light: 0, medium: 0, rich: 0, very_rich: 0 })).toThrow(RangeError);
    expect(() => assignRichness(cands, new Rng(1), { minimal: Number.NaN })).toThrow(RangeError);
  });
  test("a valid mix still assigns every candidate", () => {
    expect(assignRichness(cands, new Rng(1)).size).toBe(10);
  });
});
