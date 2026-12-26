import { expect, test } from "vitest";
import { runDiff } from "../src/runDiff.ts";

const run = (top: { participants: string[] }[]) =>
  ({
    id: "run",
    at: 0,
    engineVersion: "v1",
    proposals: top.length,
    funnel: {},
    byGenerator: {},
    proposalsByGenerator: {},
    rejectedBy: {},
    fairness: {},
    top,
  }) as unknown as Parameters<typeof runDiff>[0];

test("the same participant set is the same configuration even if a participant is listed twice", () => {
  const diff = runDiff(run([{ participants: ["a", "b"] }]), run([{ participants: ["b", "a", "a"] }]));
  expect(diff.top.added).toEqual([]);
  expect(diff.top.removed).toEqual([]);
  expect(diff.top.kept).toBe(1);
});

test("a genuinely different participant set still diffs", () => {
  const diff = runDiff(run([{ participants: ["a", "b"] }]), run([{ participants: ["a", "c"] }]));
  expect(diff.top.added).toHaveLength(1);
  expect(diff.top.removed).toHaveLength(1);
  expect(diff.top.kept).toBe(0);
});
