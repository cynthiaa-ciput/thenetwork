import { describe, expect, test } from "vitest";
import { MemoryHotCache } from "../src/analytics/cache.ts";
import { SimClock } from "../src/clock.ts";

describe("MemoryHotCache publish handler isolation", () => {
  test("a throwing subscriber does not block later subscribers or the publisher", async () => {
    const cache = new MemoryHotCache({ clock: new SimClock(Date.UTC(2026, 11, 7, 12, 0, 0)) });
    const seen: string[] = [];
    cache.subscribe("obs:tick", (msg) => seen.push(`first:${msg}`));
    cache.subscribe("obs:tick", () => { throw new Error("subscriber boom"); });
    cache.subscribe("obs:tick", (msg) => seen.push(`third:${msg}`));

    await expect(cache.publish("obs:tick", "tick-1")).resolves.toBe(2);
    expect(seen).toEqual(["first:tick-1", "third:tick-1"]);
  });

  test("publish counts only successful deliveries and still delivers normally without failures", async () => {
    const cache = new MemoryHotCache({ clock: new SimClock(Date.UTC(2026, 11, 7, 12, 0, 0)) });
    cache.subscribe("obs:bad", () => { throw new Error("always fails"); });
    await expect(cache.publish("obs:bad", "x")).resolves.toBe(0);

    const seen: string[] = [];
    cache.subscribe("obs:ok", (msg) => seen.push(msg));
    cache.subscribe("obs:ok", (msg) => seen.push(msg));
    await expect(cache.publish("obs:ok", "y")).resolves.toBe(2);
    expect(seen).toEqual(["y", "y"]);
    await expect(cache.publish("obs:none", "z")).resolves.toBe(0);
  });
});
