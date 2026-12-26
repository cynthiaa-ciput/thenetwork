import { describe, expect, test } from "vitest";
import { generatePersonas } from "../src/generator.ts";
import { StubNetwork } from "../src/stubNetwork.ts";
import { World } from "../src/world.ts";

describe("world tickMinutes validation", () => {
  const make = (tickMinutes?: number) => {
    const [person] = generatePersonas({ n: 1, seed: 1, minorShare: 0, adversarialRate: 0 });
    return new World({ app: "ntwrk", seed: 1, personas: [person!], days: 1, tickMinutes,
      network: new StubNetwork({ seed: 1, randomIntros: false }), writeLog: false });
  };
  test("non-positive or non-finite tick intervals are refused", () => {
    expect(() => make(0)).toThrow(RangeError);
    expect(() => make(-30)).toThrow(RangeError);
    expect(() => make(NaN)).toThrow(RangeError);
    expect(() => make(Infinity)).toThrow(RangeError);
  });
  test("a valid tick interval still constructs the world", () => {
    expect(make(30)).toBeInstanceOf(World);
    expect(make()).toBeInstanceOf(World);
  });
});
