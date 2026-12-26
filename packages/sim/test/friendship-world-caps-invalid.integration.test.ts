import { describe, expect, test } from "vitest";
import { createFriendshipWorld } from "../src/apps/friendship/world.ts";

describe("friendship world cap validation", () => {
  test("non-finite, negative, or fractional caps are refused", () => {
    expect(() => createFriendshipWorld({ seed: 1, weeks: 1, personas: [], planCap: NaN })).toThrow(RangeError);
    expect(() => createFriendshipWorld({ seed: 1, weeks: 1, personas: [], bookCap: -1 })).toThrow(RangeError);
    expect(() => createFriendshipWorld({ seed: 1, weeks: 1, personas: [], introCap: 1.5 })).toThrow(RangeError);
  });
  test("default caps still create a world", () => {
    expect(createFriendshipWorld({ seed: 1, weeks: 1, personas: [] }).weeks).toBe(1);
  });
});
