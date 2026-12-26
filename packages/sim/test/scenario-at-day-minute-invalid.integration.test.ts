import { describe, expect, test } from "vitest";
import { scenarioWorldOptions, type Scenario } from "../src/scenario.ts";
import { StubNetwork } from "../src/stubNetwork.ts";
import { DEFAULT_START } from "../src/world.ts";

describe("scenario at day/minute validation", () => {
  const options = (at: { day: number; minute?: number }) => {
    const s: Scenario = { name: "at-invalid", description: "at validation", seed: 1, days: 2,
      personas: [{ ref: "a" }], actions: [{ at, do: "go_silent", persona: "a" }], expectations: [] };
    return scenarioWorldOptions(s, { network: () => new StubNetwork({ seed: 1, randomIntros: false }) });
  };
  test("invalid scripted days and minutes are refused", () => {
    expect(() => options({ day: Infinity })).toThrow(RangeError);
    expect(() => options({ day: NaN })).toThrow(RangeError);
    expect(() => options({ day: -1 })).toThrow(RangeError);
    expect(() => options({ day: 1.5 })).toThrow(RangeError);
    expect(() => options({ day: 1, minute: NaN })).toThrow(RangeError);
    expect(() => options({ day: 1, minute: 90 })).toThrow(RangeError);
    expect(() => options({ day: 1, minute: -5 })).toThrow(RangeError);
  });
  test("a valid scripted time still resolves inside the run", () => {
    const at = options({ day: 1, minute: 30 }).actions![0]!.at;
    expect(Number.isFinite(at)).toBe(true);
    expect(at).toBeGreaterThan(DEFAULT_START);
  });
});
