import { describe, expect, test } from "vitest";
import { mapLimit } from "../src/llmGenerator.ts";

describe("mapLimit limit validation", () => {
  test("non-finite, zero, negative, or fractional limits are refused", async () => {
    for (const limit of [NaN, Infinity, 0, -1, 1.5]) {
      await expect(mapLimit([1, 2, 3], limit, async x => x * 2)).rejects.toThrow(RangeError);
    }
  });
  test("a valid limit still maps every item in order", async () => {
    await expect(mapLimit([1, 2, 3], 2, async x => x * 2)).resolves.toEqual([2, 4, 6]);
    await expect(mapLimit([], 4, async x => x)).resolves.toEqual([]);
  });
});
