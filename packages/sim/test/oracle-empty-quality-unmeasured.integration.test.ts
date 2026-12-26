import { describe, expect, test } from "vitest";
import { Oracle } from "../src/oracle.ts";

describe("oracle empty proposal", () => {
  test("quality and min enjoyment are NaN when no participant was measured", () => {
    const v = new Oracle([], 1, 0).evaluate(
      { id: "empty", kind: "intro", participants: [], city: "nyc" });
    expect(v.quality).toBeNaN();
    expect(v.minEnjoyment).toBeNaN();
    expect(v.compatible).toBe(false);
  });
});
