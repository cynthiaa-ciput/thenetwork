import { describe, expect, test } from "vitest";
import { packCompatibleRateOf } from "../src/apps/exchange/world.ts";

describe("exchange pack compatible rate", () => {
  test("no matched pairs measured is NaN, not a measured 0 rate", () => {
    expect(packCompatibleRateOf(0, 0)).toBeNaN();
  });
  test("measured pairs are unchanged", () => {
    expect(packCompatibleRateOf(3, 4)).toBe(0.75);
    expect(packCompatibleRateOf(0, 4)).toBe(0);
  });
});
