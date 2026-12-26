import { describe, expect, test } from "vitest";
import { loveRelayAdversarial } from "../src/apps/love/adversarial.ts";

describe("love adversarial size validation", () => {
  test("non-finite or fractional sizes are refused", () => {
    expect(() => loveRelayAdversarial(1, { pairs: NaN })).toThrow(RangeError);
    expect(() => loveRelayAdversarial(1, { pairs: Infinity })).toThrow(RangeError);
    expect(() => loveRelayAdversarial(1, { pairs: 1.5 })).toThrow(RangeError);
    expect(() => loveRelayAdversarial(1, { perCity: NaN })).toThrow(RangeError);
  });
  test("valid sizes still run every scenario", () => {
    expect(loveRelayAdversarial(1, { perCity: 60, pairs: 1 }).length).toBe(7);
  });
});
