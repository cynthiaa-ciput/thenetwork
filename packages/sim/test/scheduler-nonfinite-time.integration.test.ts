import { describe, expect, test } from "vitest";
import { EventQueue, Scheduler } from "../src/scheduler.ts";

const fakeClock = () => {
  let now = 0;
  return { now: () => now, set: (t: number) => { now = t; } } as any;
};

describe("scheduler non-finite time validation", () => {
  test("non-finite event times and horizons are refused", async () => {
    const q = new EventQueue();
    expect(() => q.push(NaN, "x", null)).toThrow(RangeError);
    expect(() => q.push(Infinity, "x", null)).toThrow(RangeError);
    const s = new Scheduler(fakeClock(), { mode: "discrete" });
    expect(() => s.at(NaN, "x", null)).toThrow(RangeError);
    expect(() => s.after(Infinity, "x", null)).toThrow(RangeError);
    await expect(s.runUntil(NaN)).rejects.toThrow(RangeError);
  });
  test("finite events still run in order", async () => {
    const s = new Scheduler(fakeClock(), { mode: "discrete" });
    const seen: string[] = [];
    s.on("x", (ev: any) => { seen.push(ev.data); });
    s.at(10, "x", "late");
    s.at(5, "x", "early");
    await s.runUntil(10);
    expect(seen).toEqual(["early", "late"]);
    expect(s.processed).toBe(2);
  });
});
