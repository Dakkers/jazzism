import { describe, expect, test } from "vitest";
import { getChordExtensions } from "./getChordExtensions.ts";

describe("getChordExtensions", () => {
  test.each([
    // No extensions — 7th is quality, not extension
    ["Cm7", []],
    // Structural alterations are not extensions
    ["Cmaj7#5", []],
    // Single extension
    ["Dm9", ["9"]],
    // 11th chord implies 9 and 11
    ["Dm11", ["9", "11"]],
    // 13th chord implies 9, 11, and 13
    ["Eb13", ["9", "11", "13"]],
    // maj extensions
    ["Cmaj9", ["9"]],
    ["Cmaj13", ["9", "11", "13"]],
    // Dominant with no extensions
    ["G7", []],
    // Parenthetical single extension
    ["G7(b9)", ["b9"]],
    // Parenthetical multiple extensions
    ["G7(#9,b13)", ["#9", "b13"]],
    // Alt chord (standardized form of Xalt) — all altered tensions
    ["C7alt", ["b9", "9", "#9", "#11", "b13", "13"]],
  ])("%s → %j", (chord, expected) => {
    expect(getChordExtensions(chord)).toEqual(expected);
  });
});
