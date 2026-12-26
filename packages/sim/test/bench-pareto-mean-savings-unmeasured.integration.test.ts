import { describe, expect, test } from "vitest";
import { runLlmParetoBenchmark } from "../src/bench/llm-pareto.ts";

describe("llm pareto benchmark means", () => {
  test("no comparisons measured is NaN, not a measured 0% saving", async () => {
    const r = await runLlmParetoBenchmark([], []);
    expect(r.comparisons).toEqual([]);
    expect(r.meanCallSavingsPct).toBeNaN();
    expect(r.meanTokenSavingsPct).toBeNaN();
    expect(r.meanPrecisionDelta).toBeNaN();
  });
});
