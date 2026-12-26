import { describe, expect, test } from "vitest";
import { SimChannel } from "../src/channel.ts";

const clock = { now: () => 0 } as never;
const to = "member-1" as never;

describe("channel failure rate validation", () => {
  test("non-finite or out-of-range failure rates are refused", () => {
    expect(() => new SimChannel(clock, { failureRate: NaN })).toThrow(RangeError);
    expect(() => new SimChannel(clock, { failureRate: 2 })).toThrow(RangeError);
    expect(() => new SimChannel(clock, { failureRate: -0.1 })).toThrow(RangeError);
  });
  test("valid failure rates still deliver or fail as set", () => {
    expect(new SimChannel(clock, { failureRate: 0 }).send(to, "hi").status).toBe("delivered");
    expect(new SimChannel(clock, { failureRate: 1 }).send(to, "hi").status).toBe("failed");
    expect(new SimChannel(clock).send(to, "hi").status).toBe("delivered");
  });
});
