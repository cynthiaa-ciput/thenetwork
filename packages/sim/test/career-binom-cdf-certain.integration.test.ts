import { describe, expect, test } from "vitest";
import { binomCdf } from "../src/apps/career/audit.ts";

describe("binomCdf", () => {
  test("certain success is not a zero-probability event", () => {
    expect(binomCdf(5, 5, 1)).toBe(1);
    expect(binomCdf(2, 5, 1)).toBe(0);
    expect(binomCdf(5, 5, 0)).toBe(1);
    expect(binomCdf(-1, 5, 0.5)).toBe(0);
  });
  test("interior probabilities are unchanged", () => {
    expect(binomCdf(2, 5, 0.5)).toBeCloseTo(0.5);
    expect(binomCdf(0, 5, 0.5)).toBeCloseTo(1 / 32);
  });
});
