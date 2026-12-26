import { describe, expect, test } from "vitest";
import { visibleProfiles } from "../src/apps/friendship/visible.ts";
import { DEFAULT_TOLERANCE, FT } from "@thenetwork/engine/src/packs/friendship/index.ts";

const snapshot = (tags: string[]) => ({
  now: 0,
  members: [{ id: "m1", age: 30, homeCity: "nyc" }],
  facets: [{ memberId: "m1", kind: "fact", tags }],
  presence: [], safetyHolds: [], feedback: [],
}) as any;

describe("friendship visible tolerance validation", () => {
  test("negative, infinite, or malformed tolerances fall back to the default", () => {
    for (const bad of ["-5", "Infinity", "abc"]) {
      const v = visibleProfiles(snapshot([`${FT.maxTravel}${bad}`])).get("m1" as any)!;
      expect(v.tolerance).toBe(DEFAULT_TOLERANCE);
    }
  });
  test("a valid stated tolerance is preserved", () => {
    const v = visibleProfiles(snapshot([`${FT.maxTravel}45`])).get("m1" as any)!;
    expect(v.tolerance).toBe(45);
  });
});
