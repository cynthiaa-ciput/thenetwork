import { describe, expect, it } from "vitest";
import { buildWeeklyAvailabilityMask, weeklyMaskOverlapHours } from "../src/spatialIndex.ts";

const FULL = new Uint32Array(6).fill(0xffffffff);
const hours = (texts: string[]): number =>
  weeklyMaskOverlapHours(buildWeeklyAvailabilityMask(undefined, texts), 0, FULL, 0);

describe("buildWeeklyAvailabilityMask contrastive affirmation", () => {
  it("a contrastive 'mornings do' after a refusal states mornings, not refuses them too", () => {
    expect(hours(["evenings don't work, mornings do"])).toBe(35);
    expect(hours(["Monday doesn't work, Tuesday does"])).toBe(14);
    expect(hours(["evenings don't work, mornings are fine"])).toBe(35);
  });

  it("a bare list after a refusal still carries the refusal", () => {
    expect(hours(["Busy Monday, Tuesday"])).toBe(120);
    expect(hours(["free weekdays except Monday, Tuesday"])).toBe(42);
  });
});
