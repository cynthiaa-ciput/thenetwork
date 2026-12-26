import { describe, expect, test } from "vitest";
import { intersect } from "../src/interval.ts";

describe("intersect with unbounded bounds", () => {
  test("two unbounded intervals keep their unbounded overlap", () => {
    expect(intersect([[0, Infinity]], [[2, Infinity]])).toEqual([[2, Infinity]]);
    expect(intersect([[-Infinity, 5]], [[-Infinity, 3]])).toEqual([[-Infinity, 3]]);
  });
  test("one-sided unbounded and ordinary intersections are unchanged", () => {
    expect(intersect([[0, Infinity]], [[0, 5]])).toEqual([[0, 5]]);
    expect(intersect([[0, 10]], [[3, 5], [7, 12]])).toEqual([[3, 5], [7, 10]]);
    expect(intersect([[0, 1]], [[2, 3]])).toEqual([]);
  });
});
