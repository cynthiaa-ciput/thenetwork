import { describe, expect, test } from "vitest";
import { BODY_TYPE_DEFAULTS, bodyPref, bodyPrefStated, bodyTerm, ratedBodyType } from "../src/apps/love/bodyType.ts";

const id = "member-1" as never;

describe("body type model validation", () => {
  test("non-finite or out-of-range shares and weight are refused", () => {
    expect(() => bodyPref(id, { ...BODY_TYPE_DEFAULTS, prefShare: NaN })).toThrow(RangeError);
    expect(() => bodyPrefStated(id, { ...BODY_TYPE_DEFAULTS, statedShare: 2 })).toThrow(RangeError);
    expect(() => ratedBodyType(id, { ...BODY_TYPE_DEFAULTS, raterAccuracy: -0.1 })).toThrow(RangeError);
    expect(() => bodyTerm(id, id, { ...BODY_TYPE_DEFAULTS, weight: Infinity })).toThrow(RangeError);
  });
  test("the default model still works", () => {
    expect(() => bodyPref(id, BODY_TYPE_DEFAULTS)).not.toThrow();
    expect(typeof bodyPrefStated(id, BODY_TYPE_DEFAULTS)).toBe("boolean");
    expect(Number.isFinite(bodyTerm(id, id, BODY_TYPE_DEFAULTS))).toBe(true);
  });
});
