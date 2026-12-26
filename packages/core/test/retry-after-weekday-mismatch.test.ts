import { describe, expect, test } from "vitest";
import { SimClock } from "../src/clock.ts";
import { AimdController, parseRetryAfterHeader } from "../src/pacing/aimd.ts";

describe("parseRetryAfterHeader weekday consistency", () => {
  // 30 Nov 2026 is a Monday.
  const now = Date.UTC(2026, 10, 30, 18, 0, 0);

  test("rejects HTTP-dates whose weekday does not match the calendar date", () => {
    expect(parseRetryAfterHeader("Tue, 30 Nov 2026 18:00:45 GMT", now)).toBeUndefined();
    expect(parseRetryAfterHeader("Tuesday, 30-Nov-26 18:00:45 GMT", now)).toBeUndefined();
    expect(parseRetryAfterHeader("Tue Nov 30 18:00:45 2026", now)).toBeUndefined();
  });

  test("still accepts the same instant with the correct weekday in every format", () => {
    expect(parseRetryAfterHeader("Mon, 30 Nov 2026 18:00:45 GMT", now)).toBe(45_000);
    expect(parseRetryAfterHeader("Monday, 30-Nov-26 18:00:45 GMT", now)).toBe(45_000);
    expect(parseRetryAfterHeader("Mon Nov 30 18:00:45 2026", now)).toBe(45_000);
  });

  test("a weekday-mismatched Retry-After does not delay AIMD dispatch", () => {
    const clock = new SimClock(now);
    const aimd = new AimdController({ clock, config: { maxConcurrency: 8 } });
    aimd.record({ ok: false, status: 429, retryAfterHeader: "Tue, 30 Nov 2026 18:00:45 GMT" });
    expect(aimd.canDispatch().waitMs).toBe(0);
    aimd.record({ ok: false, status: 429, retryAfterHeader: "Mon, 30 Nov 2026 18:00:45 GMT" });
    expect(aimd.canDispatch().waitMs).toBe(45_000);
  });
});
