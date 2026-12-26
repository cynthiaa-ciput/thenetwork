import { describe, expect, test } from "vitest";
import { StubNetwork } from "../src/stubNetwork.ts";

describe("stub weeklyBudget validation", () => {
  test("non-finite, negative, or fractional budgets are refused", () => {
    expect(() => new StubNetwork({ weeklyBudget: NaN })).toThrow(RangeError);
    expect(() => new StubNetwork({ weeklyBudget: Infinity })).toThrow(RangeError);
    expect(() => new StubNetwork({ weeklyBudget: -1 })).toThrow(RangeError);
    expect(() => new StubNetwork({ weeklyBudget: 1.5 })).toThrow(RangeError);
  });
  test("a valid weekly budget still constructs the stub", () => {
    expect(new StubNetwork({ weeklyBudget: 2 })).toBeInstanceOf(StubNetwork);
    expect(new StubNetwork({ weeklyBudget: 0 })).toBeInstanceOf(StubNetwork);
    expect(new StubNetwork()).toBeInstanceOf(StubNetwork);
  });
});
