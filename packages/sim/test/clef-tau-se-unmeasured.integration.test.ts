import { describe, expect, test } from "vitest";
import { tauStandardError } from "../src/apps/love/clefSynth.ts";

describe("clef label curve tau standard error", () => {
  test("fewer than two seeds measured is NaN, not a measured 0 SE", () => {
    expect(tauStandardError([])).toBeNaN();
    expect(tauStandardError([0.4])).toBeNaN();
  });
  test("measured seeds still report their SE", () => {
    expect(tauStandardError([0, 2])).toBe(1);
  });
});
