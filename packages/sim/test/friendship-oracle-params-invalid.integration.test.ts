import { describe, expect, test } from "vitest";
import { FriendshipOracle, ORACLE_PARAMS } from "../src/apps/friendship/oracle.ts";

describe("friendship oracle param validation", () => {
  test("non-finite or out-of-range thresholds and rates are refused", () => {
    expect(() => new FriendshipOracle([], 1, { ...ORACLE_PARAMS, good: NaN })).toThrow(RangeError);
    expect(() => new FriendshipOracle([], 1, { ...ORACLE_PARAMS, positive: 2 })).toThrow(RangeError);
    expect(() => new FriendshipOracle([], 1, { ...ORACLE_PARAMS, selfRate: NaN })).toThrow(RangeError);
    expect(() => new FriendshipOracle([], 1, { ...ORACLE_PARAMS, backout: -0.1 })).toThrow(RangeError);
  });
  test("default params still construct", () => {
    expect(new FriendshipOracle([], 1).P).toEqual(ORACLE_PARAMS);
  });
});
