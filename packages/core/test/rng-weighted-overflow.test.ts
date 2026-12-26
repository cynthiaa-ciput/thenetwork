import { describe, expect, test } from "vitest";
import { Rng } from "../src/rng.ts";

describe("Rng.weighted with huge finite weights", () => {
  test("equal 1e308 weights do not always draw the last item", () => {
    const picks = new Set<string>();
    for (let seed = 1; seed <= 50; seed++) {
      picks.add(new Rng(seed).weighted([["a", 1e308], ["b", 1e308]] as const));
    }
    expect(picks).toEqual(new Set(["a", "b"]));
  });

  test("ordinary weights keep their proportions", () => {
    let a = 0;
    for (let seed = 1; seed <= 400; seed++) {
      if (new Rng(seed).weighted([["a", 1], ["b", 3]] as const) === "a") a++;
    }
    expect(a).toBeGreaterThan(50);
    expect(a).toBeLessThan(150);
  });
});
