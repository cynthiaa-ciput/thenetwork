import { describe, expect, test } from "vitest";
import { distanceBucket } from "../src/apps/love/geo.ts";

describe("distanceBucket validation", () => {
  test("NaN and negative distances are refused, not bucketed", () => {
    expect(() => distanceBucket(NaN)).toThrow(RangeError);
    expect(() => distanceBucket(-1)).toThrow(RangeError);
  });
  test("valid distances keep their buckets", () => {
    expect(distanceBucket(1)).toBe("under 2 mi");
    expect(distanceBucket(7)).toBe("5-10 mi");
    expect(distanceBucket(Infinity)).toBe("25+ mi");
  });
});
