import { describe, expect, test } from "vitest";
import { StubNetwork } from "../src/stubNetwork.ts";

describe("stub introRate validation", () => {
  test("non-finite or out-of-range intro rates are refused", () => {
    expect(() => new StubNetwork({ introRate: NaN })).toThrow(RangeError);
    expect(() => new StubNetwork({ introRate: Infinity })).toThrow(RangeError);
    expect(() => new StubNetwork({ introRate: -0.1 })).toThrow(RangeError);
    expect(() => new StubNetwork({ introRate: 1.5 })).toThrow(RangeError);
  });
  test("a valid intro rate still constructs the stub", () => {
    expect(new StubNetwork({ introRate: 0.1 })).toBeInstanceOf(StubNetwork);
    expect(new StubNetwork()).toBeInstanceOf(StubNetwork);
  });
});
