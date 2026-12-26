import { describe, expect, test } from "vitest";
import { DAY } from "@thenetwork/core";
import { Trust } from "../src/trust.ts";

describe("trust decay before a new signal", () => {
  test("clean time already earned lowers the old score before the next signal lands", () => {
    const trust = new Trust();
    trust.add("a", 0, "sales_spam", 3);
    expect(trust.level("a")).toBe("watch");

    // 42 clean days earn three decay steps, even if the daily sweep has not run.
    trust.add("a", 42 * DAY, "sales_spam", 3);
    const rec = trust.get("a");
    expect(rec.score).toBe(3);
    expect(rec.level).toBe("watch");
    expect(rec.events.map(e => [e.kind, e.points])).toEqual([
      ["sales_spam", 3],
      ["decay", -3],
      ["sales_spam", 3],
    ]);
  });

  test("a staff hold still reaches hold on a decayed score", () => {
    const trust = new Trust();
    trust.add("a", 0, "sales_spam", 3);
    trust.add("a", 42 * DAY, "staff_hold", 3);
    expect(trust.get("a").score).toBe(6);
    expect(trust.level("a")).toBe("hold");
  });
});
