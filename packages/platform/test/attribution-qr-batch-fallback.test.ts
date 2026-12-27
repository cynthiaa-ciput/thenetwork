import { describe, expect, test } from "vitest";
import { encodeCompactRefTag } from "../src/attribution-tag.ts";

describe("encodeCompactRefTag qr fallback", () => {
  test("an unsafe qrCode does not shadow a safe qrBatch", () => {
    expect(encodeCompactRefTag({ qrCode: "qr code @handle", qrBatch: "nyc-qr-01" })).toBe("nyc-qr-01");
    expect(encodeCompactRefTag({ qrCode: "qr code @handle", qrBatch: "nyc-qr-01", ref: "friend-a" })).toBe(
      "q=nyc-qr-01;r=friend-a",
    );
  });
  test("a safe qrCode still wins, and two unsafe values encode nothing", () => {
    expect(encodeCompactRefTag({ qrCode: "evt-02", qrBatch: "nyc-qr-01" })).toBe("evt-02");
    expect(encodeCompactRefTag({ qrCode: "qr code @handle", qrBatch: "batch @handle" })).toBeUndefined();
  });
});
