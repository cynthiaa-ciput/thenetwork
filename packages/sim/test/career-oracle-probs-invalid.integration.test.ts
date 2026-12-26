import { describe, expect, test } from "vitest";
import { CareerOracle, ORACLE_PARAMS } from "../src/apps/career/oracle.ts";

const emptyPop = { candidates: [], companies: [], jobs: [], sealed: new Map() };

describe("career oracle probability validation", () => {
  test("non-finite or out-of-range probabilities are refused", () => {
    expect(() => new CareerOracle(emptyPop, 1, { ...ORACLE_PARAMS, discriminate: NaN })).toThrow(RangeError);
    expect(() => new CareerOracle(emptyPop, 1, { ...ORACLE_PARAMS, discriminate: 2 })).toThrow(RangeError);
    expect(() => new CareerOracle(emptyPop, 1, { ...ORACLE_PARAMS, showUp: Infinity })).toThrow(RangeError);
  });
  test("default params still construct", () => {
    expect(new CareerOracle(emptyPop, 1).P).toBe(ORACLE_PARAMS);
  });
});
