import { describe, expect, test } from "vitest";
import { relayRole, simPhotoConsent } from "../src/apps/love/relay.ts";

const p = { id: "member-1", hidden: { adversary: undefined, isMinor: false } } as never;

describe("love relay share validation", () => {
  test("non-finite or out-of-range role and consent shares are refused", () => {
    expect(() => relayRole(p, { contactFisher: NaN, ratingProber: 0.03 })).toThrow(RangeError);
    expect(() => relayRole(p, { contactFisher: 0.03, ratingProber: 2 })).toThrow(RangeError);
    expect(() => simPhotoConsent(p, NaN)).toThrow(RangeError);
    expect(() => simPhotoConsent(p, 2)).toThrow(RangeError);
  });
  test("defaults and boundary shares still work", () => {
    expect(["honest", "contact_fisher", "rating_prober"]).toContain(relayRole(p));
    expect(simPhotoConsent(p, 0)).toBe(false);
    expect(simPhotoConsent(p, 1)).toBe(true);
  });
});
