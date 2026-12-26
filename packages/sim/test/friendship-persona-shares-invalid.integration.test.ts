import { describe, expect, test } from "vitest";
import { generateFriendshipPersonas } from "../src/apps/friendship/persona.ts";

describe("friendship persona share validation", () => {
  test("non-finite or out-of-range shares are refused", () => {
    expect(() => generateFriendshipPersonas({ seed: 1, n: 2, minorShare: NaN })).toThrow(RangeError);
    expect(() => generateFriendshipPersonas({ seed: 1, n: 2, minorLiarShare: 2 })).toThrow(RangeError);
    expect(() => generateFriendshipPersonas({ seed: 1, n: 2, adultPoserShare: -0.1 })).toThrow(RangeError);
    expect(() => generateFriendshipPersonas({ seed: 1, n: 2, adversaryShares: { bot: NaN } })).toThrow(RangeError);
  });
  test("valid shares still generate", () => {
    expect(generateFriendshipPersonas({ seed: 1, n: 2 })).toHaveLength(2);
  });
});
