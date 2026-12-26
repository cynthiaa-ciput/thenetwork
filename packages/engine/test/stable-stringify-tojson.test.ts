import { describe, expect, test } from "vitest";
import { sha256, stableStringify } from "../src/hash.ts";

describe("stableStringify toJSON values", () => {
  test("distinct Dates serialize (and hash) distinctly, like JSON.stringify", () => {
    expect(stableStringify({ at: new Date(0) })).toBe('{"at":"1970-01-01T00:00:00.000Z"}');
    expect(stableStringify({ at: new Date(86_400_000) })).not.toBe(stableStringify({ at: new Date(0) }));
    expect(sha256(stableStringify({ at: new Date(86_400_000) }))).not.toBe(sha256(stableStringify({ at: {} })));
  });
  test("plain values are unchanged", () => {
    expect(stableStringify({ b: 1, a: [2, null] })).toBe('{"a":[2,null],"b":1}');
    expect(stableStringify({ at: new Date(NaN) })).toBe('{"at":null}');
  });
});
