import { describe, expect, test } from "vitest";
import { historicalGates, opennessGroups } from "../src/apps/friendship/gates.ts";

const noGroups = { proposedByOpenness: {} } as unknown as Parameters<typeof opennessGroups>[0][number];

describe("friendship openness/historical gates without measurements", () => {
  test("openness-groups target does not pass when no group was measured", () => {
    expect(opennessGroups([noGroups]).pass).toBe(false);
    expect(opennessGroups([]).pass).toBe(false);
  });
  test("historical adversary gate does not pass with no seeds", () => {
    expect(historicalGates([], []).find((g) => g.id === "h_adversary")?.pass).toBe(false);
  });
});
