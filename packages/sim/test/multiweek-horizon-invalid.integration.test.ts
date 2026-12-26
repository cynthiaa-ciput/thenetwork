import { describe, expect, test } from "vitest";
import { runMultiWeekExchangeLifecycle, runMultiWeekGigCofounderLifecycle } from "../src/realism/multiWeekLifecycles.ts";

describe("multi-week horizon validation", () => {
  test("non-finite or fractional horizons are refused", () => {
    expect(() => runMultiWeekGigCofounderLifecycle({ seed: 1, weeks: NaN })).toThrow(RangeError);
    expect(() => runMultiWeekGigCofounderLifecycle({ seed: 1, weeks: Infinity })).toThrow(RangeError);
    expect(() => runMultiWeekGigCofounderLifecycle({ seed: 1, weeks: 2.5 })).toThrow(RangeError);
    expect(() => runMultiWeekExchangeLifecycle({ seed: 1, days: NaN })).toThrow(RangeError);
    expect(() => runMultiWeekExchangeLifecycle({ seed: 1, days: Infinity })).toThrow(RangeError);
  });
  test("valid horizons still run", () => {
    expect(runMultiWeekGigCofounderLifecycle({ seed: 1, weeks: 2 }).weeks).toBe(2);
    expect(runMultiWeekExchangeLifecycle({ seed: 1, days: 14 }).days).toBe(14);
  });
});
