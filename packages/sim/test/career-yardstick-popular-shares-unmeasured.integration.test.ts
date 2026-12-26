import { describe, expect, test } from "vitest";
import { marketMeasures, type CareerMarket } from "../src/apps/career/yardstick.ts";

describe("marketMeasures popular shares", () => {
  test("no markets measured is NaN, not a measured 0 share", () => {
    const m = marketMeasures([]);
    expect(m.popularProposalShare).toBeNaN();
    expect(m.popularRoomShare).toBeNaN();
  });
  test("a measured market still reports its shares", () => {
    const market = {
      week: 1,
      pairs: [{ cand: "c1", job: "j1", value: 1, proposed: true }],
      room: new Map([["c1", 1], ["j1", 1]]),
      load: new Map(),
    } as unknown as CareerMarket;
    const m = marketMeasures([market]);
    expect(m.popularProposalShare).toBe(1);
    expect(m.popularRoomShare).toBe(1);
  });
});
