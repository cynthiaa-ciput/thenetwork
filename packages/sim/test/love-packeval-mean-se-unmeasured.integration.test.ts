import { describe, expect, test } from "vitest";
import { mean, se } from "../src/apps/love/packEval.ts";

describe("love packEval mean/se", () => {
  test("no seeds measured is NaN, not a measured 0 mean or 0 SE", () => {
    expect(mean([])).toBeNaN();
    expect(se([])).toBeNaN();
    expect(se([5])).toBeNaN();
  });
  test("measured seeds still report their mean and SE", () => {
    expect(mean([1, 3])).toBe(2);
    expect(se([1, 3])).toBe(1);
  });
});
