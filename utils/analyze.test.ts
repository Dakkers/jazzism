import { describe, expect, test } from "vitest";
import {
  calculateRootDistance,
  semitonesToRomanNumeral,
  getChordExtensions,
  getChordAlteredExtensions,
  getChordQuality,
  standardizeRoot,
} from "./analyze.ts";
import { NOTES } from "./constants.ts";

describe("standardizeRoot", () => {
  test.each([
    ["C", "C"],
    ["C#", "Db"],
    ["Db", "Db"],
    ["D", "D"],
    ["D#", "Eb"],
    ["Eb", "Eb"],
    ["E", "E"],
    ["E#", "F"],
    ["Fb", "E"],
    ["F", "F"],
    ["F#", "Gb"],
    ["Gb", "Gb"],
    ["G", "G"],
    ["G#", "Ab"],
    ["Ab", "Ab"],
    ["A", "A"],
    ["A#", "Bb"],
    ["Bb", "Bb"],
    ["B", "B"],
    ["B#", "C"],
    ["Cb", "B"],
  ])("%s → %s", (input, expected) => {
    expect(standardizeRoot(input)).toEqual(expected);
  });
});

describe("semitonesToRomanNumeral", () => {
  test.each([
    [0, "I"],
    [1, "bII"],
    [2, "II"],
    [3, "bIII"],
    [4, "III"],
    [5, "IV"],
    [6, "bV"],
    [7, "V"],
    [8, "bVI"],
    [9, "VI"],
    [10, "bVII"],
    [11, "VII"],
  ])("%i → %s", (distance, expected) => {
    expect(semitonesToRomanNumeral(distance)).toEqual(expected);
  });

  test("wraps values >= 12", () => {
    expect(semitonesToRomanNumeral(12)).toEqual("I");
    expect(semitonesToRomanNumeral(14)).toEqual("II");
  });
});

describe("calculateRootDistance", () => {
  describe.each(NOTES)("root %s", (root) => {
    test("it calculates distance correctly", () => {
      const idx = NOTES.indexOf(root);

      for (const otherRoot of NOTES) {
        const otherIdx = NOTES.indexOf(otherRoot);

        if (idx === otherIdx) {
          expect(calculateRootDistance(root, otherRoot)).toEqual(0);
        } else if (idx < otherIdx) {
          expect(calculateRootDistance(root, otherRoot)).toEqual(otherIdx - idx);
        } else {
          expect(calculateRootDistance(root, otherRoot)).toEqual(otherIdx - idx + NOTES.length);
        }
      }
    });
  });
});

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

describe("getChordQuality", () => {
  test.each([
    ["Ab9", "Ab7"],
    ["Bb11", "Bb7"],
    ["Db13", "Db7"],
    ["Abmaj9", "Abmaj7"],
    ["Abmaj13", "Abmaj7"],
    ["Ebm7b5", "Ebm7b5"],
    ["AmM7", "AmMaj7"],
    ["Gb7(#9)", "Gb7"],
    ["D7#5#9", "D7#5"],
    ["Dadd9", "D"],
    ["Ebm9", "Ebm7"],
    ["F6", "F"],
    ["Fm6", "Fm6"],
    ["F6/9", "F"],
    ["Fm6/9", "Fm6"],
    ["G°9", "G°7"],
    ["G9#5", "G7#5"],
    ["G9b5", "G7b5"],
    ["Gmaj9#5", "Gmaj7#5"],
  ])("%i → %s", (distance, expected) => {
    expect(getChordQuality(distance)).toEqual(expected);
  });
});

describe("getChordTones", () => {
  test.each([
    ["Ab9", "Ab7"],
    ["Bb11", "Bb7"],
    ["Db13", "Db7"],
    ["Abmaj9", "Abmaj7"],
    ["Abmaj13", "Abmaj7"],
    ["Ebm7b5", "Ebm7b5"],
    ["AmM7", "AmMaj7"],
    ["Gb7(#9)", "Gb7"],
    ["D7#5#9", "D7#5"],
    ["Dadd9", "D"],
    ["Ebm9", "Ebm7"],
    ["F6", "F"],
    ["Fm6", "Fm6"],
    ["F6/9", "F"],
    ["Fm6/9", "Fm6"],
    ["G°9", "G°7"],
    ["G9#5", "G7#5"],
    ["G9b5", "G7b5"],
    ["Gmaj9#5", "Gmaj7#5"],
  ])("%i → %s", (distance, expected) => {
    expect(getChordTones(distance)).toEqual(expected);
  });
});
