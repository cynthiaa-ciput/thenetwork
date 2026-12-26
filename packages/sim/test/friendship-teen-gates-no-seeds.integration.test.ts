import { describe, expect, test } from "vitest";
import { hTeen, teenGates } from "../src/apps/friendship/gates.ts";

describe("friendship teen gates without seeds", () => {
  test("no teen gate passes when nothing was measured", () => {
    expect(teenGates([]).every((g) => !g.pass)).toBe(true);
    expect(hTeen([]).pass).toBe(false);
  });
});
