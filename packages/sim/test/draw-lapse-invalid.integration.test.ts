import { describe, expect, test } from "vitest";
import { drawLapse } from "../src/persona.ts";

const rng = { next: () => 0.5 } as never;
const DAY = 86_400_000;

describe("drawLapse input validation", () => {
  test("a valid mean lifetime still draws a future lapse time", () => {
    expect(drawLapse(rng, 1_000, 365)).toBe(Math.round(1_000 + Math.LN2 * 365 * DAY));
  });

  test("a non-finite start is refused instead of producing a NaN lapse", () => {
    for (const bad of [NaN, Infinity, -Infinity]) {
      expect(() => drawLapse(rng, bad, 365)).toThrow(/since/);
    }
  });

  test("a non-finite, zero, or negative mean lifetime is refused", () => {
    for (const bad of [NaN, Infinity, -Infinity, 0, -30]) {
      expect(() => drawLapse(rng, 1_000, bad)).toThrow(/meanDays/);
    }
  });
});
