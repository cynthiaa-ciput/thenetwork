import { describe, expect, test } from "vitest";
import { adjustedRandIndex, groupPurity, pairPrecision, pairRecall } from "../src/planted.ts";

const labels = (o: Record<string, number>) => new Map(Object.entries(o)) as never;
const groups = (g: string[][]) => g as never;

describe("planted cluster metrics", () => {
  test("nothing measured is NaN, not a measured 0 score", () => {
    expect(adjustedRandIndex(groups([]), labels({}))).toBeNaN();
    expect(adjustedRandIndex(groups([["a"]]), labels({ a: 0 }))).toBeNaN();
    expect(groupPurity(groups([]), labels({}))).toBeNaN();
    expect(pairPrecision(groups([["a"], ["b"]]), labels({ a: 0, b: 0 }))).toBeNaN();
    expect(pairRecall(groups([["a", "b"]]), labels({ a: -1, b: -1 }))).toBeNaN();
  });
  test("measured groups still report their scores", () => {
    const g = groups([["a", "b"], ["c", "d"]]);
    const l = labels({ a: 0, b: 0, c: 1, d: 1 });
    expect(adjustedRandIndex(g, l)).toBe(1);
    expect(groupPurity(g, l)).toBe(1);
    expect(pairPrecision(g, l)).toBe(1);
    expect(pairRecall(g, l)).toBe(1);
  });
});
