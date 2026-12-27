import { describe, expect, test } from "vitest";
import { extractSmsAttribution } from "../src/attribution-tag.ts";

describe("extractSmsAttribution sentence punctuation", () => {
  test("a ref tag ending a sentence is extracted and the punctuation stays", () => {
    const out = extractSmsAttribution("join slop [ref:nyc-qr-01].");
    expect(out.cleanedText).toBe("join slop.");
    expect(out.attribution?.qrCode).toBe("nyc-qr-01");
    expect(out.attribution?.entrySurface).toBe("sms");
  });
  test("a parenthesised ref before a comma is extracted", () => {
    const out = extractSmsAttribution("hi (ref: nyc-qr-01), thanks");
    expect(out.cleanedText).toBe("hi, thanks");
    expect(out.attribution?.qrCode).toBe("nyc-qr-01");
  });
  test("a tag glued to following text is still left alone", () => {
    const text = "join slop [ref:nyc-qr-01].foo";
    expect(extractSmsAttribution(text)).toEqual({ cleanedText: text });
  });
});
