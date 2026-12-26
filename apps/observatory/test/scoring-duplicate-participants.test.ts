import { expect, test } from "vitest";
import { scoreboard, scoreOpportunity } from "../src/scoring.ts";
import type { ObsOpportunity } from "../src/types.ts";

const opp = (participants: string[]) =>
  ({
    source: "player",
    state: "COMPLETED",
    participants,
    status: { a: "accepted", b: "declined" },
    enjoyment: { a: 1, b: 0 },
  }) as unknown as ObsOpportunity;

test("a participant listed twice is scored once, not twice", () => {
  const dup = scoreOpportunity(opp(["a", "a", "b", "b"]));
  const once = scoreOpportunity(opp(["a", "b"]));
  expect(dup).toEqual(once);
  expect(dup.parts).toContainEqual({ label: "1 accepted", points: 10 });
  expect(dup.parts).toContainEqual({ label: "1 declined", points: -2 });
});

test("the scoreboard counts a duplicated participant once", () => {
  const [line] = scoreboard([opp(["a", "a", "b", "b"])]);
  expect(line!.accepted).toBe(1);
  expect(line!.declined).toBe(1);
  expect(line!.points).toBe(scoreOpportunity(opp(["a", "b"])).points);
});
