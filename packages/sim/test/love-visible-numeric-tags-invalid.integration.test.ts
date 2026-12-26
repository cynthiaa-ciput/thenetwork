import { describe, expect, test } from "vitest";
import { visibleProfiles } from "../src/apps/love/visible.ts";

const snapshot = (tags: string[]) => ({
  now: 0,
  members: [{ id: "m1", name: "M", age: 30, homeCity: "nyc", state: "active", prefs: { romanceOptIn: true } }],
  facets: [{ memberId: "m1", kind: "fact", tags, scope: "shareable" }],
  presence: [],
}) as any;

describe("love visible numeric tag validation", () => {
  test("malformed numeric tags read as not asked yet", () => {
    const v = visibleProfiles(snapshot(["love:zip:10003", "romance:age:abc-def", "love:max_miles:abc", "love:scope:radius:xyz"])).get("m1" as any)!;
    expect(v.ageRange).toBeUndefined();
    expect(v.maxMiles).toBeUndefined();
    expect(v.scope).toBeUndefined();
    const reversed = visibleProfiles(snapshot(["romance:age:35-25", "love:max_miles:-3"])).get("m1" as any)!;
    expect(reversed.ageRange).toBeUndefined();
    expect(reversed.maxMiles).toBeUndefined();
  });
  test("valid numeric tags are preserved", () => {
    const v = visibleProfiles(snapshot(["love:zip:10003", "romance:age:25-35", "love:max_miles:10", "love:scope:radius:12"])).get("m1" as any)!;
    expect(v.ageRange).toEqual([25, 35]);
    expect(v.maxMiles).toBe(10);
    expect(v.scope).toEqual({ mode: "radius", zip: "10003", miles: 12 });
  });
});
