import { describe, expect, it } from "vitest";
import { canonicalizeTagInput } from "../src/tags/canonicalize.ts";

describe("canonicalizeTagInput hint facet defaults", () => {
  it("hinting the facet keeps the curated hard filter for 'remote only'", () => {
    expect(canonicalizeTagInput("remote only", "work_mode")).toEqual({
      tagId: "work_mode:remote_only",
      defaultFilter: "hard",
    });
    expect(canonicalizeTagInput("remote only")).toEqual({
      tagId: "work_mode:remote_only",
      defaultFilter: "hard",
    });
  });

  it("hinting the facet keeps the curated hard filter for 'no smoking'", () => {
    expect(canonicalizeTagInput("no smoking", "lifestyle")).toEqual({
      tagId: "lifestyle:no_smoking",
      defaultPolarity: "avoids",
      defaultFilter: "hard",
    });
  });

  it("a plain slug in the hinted facet still resolves", () => {
    expect(canonicalizeTagInput("bouldering", "interest")).toEqual({ tagId: "interest:bouldering" });
  });
});
