import { describe, expect, test } from "vitest";
import { runLongHorizonBenchmark } from "../src/bench/long-horizon.ts";

describe("long-horizon benchmark means", () => {
  test("no seeds measured is NaN, not a measured 0 rate", async () => {
    const r = await runLongHorizonBenchmark(1, [], 1, 1);
    expect(r.soulmate.random.anxiousAvoidantShareOfDate2).toBeNaN();
    expect(r.soulmate.love.goodDateRate).toBeNaN();
    expect(r.soulmate.love.bottom40SecondDateRate).toBeNaN();
    expect(r.friendship.friendship.repeatRate).toBeNaN();
    expect(r.friendship.friendship.v14).toBeNaN();
    expect(r.friendship.friendship.spendMismatchRate).toBeNaN();
  });
});
