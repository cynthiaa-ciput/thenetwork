import { describe, expect, test } from "vitest";
import { meanInterval, paired } from "../src/paired";

describe("paired statistics with no observations", () => {
  test("empty inputs report NaN means instead of a measured-looking zero", () => {
    const p = paired([], []);
    expect(p.n).toBe(0);
    expect(p.meanA).toBeNaN();
    expect(p.meanB).toBeNaN();
    expect(p.diff).toBeNaN();
    expect(meanInterval([])).toContain("- per seed");
  });
  test("non-empty inputs are unchanged", () => {
    const p = paired([1, 2], [2, 4]);
    expect(p.meanA).toBe(1.5);
    expect(p.meanB).toBe(3);
    expect(p.diff).toBe(1.5);
    expect(meanInterval([2, 4])).toContain("3.00 per seed");
  });
});
