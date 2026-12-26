import { expect, test } from "vitest";
import { inHourWindow } from "../src/time.ts";

test("inHourWindow keeps valid daytime and overnight windows", () => {
  expect(inHourWindow(10, [7, 23])).toBe(true);
  expect(inHourWindow(23, [7, 23])).toBe(false);
  expect(inHourWindow(1, [22, 6])).toBe(true);
  expect(inHourWindow(12, [22, 6])).toBe(false);
  expect(inHourWindow(0, [7, 0])).toBe(false);
});

test("inHourWindow refuses non-finite or out-of-range hours", () => {
  for (const h of [NaN, Infinity, -Infinity, -1, 25]) {
    expect(() => inHourWindow(h, [22, 6])).toThrow(RangeError);
    expect(() => inHourWindow(h, [22, 6])).toThrow(/inHourWindow h/);
  }
  for (const bad of [NaN, Infinity, -Infinity, -1, 25]) {
    expect(() => inHourWindow(10, [bad, 23])).toThrow(/inHourWindow start/);
    expect(() => inHourWindow(10, [7, bad])).toThrow(/inHourWindow end/);
  }
});
