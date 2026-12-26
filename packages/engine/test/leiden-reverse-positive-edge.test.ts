import { describe, expect, test } from "vitest";
import { buildAdultCsrGraph, type CsrAdultGraph } from "../src/leiden.ts";

// Different cities and tags, so the city+tag ring adds no edge between them.
const two = [
  { id: "a", age: 30, city: "nyc", desireTags: ["hiking"] },
  { id: "b", age: 30, city: "la", desireTags: ["surfing"] },
];

function edgeWeight(g: CsrAdultGraph, a: string, b: string): number | undefined {
  const u = g.idToIdx.get(a)!;
  const v = g.idToIdx.get(b)!;
  for (let p = g.rowPtr[u]!; p < g.rowPtr[u + 1]!; p++) if (g.colIdx[p] === v) return g.weights[p]!;
  return undefined;
}

describe("buildAdultCsrGraph positive edges recorded in one direction", () => {
  test("a b->a-only positive signal still creates the undirected edge", () => {
    const g = buildAdultCsrGraph(two, new Map([["b", new Map([["a", 0.5]])]]), new Set(), new Set());
    expect(edgeWeight(g, "a", "b")).toBeCloseTo(0.5, 5);
    expect(edgeWeight(g, "b", "a")).toBeCloseTo(0.5, 5);
    expect(g.totalEdgeWeight).toBeCloseTo(0.5, 5);
  });

  test("mutual signals keep the strongest strength instead of summing or taking a->b", () => {
    const pos = new Map([["a", new Map([["b", 0.2]])], ["b", new Map([["a", 0.9]])]]);
    const g = buildAdultCsrGraph(two, pos, new Set(), new Set());
    expect(edgeWeight(g, "a", "b")).toBeCloseTo(0.9, 5);
    expect(g.totalEdgeWeight).toBeCloseTo(0.9, 5);
  });
});
