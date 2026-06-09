import { describe, expect, test } from "vitest";
import { getChordAlteredExtensions } from "./getChordAlteredExtensions.ts";

describe("getChordAlteredExtensions", () => {
  test.each([
    ["Cm7", []],
    ["Cmaj7#5", []],
    ["Dm9", []],
    ["Dm11", []],
    ["Eb13", []],
    ["Cmaj9", []],
    ["Cmaj13", []],
    ["G7", []],
    ["G7(b9)", ["b9"]],
    ["G7(#9,b13)", ["#9", "b13"]],
    ["G7(#9,#11,b13)", ["#9", "#11", "b13"]],
    ["G7(b9,#11,b13)", ["b9", "#11", "b13"]],
    // Alt chord (standardized form of Xalt) — all altered tensions
    ["C7alt", ["b9", "#9", "#11", "b13"]],
  ])("%s → %j", (chord, expected) => {
    expect(getChordAlteredExtensions(chord)).toEqual(expected);
  });
});
